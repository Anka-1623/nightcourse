import type { Goal } from './types';

/** Contracts from the lessons, ready to run in the browser. Each belongs to one lesson. */
export const LAB_IDS = [
  'message',
  'commitment',
  'vote',
  'lock',
  'members',
  'scores',
  'split',
  'deadline',
  'auction',
  'tip-jar',
  'notice',
  'coupon',
  'show',
] as const;
export type LabId = (typeof LAB_IDS)[number];
/** These run inside a lesson only. */
const LESSON_BENCHES = [
  'counter',
  'balance',
  'basket',
  'event',
  'ticket-office',
  'visits',
  'visits-counter',
  'token',
  'coupon-fixed',
] as const;
export const BENCH_IDS = [...LAB_IDS, ...LESSON_BENCHES] as const;
export type BenchId = (typeof BENCH_IDS)[number];
export const asLabId = (id: string) => LAB_IDS.find((l) => l === id);
export const labHref = (id: LabId) => `/lab/${id}`;

export const PEOPLE = ['Ana', 'Ben', 'Cem'] as const;

/** What goes into a circuit. A person is an index into `PEOPLE`. */
export type Field =
  | { kind: 'number' | 'person'; name: string; start: number }
  | { kind: 'text'; name: string; start: string }
  | { kind: 'boolean'; name: string; start: boolean };
export type Args = Record<string, number | string | boolean>;
export type Circuit = {
  name: string;
  fields: Field[];
  /** Arguments that aren't sent, but that anyone can work out from what changed. */
  deduced?: string[];
};

/** One press of a button, as far as a task is concerned. */
export type Move = {
  who: number;
  circuit: string;
  args: Args;
  cheat: boolean;
  error: string | null;
  /** What the circuit returned to the app. */
  gave: string | null;
};

export type BenchPlan = {
  people: number;
  circuits: Circuit[];
  /** The device can be told to lie. */
  cheats?: boolean;
};
export type Lab = BenchPlan & {
  lesson: number;
  /** Each looks at everything that happened so far and says whether the task is done. */
  tasks: ((log: Move[]) => boolean)[];
};

const [ANA, BEN, CEM] = [0, 1, 2];
const number = (name: string, start: number): Field => ({ kind: 'number', name, start });
const person = (name: string, start: number): Field => ({ kind: 'person', name, start });

const went = (log: Move[], circuit: string) => log.filter((m) => m.circuit === circuit && !m.error);
const refused = (log: Move[], circuit: string, why = '') =>
  log.filter((m) => m.circuit === circuit && m.error?.includes(why));

/** Not an argument: the block time of a call, in hours of the evening that `deadline` is about. */
export const CLOCK = 'clock';
/** The code that the coupon was made with. People find it out by trying. */
export const COUPON = 7;

