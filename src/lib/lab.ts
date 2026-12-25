import type {
  ChargedState,
  Effects,
  RunningCost,
  Transcript,
  AlignedValue,
  TokenType,
} from '@midnight-ntwrk/compact-runtime';
import {
  benchPlan,
  CLOCK,
  COUPON,
  PEOPLE,
  type Args,
  type BenchId,
  type Move,
} from '../content/labs';

/**
 * Runs the compiler's own output from `contracts/compiled` with Midnight's runtime. There is no
 * network and no proof here, but every check, hash and ledger change is the real one.
 */

/** A line of the public ledger. */
export type Row = { name: string; values: string[] };
export type Named = { name: string; value: string };
export type Call = Move & {
  /** The ledger afterwards. */
  rows: Row[];
  /** What the transaction shows to everyone, and what stayed on the device. */
  seen: Named[];
  kept: Named[];
};

type Person = { key: Uint8Array; salt: Uint8Array; cheat: boolean };
type Value = string | bigint | boolean | Uint8Array | object;
type Inputs = [name: string, value: Value][];
/* eslint-disable-next-line @typescript-eslint/no-explicit-any -- every contract has its own ledger */
type Ledger = any;
type Compiled = {
  Contract: new (witnesses: Record<string, unknown>) => {
    initialState(
      context: unknown,
      ...args: unknown[]
    ): Promise<{
      currentContractState: { data: ChargedState };
    }>;
    circuits: Record<string, (context: unknown, ...args: unknown[]) => Promise<Result>>;
  };
  ledger: (state: ChargedState) => Ledger;
  pureCircuits: Record<string, (...args: unknown[]) => Uint8Array>;
};
type Result = {
  result: Value | [];
  gasCost: RunningCost;
  context: {
    callContext: { currentQueryContext: { state: ChargedState; effects: Effects } };
    callProofDataTrace: { publicTranscript: Op[] }[];
  };
};
/** One step of the public part of a transaction. */
type Op = string | { push?: { value: Cell }; popeq?: { result: { value: Uint8Array[] } } };
type Cell = { tag: string; content?: { value?: Uint8Array[] } };

/* ---------- showing values ---------- */

const hex = (bytes: Uint8Array) => [...bytes].map((b) => b.toString(16).padStart(2, '0')).join('');
const short = (bytes: Uint8Array) => `${hex(bytes).slice(0, 8)}…`;
const name32 = (name: string) => {
  const bytes = new Uint8Array(32);
  bytes.set(new TextEncoder().encode(name));
  return bytes;
};
const readName = (bytes: Uint8Array) => new TextDecoder().decode(bytes).replace(/\0+$/, '');

type Address = { bytes: Uint8Array };
const isAddress = (value: unknown): value is Address =>
  typeof value === 'object' && value !== null && 'bytes' in value;

/** The way the ledger writes a value, without the zeros at the end. */
function encode(value: Value): string | null {
  if (typeof value === 'string') return hex(new TextEncoder().encode(value));
  if (value instanceof Uint8Array) return hex(value).replace(/(00)+$/, '');
  if (typeof value === 'boolean') return value ? '01' : '';
  if (isAddress(value)) return encode(value.bytes);
  if (typeof value !== 'bigint') return null;
  const bytes = [];
  for (let n = value; n > 0n; n >>= 8n) bytes.push(Number(n & 255n));
  return hex(Uint8Array.from(bytes));
}

/** Everything the public part of a call spells out. */
function publicValues(result: Result): Set<string> {
  const cells = result.context.callProofDataTrace.flatMap(({ publicTranscript }) =>
    publicTranscript.flatMap((op) =>
      typeof op === 'string' ? [] : (op.push?.value.content?.value ?? op.popeq?.result.value ?? []),
    ),
  );
  return new Set(cells.filter((v) => v instanceof Uint8Array).map((v) => encode(v)!));
}

/* ---------- the contracts ---------- */

type Setup = {
  load: () => Promise<unknown>;
  deploy?: (pure: Compiled['pureCircuits'], ana: Person) => unknown[];
  /** The arguments of a circuit, in order. Without it the fields are passed on as they are. */
  inputs?: (
    circuit: string,
    args: Args,
    at: { me: Person; people: Person[]; ledger: Ledger; pure: Compiled['pureCircuits'] },
  ) => Inputs;
  witnesses?: Record<string, (me: Person, ...args: bigint[]) => { value: unknown; parts: Inputs }>;
  /** The contract can hold tokens, and `balance` says how many. */
  rows: (ledger: Ledger, balance: bigint) => Row[];
  /** Values the lesson wants people to find out for themselves. */
  hide?: string[];
};

