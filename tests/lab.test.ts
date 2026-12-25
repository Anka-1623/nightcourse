import { readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { COMPACT_LESSONS, PROJECTS } from '../src/content';
import { labText } from '../src/content/lab-text';
import {
  benchPlan,
  isTaskKey,
  LAB_IDS,
  LABS,
  labOf,
  meets,
  taskKey,
  type Args,
} from '../src/content/labs';
import type { Goal, Run } from '../src/content/types';
import { LANGS } from '../src/i18n';
import { openBench, type Call } from '../src/lib/lab';

const [ANA, BEN, CEM] = [0, 1, 2];
type Play = [who: number, circuit: string, args?: Args, cheat?: boolean];

/** One press for each task, in order. */
const SOLUTIONS: Record<(typeof LAB_IDS)[number], Play[][]> = {
  message: [
    [[ANA, 'storeMessage', { newMessage: 'Hello' }]],
    [[BEN, 'storeMessage', { newMessage: 'Bye' }]],
  ],
  commitment: [
    [[ANA, 'commitBid', { bid: 40 }]],
    [[ANA, 'proveBid', { bid: 50 }]],
    [[BEN, 'proveBid', { bid: 40 }]],
    [[ANA, 'proveBid', { bid: 40 }]],
  ],
  vote: [
    [[ANA, 'vote', { choice: true }]],
    [[BEN, 'vote', { choice: false }]],
    [[BEN, 'vote', { choice: true }]],
  ],
  lock: [[[ANA, 'set', { v: 7 }]], [[BEN, 'clear']], [[ANA, 'clear']], [[ANA, 'set', { v: 7 }]]],
  members: [
    [[ANA, 'add', { member: BEN }]],
    [[BEN, 'add', { member: CEM }]],
    [[CEM, 'enter']],
    [[BEN, 'enter']],
    [[BEN, 'enter']],
  ],
  scores: [
    [[ANA, 'save', { player: ANA, score: 120 }]],
    [[ANA, 'scoreOf', { player: BEN }]],
    [[BEN, 'save', { player: ANA, score: 1 }]],
  ],
  split: [
    [[ANA, 'split', { total: 17, people: 5 }]],
    [[ANA, 'split', { total: 17, people: 5 }, true]],
    [[ANA, 'split', { total: 17, people: 0 }]],
  ],
  show: [
    [[ANA, 'buy']],
    [[ANA, 'buy']],
    [[CEM, 'enter']],
    [
      [BEN, 'buy'],
      [CEM, 'buy'],
    ],
    [
      [ANA, 'enter'],
      [ANA, 'enter'],
    ],
  ],
};

async function play(id: (typeof LAB_IDS)[number], moves: Play[]) {
  const bench = await openBench(id);
  const log: Call[] = [];
  for (const [who, circuit, args = {}, cheat] of moves)
    log.push(await bench.call(who, circuit, args, cheat));
  return log;
}
const names = (list: { name: string }[]) => list.map((v) => v.name);

describe.each(LAB_IDS)('the lab %s', (id) => {
  it('can be solved, one task after the other', async () => {
    const bench = await openBench(id);
    const log: Call[] = [];
    const { tasks } = LABS[id];
    expect(SOLUTIONS[id]).toHaveLength(tasks.length);
    for (const [i, moves] of SOLUTIONS[id].entries()) {
      expect(tasks[i](log), `task ${i + 1} before`).toBe(false);
      for (const [who, circuit, args = {}, cheat] of moves)
        log.push(await bench.call(who, circuit, args, cheat));
      expect(tasks[i](log), `task ${i + 1} after`).toBe(true);
    }
  });
  it('runs a compiled contract that a lesson teaches', () => {
    expect(readdirSync('contracts/compiled')).toContain(`${id}.js`);
    expect(readdirSync('contracts')).toContain(`${id}.compact`);
    const { lesson } = LABS[id];
    expect([...COMPACT_LESSONS, ...PROJECTS].some((l) => l.id === lesson)).toBe(true);
    expect(labOf(lesson)).toBe(id);
  });
  it('has words in every language', () => {
    for (const lang of LANGS) {
      const text = labText(lang, id);
      expect(text.tasks).toHaveLength(LABS[id].tasks.length);
      for (const t of text.tasks) expect(t.todo + t.why).toMatch(/\.$/);
    }
  });
});

describe('what the network sees', () => {
  it('is only what the contract discloses', async () => {
    const [seal] = await play('commitment', [[ANA, 'commitBid', { bid: 40 }]]);
    expect(names(seal.seen)).toEqual(['hash']);
    expect(names(seal.kept)).toEqual(['bid', 'salt']);

    const [set] = await play('lock', [[ANA, 'set', { v: 7 }]]);
    expect(names(set.seen)).toEqual(['v', 'hash']);
    expect(names(set.kept)).toEqual(['secretKey']);

    const [split] = await play('split', [[ANA, 'split', { total: 17, people: 5 }]]);
    expect(split.seen).toEqual([{ name: 'each', value: '3' }]);
    expect(names(split.kept)).toEqual(['total', 'people', 'rest']);

    const [message] = await play('message', [[ANA, 'storeMessage', { newMessage: 'Selam ığş' }]]);
    expect(message.seen).toEqual([{ name: 'newMessage', value: 'Selam ığş' }]);
    expect(message.kept).toEqual([]);
  });
  it('counts what can be worked out as seen', async () => {
    for (const choice of [true, false]) {
      const [vote] = await play('vote', [[ANA, 'vote', { choice }]]);
      expect(names(vote.seen)).toEqual(['choice']);
    }
  });
  it('doesn’t give away which member came in', async () => {
    const [add, enter] = await play('members', [
      [ANA, 'add', { member: BEN }],
      [BEN, 'enter'],
    ]);
    /* even adding someone only shows a hash of the member id */
    expect(names(add.kept)).toEqual(['member', 'secretKey']);
    expect(names(enter.kept)).toEqual(['path', 'secretKey']);
    const added = add.seen.map((v) => v.value);
    for (const { value } of enter.seen) expect(added).not.toContain(value);
  });
  it('is the same id when a ticket is bought and used, as the lesson says', async () => {
    const [, enter] = await play('show', [
      [ANA, 'buy'],
      [ANA, 'enter'],
    ]);
    const [tickets, used] = ['tickets', 'used'].map((n) => enter.rows.find((r) => r.name === n));
    expect(used!.values).toEqual(tickets!.values);
    expect(names(enter.kept)).toEqual(['secretKey']);
  });
  it('is nothing at all when a check fails', async () => {
    const [enter] = await play('show', [[BEN, 'enter']]);
    expect(enter).toMatchObject({ error: 'No ticket', seen: [] });
  });
  it('changes authority when the same person locks again', async () => {
    const log = await play('lock', [
      [ANA, 'set', { v: 7 }],
      [ANA, 'clear'],
      [ANA, 'set', { v: 7 }],
    ]);
    const [a, , b] = log.map((c) => c.rows.find((r) => r.name === 'authority')!.values[0]);
    expect(a).not.toBe(b);
  });
});

it('recognises the names of tasks', () => {
  expect(isTaskKey(taskKey('show', 4))).toBe(true);
  for (const bad of ['show:5', 'nope:0', 'show', 'show:', 'show:-1', 'show:00', 3, null])
    expect(isTaskKey(bad), String(bad)).toBe(false);
});

/** Every exercise in a lesson, solved by doing what its goals ask for. */
const exercises = COMPACT_LESSONS.flatMap((l) =>
  l.steps.flatMap((s, i) =>
    (s.learn ?? []).flatMap((page): [string, Run][] =>
      page.run ? [[`${l.id}.${i + 1} ${page.heading}`, page.run]] : [],
    ),
  ),
);

describe('exercises in lessons', () => {
  it.each(exercises)('%s can be done, one task after the other', async (_, run) => {
    const plan = benchPlan(run.bench);
    const argsOf = (circuit: string, given: Args = {}) => {
      const fields = plan.circuits.find((c) => c.name === circuit)!.fields;
      expect(Object.keys(given).every((name) => fields.some((f) => f.name === name))).toBe(true);
      return { ...Object.fromEntries(fields.map((f) => [f.name, f.start])), ...given };
    };
    const bench = await openBench(run.bench);
    for (const { who, circuit, args } of run.before ?? [])
      expect((await bench.call(who, circuit, argsOf(circuit, args))).error).toBeNull();

    const log: Call[] = [];
    const done = (goals: Goal[]) => goals.every((goal) => meets(log, goal));
    for (const { needs } of run.tasks) {
      expect(done(needs)).toBe(false);
      if (run.race) log.push(...(await bench.race(needs[0].circuit, {})));
      else
        for (const goal of needs) {
          expect(run.circuits ?? plan.circuits.map((c) => c.name)).toContain(goal.circuit);
          /* where the text leaves the value open, take one that fits */
          const open: Args =
            goal.gives === 'false'
              ? { n: 99 }
              : goal.refused === 'Nothing is free'
                ? { 'price 2': 0 }
                : {};
          const args = argsOf(goal.circuit, { ...open, ...goal.args });
          log.push(await bench.call(goal.who ?? ANA, goal.circuit, args, goal.cheat));
        }
      expect(done(needs)).toBe(true);
    }
  });
  it('never show a balance that has to be guessed', async () => {
    const bench = await openBench('balance');
    const call = await bench.call(ANA, 'balanceExceeds', { n: 20 });
    expect(call).toMatchObject({ gave: 'true', error: null });
    expect(JSON.stringify(call)).not.toContain('73');
  });
});