export const LABS: Record<LabId, Lab> = {
  message: {
    lesson: 102,
    people: 2,
    circuits: [
      { name: 'storeMessage', fields: [{ kind: 'text', name: 'newMessage', start: 'Hello' }] },
    ],
    tasks: [
      (log) => went(log, 'storeMessage').some((m) => m.who === ANA),
      (log) => {
        const all = went(log, 'storeMessage');
        const first = all.findIndex((m) => m.who === ANA);
        return first >= 0 && all.slice(first).some((m) => m.who === BEN);
      },
    ],
  },
  commitment: {
    lesson: 104,
    people: 2,
    circuits: [
      { name: 'commitBid', fields: [number('bid', 40)] },
      { name: 'proveBid', fields: [number('bid', 40)] },
    ],
    tasks: [
      (log) => went(log, 'commitBid').some((m) => m.who === ANA && m.args.bid === 40),
      (log) => refused(log, 'proveBid').some((m) => m.who === ANA && m.args.bid !== 40),
      (log) => refused(log, 'proveBid').some((m) => m.who === BEN && m.args.bid === 40),
      (log) => went(log, 'proveBid').some((m) => m.who === ANA && m.args.bid === 40),
    ],
  },
  vote: {
    lesson: 105,
    people: 2,
    circuits: [
      {
        name: 'vote',
        fields: [{ kind: 'boolean', name: 'choice', start: true }],
        deduced: ['choice'],
      },
    ],
    tasks: [
      (log) => went(log, 'vote').some((m) => m.who === ANA && m.args.choice === true),
      (log) => went(log, 'vote').some((m) => m.who === BEN && m.args.choice === false),
      (log) => [ANA, BEN].some((who) => went(log, 'vote').filter((m) => m.who === who).length > 1),
    ],
  },
  lock: {
    lesson: 106,
    people: 2,
    circuits: [
      { name: 'set', fields: [number('v', 7)] },
      { name: 'clear', fields: [] },
    ],
    tasks: [
      (log) => went(log, 'set').some((m) => m.who === ANA),
      (log) => refused(log, 'clear', 'Not the owner').length > 0,
      (log) => went(log, 'clear').some((m) => m.who === ANA),
      (log) => went(log, 'set').filter((m) => m.who === ANA).length > 1,
    ],
  },
  members: {
    lesson: 109,
    people: 3,
    circuits: [
      { name: 'add', fields: [person('member', BEN)] },
      { name: 'enter', fields: [] },
    ],
    tasks: [
      (log) => went(log, 'add').some((m) => m.args.member === BEN),
      (log) => refused(log, 'add').some((m) => m.who !== ANA),
      (log) => refused(log, 'enter').some((m) => m.who === CEM),
      (log) => went(log, 'enter').some((m) => m.who === BEN),
      (log) => refused(log, 'enter', 'Already').length > 0,
    ],
  },
  scores: {
    lesson: 111,
    people: 2,
    circuits: [
      { name: 'save', fields: [person('player', ANA), number('score', 120)] },
      { name: 'scoreOf', fields: [person('player', ANA)] },
    ],
    tasks: [
      (log) => went(log, 'save').some((m) => m.who === ANA && m.args.player === ANA),
      (log) => refused(log, 'scoreOf').length > 0,
      (log) => {
        const saves = went(log, 'save').filter((m) => m.args.player === ANA);
        const own = saves.findIndex((m) => m.who === ANA);
        return own >= 0 && saves.slice(own).some((m) => m.who === BEN);
      },
    ],
  },
  split: {
    lesson: 116,
    people: 1,
    cheats: true,
    circuits: [{ name: 'split', fields: [number('total', 17), number('people', 5)] }],
    tasks: [
      (log) =>
        went(log, 'split').some((m) => !m.cheat && m.args.total === 17 && m.args.people === 5),
      (log) => refused(log, 'split').some((m) => m.cheat),
      (log) => refused(log, 'split').some((m) => m.args.people === 0),
    ],
  },
  deadline: {
    lesson: 117,
    people: 2,
    circuits: [
      { name: 'buy', fields: [number(CLOCK, 18)] },
      { name: 'enter', fields: [number(CLOCK, 18)] },
    ],
    tasks: [
      (log) => went(log, 'buy').length > 0,
      (log) => refused(log, 'enter', 'Doors').length > 0,
      (log) => refused(log, 'buy', 'over').some((m) => m.args[CLOCK] === 20),
      (log) => went(log, 'enter').length > 0,
    ],
  },
  auction: {
    lesson: 118,
    people: 3,
    circuits: [
      { name: 'bid', fields: [number('amount', 40)] },
      { name: 'next', fields: [] },
      { name: 'reveal', fields: [number('amount', 40)] },
    ],
    tasks: [
      (log) => [BEN, CEM].every((who) => went(log, 'bid').some((m) => m.who === who)),
      (log) => refused(log, 'reveal', 'Not the time').length > 0,
      (log) => refused(log, 'next', 'Not the host').length > 0,
      (log) => went(log, 'next').length > 0,
      (log) => refused(log, 'reveal', 'Not your bid').length > 0,
      (log) => [BEN, CEM].every((who) => went(log, 'reveal').some((m) => m.who === who)),
    ],
  },
  'tip-jar': {
    lesson: 119,
    people: 2,
    circuits: [
      { name: 'tip', fields: [number('amount', 30)] },
      { name: 'payOut', fields: [person('to', ANA), number('amount', 50)] },
    ],
    tasks: [
      (log) => went(log, 'tip').some((m) => m.who === BEN),
      (log) => refused(log, 'payOut', 'Not the owner').length > 0,
      (log) => refused(log, 'payOut', 'Not enough').length > 0,
      (log) => went(log, 'payOut').some((m) => m.who === ANA),
    ],
  },
  notice: {
    lesson: 120,
    people: 2,
    circuits: [{ name: 'post', fields: [{ kind: 'text', name: 'text', start: 'Doors at 20:00' }] }],
    tasks: [
      (log) => went(log, 'post').some((m) => m.who === ANA),
      (log) => refused(log, 'post', 'Not the owner').some((m) => m.who === BEN),
    ],
  },
  coupon: {
    lesson: 121,
    people: 2,
    circuits: [
      { name: 'hashCode', fields: [number('code', 1)] },
      { name: 'redeem', fields: [number('code', 1)] },
    ],
    tasks: [
      (log) => went(log, 'hashCode').some((m) => m.args.code === COUPON),
      (log) => went(log, 'redeem').length > 0,
      (log) => went(log, 'redeem').length > 1,
    ],
  },
  show: {
    lesson: 303,
    people: 3,
    circuits: [
      { name: 'buy', fields: [] },
      { name: 'enter', fields: [] },
    ],
    tasks: [
      (log) => went(log, 'buy').some((m) => m.who === ANA),
      (log) => refused(log, 'buy', 'One ticket').length > 0,
      (log) => refused(log, 'enter', 'No ticket').length > 0,
      (log) => refused(log, 'buy', 'Sold out').length > 0,
      (log) => refused(log, 'enter', 'Already inside').length > 0,
    ],
  },
};