/** An hour of the evening of the show, in seconds since 1970, as blocks tell the time. */
const atHour = (hour: number) => Date.UTC(2027, 0, 1, hour) / 1000;

const row = (name: string, ...values: unknown[]): Row => ({
  name,
  values: values.map((v) => (v instanceof Uint8Array ? short(v) : String(v))),
});
const secretKey = (me: Person) => ({ value: me.key, parts: [['secretKey', me.key]] as Inputs });

/** What someone who isn't in the tree could send at best. */
const madeUpPath = (leaf: Uint8Array) => ({
  leaf,
  path: Array.from({ length: 10 }, () => ({ sibling: { field: 0n }, goes_left: false })),
});

const SETUPS: Record<BenchId, Setup> = {
  message: {
    load: () => import('../../contracts/compiled/message.js'),
    rows: (l) => [row('message', JSON.stringify(l.message))],
  },
  commitment: {
    load: () => import('../../contracts/compiled/commitment.js'),
    inputs: (_, { bid }, { me }) => [
      ['bid', BigInt(bid)],
      ['salt', me.salt],
    ],
    rows: (l) => [row('sealedBid', l.sealedBid)],
  },
  vote: {
    load: () => import('../../contracts/compiled/vote.js'),
    rows: (l) => [row('yes', l.yes), row('no', l.no)],
  },
  lock: {
    load: () => import('../../contracts/compiled/lock.js'),
    witnesses: { secretKey },
    rows: (l) => [
      row('state', ['UNSET', 'SET'][l.state]),
      row('value', l.value),
      row('authority', l.authority),
      row('round', l.round),
    ],
  },
  members: {
    load: () => import('../../contracts/compiled/members.js'),
    witnesses: { secretKey },
    inputs: (circuit, { member }, { me, people, ledger, pure }) => {
      if (circuit === 'add') return [['member', pure.memberId(people[Number(member)].key)]];
      const leaf = pure.memberId(me.key);
      return [['path', ledger.members.findPathForLeaf(leaf) ?? madeUpPath(leaf)]];
    },
    rows: (l) => [
      row('admin', l.admin),
      row('members', l.members.firstFree()),
      row('used', ...l.used),
    ],
  },
  scores: {
    load: () => import('../../contracts/compiled/scores.js'),
    inputs: (circuit, { player, score }) => {
      const who: Inputs = [['player', name32(PEOPLE[Number(player)])]];
      return circuit === 'save' ? [...who, ['score', BigInt(score)]] : who;
    },
    rows: (l) => [row('scores', ...[...l.scores].map(([who, n]) => `${readName(who)} ${n}`))],
  },
  split: {
    load: () => import('../../contracts/compiled/split.js'),
    witnesses: {
      divide: (me, total, people) => {
        let each = people ? total / people : 0n;
        let rest = total - each * people;
        if (me.cheat && each) [each, rest] = [each - 1n, rest + people];
        else if (me.cheat) each = 1n;
        return {
          value: [each, rest],
          parts: [
            ['each', each],
            ['rest', rest],
          ],
        };
      },
    },
    rows: (l) => [row('share', l.share)],
  },
  deadline: {
    load: () => import('../../contracts/compiled/deadline.js'),
    deploy: () => [BigInt(atHour(20))],
    inputs: () => [],
    rows: (l) => [
      row('deadline', l.deadline, '= 20:00'),
      row('sold', l.sold),
      row('inside', l.inside),
    ],
  },
  auction: {
    load: () => import('../../contracts/compiled/auction.js'),
    witnesses: {
      secretKey,
      bidSalt: (me) => ({ value: me.salt, parts: [['bidSalt', me.salt]] }),
    },
    rows: (l) => [
      row('phase', ['BIDDING', 'REVEALING', 'DONE'][l.phase]),
      row('bids', ...[...l.bids].map(([who, seal]) => `${short(who)} ${short(seal)}`)),
      row('highest', l.highest),
      row('leader', l.leader),
    ],
  },
  'tip-jar': {
    load: () => import('../../contracts/compiled/tip-jar.js'),
    witnesses: { secretKey },
    inputs: (circuit, { to, amount }) =>
      circuit === 'payOut'
        ? [
            ['to', { bytes: name32(PEOPLE[Number(to)]) }],
            ['amount', BigInt(amount)],
          ]
        : [['amount', BigInt(amount)]],
    rows: (l, balance) => [row('balance', balance), row('tips', l.tips), row('owner', l.owner)],
  },
  notice: {
    load: () => import('../../contracts/compiled/notice.js'),
    witnesses: { secretKey },
    rows: (l) => [row('Ownable_owner', l.Ownable_owner), row('notice', JSON.stringify(l.notice))],
  },
  coupon: {
    load: () => import('../../contracts/compiled/coupon.js'),
    deploy: (pure) => [pure.hashCode(BigInt(COUPON))],
    rows: (l) => [row('codeHash', l.codeHash), row('used', l.used)],
  },
  'coupon-fixed': {
    load: () => import('../../contracts/compiled/coupon-fixed.js'),
    /* only Ana got the salt along with the code */
    deploy: (pure, ana) => [pure.sealCode(BigInt(COUPON), ana.salt)],
    inputs: (_, { code }, { me }) => [
      ['code', BigInt(code)],
      ['salt', me.salt],
    ],
    rows: (l) => [row('codeSeal', l.codeSeal), row('redeemed', l.redeemed)],
  },
  show: {
    load: () => import('../../contracts/compiled/show.js'),
    deploy: () => [2n],
    witnesses: { secretKey },
    rows: (l) => [
      row('capacity', l.capacity),
      row('sold', l.sold),
      row('tickets', ...l.tickets),
      row('used', ...l.used),
    ],
  },
  counter: {
    load: () => import('../../contracts/compiled/counter.js'),
    rows: (l) => [row('round', l.round)],
  },
  balance: {
    load: () => import('../../contracts/compiled/balance.js'),
    witnesses: { getBalance: () => ({ value: 73n, parts: [['getBalance', 73n]] }) },
    hide: ['getBalance'],
    rows: () => [],
  },
  basket: {
    load: () => import('../../contracts/compiled/basket.js'),
    inputs: (_, args) => [['prices', Object.values(args).map((price) => BigInt(price))]],
    rows: (l) => [row('total', l.total)],
  },
  event: {
    load: () => import('../../contracts/compiled/event.js'),
    deploy: () => [2n],
    rows: (l) => [row('capacity', l.capacity), row('sold', l.sold)],
  },
  'ticket-office': {
    load: () => import('../../contracts/compiled/ticket-office.js'),
    inputs: (circuit, { holder, seat }) => {
      const who: Inputs = [['holder', name32(PEOPLE[Number(holder)])]];
      return circuit === 'book' ? [...who, ['seat', BigInt(seat)]] : who;
    },
    rows: (l) => [
      row(
        'tickets',
        ...[...l.tickets].map(
          ([who, t]) => `${readName(who)} ${t.seat} ${['STANDARD', 'STUDENT'][t.kind]}`,
        ),
      ),
    ],
  },
  visits: {
    load: () => import('../../contracts/compiled/visits.js'),
    rows: (l) => [row('visits', l.visits)],
  },
  'visits-counter': {
    load: () => import('../../contracts/compiled/visits-counter.js'),
    rows: (l) => [row('visits', l.visits)],
  },
  token: {
    load: () => import('../../contracts/compiled/token.js'),
    witnesses: { secretKey },
    rows: (l) => [row('owner', l.owner), row('color', l.color)],
  },
};

const plain = (v: Args[string]): Value => (typeof v === 'number' ? BigInt(v) : v);

function print(name: string, value: Value): Named {
  if (value instanceof Uint8Array) {
    const known = PEOPLE.find((p) => readName(value) === p);
    return { name, value: known ?? short(value) };
  }
  if (isAddress(value)) return print(name, value.bytes);
  if (Array.isArray(value)) return { name, value: value.join(', ') };
  return { name, value: typeof value === 'object' ? '…' : String(value) };
}

/* ---------- running them ---------- */

export type Bench = {
  rows: Row[];
  call: (who: number, circuit: string, args: Args, cheat?: boolean) => Promise<Call>;
  /** Two people prepare the same call from the same ledger. One of them arrives second. */
  race: (circuit: string, args: Args) => Promise<Call[]>;
};
/** The error of a call that was fine when it was made, but came too late. */
export const LATE = 'late';

const COIN = '0'.repeat(64);
const random = () => crypto.getRandomValues(new Uint8Array(32));

/** Deploys a fresh copy of the contract. Everyone gets a new secret key, and Ana deploys. */
export async function openBench(id: BenchId): Promise<Bench> {
  const { deploy, hide = [], inputs, load, rows, witnesses = {} } = SETUPS[id];
  const plan = benchPlan(id);
  const [runtime, compiled] = await Promise.all([
    import('@midnight-ntwrk/compact-runtime'),
    load() as Promise<Compiled>,
  ]);
  const { Contract, ledger, pureCircuits } = compiled;
  const people: Person[] = Array.from({ length: plan.people }, () => ({
    key: random(),
    salt: random(),
    cheat: false,
  }));

  /* notes down what each witness brought into the circuit */
  let brought: Inputs = [];
  const contract = new Contract(
    Object.fromEntries(
      Object.entries(witnesses).map(([name, answer]) => [
        name,
        ({ privateState }: { privateState: Person }, ...args: bigint[]) => {
          const { value, parts } = answer(privateState, ...args);
          brought.push(...parts);
          return [privateState, value];
        },
      ]),
    ),
  );
  const start = runtime.createConstructorContext(people[0], COIN);
  let state = (await contract.initialState(start, ...(deploy?.(pureCircuits, people[0]) ?? [])))
    .currentContractState.data;
  /** The NIGHT that the contract holds. The runtime only says what a call would move. */
  let balance = 0n;
  let purse = new Map<TokenType, bigint>();
  const address = runtime.sampleContractAddress();

  const show = ([name, value]: Inputs[number]) =>
    hide.includes(name) ? { name, value: '######' } : print(name, value);
  let last: Result | null = null;

  const bench: Bench = {
    rows: rows(ledger(state), balance),
    async race(circuit, args) {
      const before = state;
      const first = await bench.call(0, circuit, args);
      const after = state;
      state = before;
      const second = await bench.call(1, circuit, args);
      state = after;
      /* what a node does: run the second transaction against the ledger as it is by now */
      const { gasCost, context } = last!;
      try {
        const program = context.callProofDataTrace[0].publicTranscript;
        const { effects } = context.callContext.currentQueryContext;
        state = new runtime.QueryContext(after, address).runTranscript(
          { gas: gasCost, effects, program } as unknown as Transcript<AlignedValue>,
          runtime.CostModel.initialCostModel(),
        ).state;
        return [first, { ...second, rows: rows(ledger(state), balance) }];
      } catch {
        return [first, { ...second, error: LATE, rows: first.rows }];
      }
    },
    async call(who, circuit, args, cheat = false) {
      const me = { ...people[who], cheat };
      const { fields, deduced = [] } = plan.circuits.find((c) => c.name === circuit)!;
      const given: Inputs =
        inputs?.(circuit, args, { me, people, ledger: ledger(state), pure: pureCircuits }) ??
        fields.map((f) => [f.name, plain(args[f.name])]);
      const move = { who, circuit, args, cheat };
      brought = [];
      try {
        const context = runtime.createCircuitContext({
          circuitId: circuit,
          contractAddress: address,
          coinPublicKeyOrZswapState: COIN,
          contractState: state,
          privateState: me,
          time: typeof args[CLOCK] === 'number' ? atHour(args[CLOCK]) : undefined,
        });
        const query = context.callContext.currentQueryContext;
        query.block = { ...query.block, balance: purse };
        const result = await contract.circuits[circuit](context, ...given.map(([, v]) => v));
        state = result.context.callContext.currentQueryContext.state;
        last = result;
        const { unshieldedInputs, unshieldedOutputs } =
          result.context.callContext.currentQueryContext.effects;
        for (const [token, n] of unshieldedInputs) {
          balance += n;
          purse = new Map([[token, balance]]);
        }
        for (const [token, n] of unshieldedOutputs) {
          balance -= n;
          purse = new Map([[token, balance]]);
        }

        const open = publicValues(result);
        const all = [...given, ...brought].filter(
          ([name], i, list) => list.findIndex(([n]) => n === name) === i,
        );
        const isSeen = ([name, v]: Inputs[number]) =>
          deduced.includes(name) || open.has(encode(v) ?? '-');
        const named = new Set(all.map(([, v]) => encode(v)));
        /* hashes the circuit made: a commitment, an id, a root */
        const made = [...open].filter((v) => v.length > 40 && !named.has(v));
        return {
          ...move,
          error: null,
          gave: Array.isArray(result.result) ? null : print('', result.result).value,
          rows: rows(ledger(state), balance),
          seen: [
            ...all.filter(isSeen).map(show),
            ...made.map((v) => ({ name: 'hash', value: `${v.slice(0, 8)}…` })),
          ],
          kept: all.filter((v) => !isSeen(v)).map(show),
        };
      } catch (e) {
        const message = e instanceof Error ? e.message : String(e);
        const error = message.replace(/^failed assert: /, '');
        const kept = [...given, ...brought].filter(
          ([name], i, list) => list.findIndex(([n]) => n === name) === i,
        );
        return {
          ...move,
          error,
          gave: null,
          rows: rows(ledger(state), balance),
          seen: [],
          kept: kept.map(show),
        };
      }
    },
  };
  return bench;
}