const PRICES = [3, 5, 2, 4].map((price, i) => number(`price ${i + 1}`, price));
const MORE: Record<(typeof LESSON_BENCHES)[number], BenchPlan> = {
  counter: { people: 2, circuits: [{ name: 'increment', fields: [] }] },
  balance: { people: 1, circuits: [{ name: 'balanceExceeds', fields: [number('n', 20)] }] },
  basket: {
    people: 1,
    circuits: [
      { name: 'checkPrices', fields: PRICES },
      { name: 'checkout', fields: PRICES },
    ],
  },
  event: { people: 3, circuits: [{ name: 'buy', fields: [] }] },
  'ticket-office': {
    people: 2,
    circuits: [
      { name: 'book', fields: [person('holder', ANA), number('seat', 12)] },
      { name: 'seatOf', fields: [person('holder', ANA)] },
    ],
  },
  visits: { people: 2, circuits: [{ name: 'visit', fields: [] }] },
  'visits-counter': { people: 2, circuits: [{ name: 'visit', fields: [] }] },
  'coupon-fixed': { people: 2, circuits: [{ name: 'redeem', fields: [number('code', 7)] }] },
  token: { people: 2, circuits: [{ name: 'mint', fields: [number('amount', 1000)] }] },
};
export const benchPlan = (id: BenchId): BenchPlan =>
  id in LABS ? LABS[id as LabId] : MORE[id as keyof typeof MORE];

/** Did one of these calls do what the goal asks for? */
export const meets = (log: Move[], goal: Goal) =>
  log.some(
    (m) =>
      m.circuit === goal.circuit &&
      (goal.who === undefined || m.who === goal.who) &&
      (goal.cheat === undefined || m.cheat === goal.cheat) &&
      (goal.gives === undefined || m.gave === goal.gives) &&
      (goal.refused === undefined ? !m.error : !!m.error?.includes(goal.refused)) &&
      Object.entries(goal.args ?? {}).every(([name, value]) => m.args[name] === value),
  );

export const labOf = (lesson: number) =>
  /* the app around the ticket contract: its tests and its project */
  lesson === 403 || lesson === 304 ? 'show' : LAB_IDS.find((id) => LABS[id].lesson === lesson);
/** Names a task in saved progress. */
export const taskKey = (id: LabId, task: number) => `${id}:${task}`;
export const isTaskKey = (v: unknown): v is string => {
  const [id, n] = typeof v === 'string' ? v.split(':') : [];
  const lab = asLabId(id ?? '');
  return !!lab && v === taskKey(lab, Number(n)) && LABS[lab].tasks[Number(n)] !== undefined;
};
