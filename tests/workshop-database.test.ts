import { beforeAll, describe, expect, it } from 'vitest';
import { planOf } from '../src/content/workshops/plan';
import { readThemes } from '../src/content/workshops';
import { allSeals, newSalt, openVault, tryAll } from '../src/lib/vault';
import type { Me, Mine, Panel, Screen } from '../src/lib/workshop';
import { openDatabase } from './postgres';

let db: Awaited<ReturnType<typeof openDatabase>>['db'];
let as: Awaited<ReturnType<typeof openDatabase>>['as'];
let books: Awaited<ReturnType<typeof allSeals>>;
const HOST = 1;

/** Calls a function by name, as somebody. */
async function call<T = unknown>(who: number | null, name: string, args: Record<string, unknown>) {
  const names = Object.keys(args);
  const list = names.map((n, i) => `${n} => $${i + 1}`).join(', ');
  const values = Object.values(args).map((v) =>
    typeof v === 'object' && v !== null ? JSON.stringify(v) : v,
  );
  return (await as<{ r: T }>(who, `select public.${name}(${list}) as r`, values))[0].r;
}
const themes = readThemes('en');
const open = (plan: unknown, extra = {}, who: number | null = HOST) =>
  call<string>(who, 'workshop_open', {
    theme: 'open-night',
    plan,
    books,
    team_size: 2,
    rehearsal: false,
    ...extra,
  });
const stage = (kind: string, parts = 1) => ({ kind, parts, minutes: 5 });
const act = (room_code: string, action: string, value?: number, other?: number) =>
  call(HOST, 'workshop_control', { room_code, action, value: value ?? null, other: other ?? null });
const panel = (room_code: string) => call<Panel>(HOST, 'workshop_panel', { room_code });
const screen = (room_code: string) => call<Screen>(null, 'workshop_screen', { room_code });
/** User n takes a seat, by default somebody who isn't the host. */
const join = async (room_code: string, n = 2) =>
  (await call<{ token: string }>(n, 'workshop_join', { room_code })).token;
const look = (player: string) => call<Me>(null, 'workshop_me', { player });
const mark = (player: string, at_stage: number, part = 0, value = 0) =>
  call(null, 'workshop_mark', { player, at_stage, part, value });

beforeAll(async () => {
  [{ db, as }, books] = await Promise.all([openDatabase(), allSeals()]);
  /* user 9 has an account, but no name yet */
  for (let n = 1; n <= 8; n++) await call(n, 'set_name', { new_name: `user_${n}` });
}, 60_000);

describe('who may do what', () => {
  it.each(['rooms', 'teams', 'players', 'marks', 'breaks', 'scores', 'reports', 'weeks', 'extras'])(
    'keeps browsers out of workshop_%s',
    async (table) => {
      for (const who of [null, 1])
        for (const sql of ['select * from', 'delete from'])
          await expect(as(who, `${sql} public.workshop_${table}`)).rejects.toThrow(
            'permission denied',
          );
    },
  );
  it('leaves only the doors open', async () => {
    const { rows } = await db.query<{ f: string; anon: boolean; user: boolean }>(`
      select p.proname as f, has_function_privilege('anon', p.oid, 'execute') as anon,
        has_function_privilege('authenticated', p.oid, 'execute') as user
      from pg_proc p where p.pronamespace = 'public'::regnamespace and p.proname like 'workshop\\_%'`);
    const names = (key: 'anon' | 'user') =>
      rows.flatMap((r) => (r[key] ? [r.f.replace('workshop_', '')] : [])).sort();
    const anyone = 'break extra help hint mark me numbers screen seal wave week'.split(' ');
    expect(names('anon')).toEqual(anyone);
    expect(names('user')).toEqual(
      [...anyone, 'control', 'forget', 'join', 'mine', 'open', 'panel'].sort(),
    );
  });
  it('lets only the host lead', async () => {
    const code = await open([stage('seats')]);
    await expect(open([stage('seats')], {}, null)).rejects.toThrow('permission denied');
    for (const [f, args] of [
      ['workshop_panel', { room_code: code }],
      ['workshop_control', { room_code: code, action: 'end' }],
    ] as const)
      await expect(call(2, f, args)).rejects.toThrow('not_yours');
    await act(code, 'end');
    await expect(join(code)).rejects.toThrow('no_room');
  });
  it('refuses plans and books it does not know', async () => {
    for (const plan of [[], [stage('dance')], [{ kind: 'talk' }], '"x"', [stage('write', 10)]])
      await expect(open(plan)).rejects.toThrow('bad_plan');
    for (const wrong of [{}, { plain: ['x'], fixed: [] }, { ...books, more: [] }])
      await expect(open([stage('seats')], { books: wrong })).rejects.toThrow('bad_books');
    await expect(open([stage('seats')], { theme: '<b>' })).rejects.toThrow();
    const codes = [];
    for (let i = 0; i < 3; i++) codes.push(await open([stage('seats')]));
    await expect(open([stage('seats')])).rejects.toThrow('too_many_rooms');
    for (const code of codes) await act(code, 'end');
  });
});

it('plays a whole evening', async () => {
  const vault = await openVault();
  const plan = [
    stage('seats'),
    stage('try'),
    stage('crack'),
    stage('quiz', 2),
    stage('write', 4),
    stage('seal'),
    stage('raid'),
    stage('together'),
  ];
  const code = await open(plan);
  expect(code).toMatch(/^[A-HJ-NP-Z2-9]{5}$/);
  await expect(act(code, 'next', -1)).rejects.toThrow('nobody');

  const people: string[] = [];
  for (let i = 0; i < 5; i++) people.push(await join(code.toLowerCase(), i + 2));
  expect(await look(people[4])).toMatchObject({ number: 4, team: null, stage: -1, here: 5 });
  expect((await screen(code)).arrived).toHaveLength(5);
  await expect(mark(people[0], 0)).rejects.toThrow('too_late');

  /* teams */
  await act(code, 'next', -1);
  await act(code, 'next', -1); // a second tap on the same button
  let all = await Promise.all(people.map(look));
  expect(all[0].stage).toBe(0);
  expect((await panel(code)).teams).toHaveLength(3);
  expect(all.map((m) => m.team).sort()).toEqual([1, 1, 2, 2, 3]);
  /* a sixth person joins the team that's one short */
  people.push(await join(code, 7));
  expect((await look(people[5])).team).toBe(3);
  all = await Promise.all(people.map(look));
  const team = (n: number) => people.filter((_, i) => all[i].team === n);
  const [ana, ben] = team(1);
  const [cem, dila] = team(2);
  const [ece, fox] = team(3);
  const me = await look(ana);
  expect(me.mates).toHaveLength(2);
  expect(me.mates).toContain(me.number);

  /* everyone alone: half a team is half the points */
  await act(code, 'next', 0);
  await mark(ana, 1);
  await mark(ana, 1);
  await mark(cem, 1);
  await mark(dila, 1);
  await expect(mark(ana, 2)).rejects.toThrow('too_late');
  let points = (await panel(code)).teams.map((t) => t.points);
  expect(points).toEqual([50, 100, 0]);

  /* crack: only the right code counts, and the first team gets extra */
  await act(code, 'next', 1);
  const { hash } = await look(ana);
  const secret = tryAll(vault, 'plain', hash!).code!;
  expect(JSON.stringify(await look(ana))).not.toContain('secret');
  await expect(mark(ana, 2, 0, (secret + 1) % 256)).rejects.toThrow('wrong');
  await mark(ana, 2, 0, secret);
  expect((await look(ben)).done).toEqual({ 0: secret });
  await mark(cem, 2, 0, tryAll(vault, 'plain', (await look(cem)).hash!).code!);
  points = (await panel(code)).teams.map((t) => t.points);
  expect(points).toEqual([50 + 130, 100 + 120, 0]);

  /* pausing stops the clock, more time adds to it */
  await act(code, 'hold');
  expect((await look(ana)).held).toBe(true);
  await act(code, 'go');
  await act(code, 'more');
  const { left, held } = await look(ana);
  expect(held).toBe(false);
  expect(left).toBeGreaterThan(400);
  expect(left).toBeLessThanOrEqual(420);

  /* back and forth keeps what was done */
  await act(code, 'back', 2);
  expect((await panel(code)).teams.map((t) => t.points)).toEqual([50, 100, 0]);
  await act(code, 'next', 1);
  expect((await panel(code)).teams.map((t) => t.points)).toEqual([180, 220, 0]);

  /* quiz: 2 of 2 and 1 of 2 */
  await act(code, 'next', 2);
  await mark(ana, 3, 0, 99);
  await mark(ben, 3, 0, 1);
  expect((await panel(code)).teams[0].points).toBe(180 + 75);
  expect(await screen(code)).toMatchObject({ lit: 2, right: 3 });

  /* writing: every line once, no matter who */
  await act(code, 'next', 3);
  for (const part of [0, 1, 1, 2, 3]) await mark(part % 2 ? ana : ben, 4, part);
  await expect(mark(ana, 4, 4)).rejects.toThrow('bad_part');
  await mark(ece, 4, 0);
  expect((await panel(code)).teams.map((t) => t.done)).toEqual([100, 0, 25]);

  /* seals: one plain, one with the public salt, one with a secret salt */
  await act(code, 'next', 4);
  const seal = (player: string, way: string, text: string) =>
    call(null, 'workshop_seal', { player, at_stage: 5, way, seal: text });
  await expect(seal(ana, 'plain', 'hello')).rejects.toThrow('bad_seal');
  await seal(ana, 'plain', vault.seal('plain', 7));
  await seal(ben, 'plain', vault.seal('plain', 8)); // too late, the first one stays
  await seal(cem, 'fixed', vault.seal('fixed', 200));
  await seal(ece, 'secret', vault.seal('secret', 200, newSalt()));

  await act(code, 'next', 5);
  const { targets } = await look(ece);
  expect(targets).toEqual([
    { team: 1, way: 'plain', seal: vault.seal('plain', 7), open: false },
    { team: 2, way: 'fixed', seal: vault.seal('fixed', 200), open: false },
  ]);
  const crack = (player: string, target: number, guess: number | null) =>
    call(null, 'workshop_break', { player, at_stage: 6, target, guess });
  await expect(crack(ece, 1, 8)).rejects.toThrow('wrong');
  await expect(crack(ana, 1, 7)).rejects.toThrow('wrong'); // their own
  await expect(crack(ana, 3, 200)).rejects.toThrow('wrong');
  await expect(crack(ana, 2, null)).rejects.toThrow('wrong');
  await crack(ece, 1, 7);
  await crack(fox, 1, 7);
  await crack(ece, 2, 200);
  const before = (await panel(code)).teams.map((t) => t.points);
  expect(await screen(code)).toMatchObject({
    teams: [
      { team: 1, sealed: true, open: true },
      { team: 2, sealed: true, open: true },
      { team: 3, sealed: true, open: false },
    ],
  });
  /* a line, the third seal in time, two seals opened, and their own still closed */
  expect(before[2]).toBe(25 + 110 + 40 + 60);

  /* help, thanks, moving and removing people */
  await call(null, 'workshop_help', { player: dila, needed: true });
  expect((await panel(code)).teams[1].help).toBe(true);
  await act(code, 'helped', 2);
  await act(code, 'thank', 2);
  expect((await panel(code)).teams[1]).toMatchObject({ help: false, points: before[1] + 10 });
  const number = (await look(dila)).number;
  await act(code, 'move', number, 1);
  await act(code, 'move', number, 99);
  expect((await look(dila)).team).toBe(1);
  await act(code, 'drop', number);
  await expect(look(dila)).rejects.toThrow('no_room');

  /* the end: a report with totals, and a week together */
  await act(code, 'next', 6);
  await mark(ana, 7);
  expect((await look(ana)).lit).toBe(1);
  await act(code, 'next', 7);
  const over = await look(ana);
  expect(over).toMatchObject({ ended: true, open: true, sealed: 'plain' });
  expect(over.points).toBeGreaterThan(0);
  const { rooms, reports } = await call<Mine>(HOST, 'workshop_mine', {});
  expect(rooms).toEqual([]);
  expect(reports).toHaveLength(1);
  expect(reports[0]).toMatchObject({ theme: 'open-night', people: 5, teams: 3, lessons: 0 });
  expect(reports[0].stages.map((s) => s.kind)).toEqual(plan.map((s) => s.kind));
  expect(reports[0].stages[2].done).toBe(67);
  expect(JSON.stringify(reports)).not.toContain('host');
  expect((await call<Mine>(2, 'workshop_mine', {})).reports).toEqual([]);
  await expect(join(code, 8)).rejects.toThrow('over');
  expect(await join(code, 2)).toBe(people[0]); // back to the card at the end
  await expect(act(code, 'back', 7)).rejects.toThrow('over');

  const week = (finished: boolean) =>
    call<{ lessons: number; goal: number } | null>(null, 'workshop_week', {
      ticket: over.ticket,
      finished,
    });
  expect(await week(false)).toMatchObject({ lessons: 0, goal: 6 });
  expect(await week(true)).toMatchObject({ lessons: 1 });
  expect((await call<Mine>(HOST, 'workshop_mine', {})).reports[0].lessons).toBe(1);
  expect(await call(null, 'workshop_numbers', {})).toEqual({ workshops: 1, people: 5 });

  /* a day later the room is gone, a week later the goal too. The report stays until it's deleted */
  await db.exec(`update public.workshop_rooms set created_at = now() - interval '25 hours';
    update public.workshop_weeks set until = current_date - 3; select public.workshop_sweep()`);
  await expect(look(ana)).rejects.toThrow('no_room');
  for (const t of ['rooms', 'teams', 'players', 'marks', 'breaks', 'scores', 'weeks'])
    expect((await db.query(`select 1 from public.workshop_${t}`)).rows).toEqual([]);
  expect(await week(true)).toBeNull();
  await call(2, 'workshop_forget', { report: reports[0].id });
  expect((await call<Mine>(HOST, 'workshop_mine', {})).reports).toHaveLength(1);
  await call(HOST, 'workshop_forget', { report: reports[0].id });
  expect((await call<Mine>(HOST, 'workshop_mine', {})).reports).toEqual([]);
});

it.each(themes)('rehearses $id with made-up people, and leaves nothing behind', async (theme) => {
  const plan = planOf(theme);
  const code = await open(plan, { rehearsal: true, team_size: 4 });
  const player = await join(code);
  await act(code, 'next', -1);
  const me = await look(player);
  /* made-up mates don't take work away from a real person */
  expect(me).toMatchObject({ here: 20, mates: [me.number] });
  for (let s = 0; s < plan.length; s++) {
    for (let i = 0; i < 12; i++) await act(code, 'bots');
    const { teams } = await panel(code);
    if (!['seats', 'talk', 'vote', 'show', 'together'].includes(plan[s].kind)) {
      expect(teams.some((t) => t.done > 0)).toBe(true);
      expect(teams.find((t) => t.team === me.team)!.done).toBe(0);
    }
    if (plan[s].kind === 'vote' || plan[s].kind === 'show')
      expect((await panel(code)).lit).toBe(19);
    /* the moon only needs the one real person now */
    if (plan[s].kind === 'together') expect((await screen(code)).lit).toBe(19);
    await act(code, 'next', s);
  }
  expect(await look(player)).toMatchObject({ ended: true, ticket: null });
  expect((await call<Mine>(HOST, 'workshop_mine', {})).reports).toEqual([]);
  expect((await screen(code)).top).toHaveLength(3);
});

it('shows a room that took part, however fast somebody clicks through a rehearsal', async () => {
  const theme = themes.find((x) => x.id === 'meet-midnight')!;
  const code = await open(planOf(theme), { rehearsal: true, team_size: 4 });
  await act(code, 'next', -1);
  const sum = (tally: Screen['tally']) => Object.values(tally!).reduce((a, b) => a + b, 0);
  for (let s = 0; s < theme.stages.length; s++) {
    if (theme.stages[s].kind === 'vote') {
      await act(code, 'show', undefined, 0);
      const { tally } = await screen(code);
      expect(sum(tally)).toBe(19);
      /* they don't all agree */
      expect(Math.max(...Object.values(tally!))).toBeLessThan(19);
    }
    if (theme.stages[s].kind === 'show') {
      const { designs } = await screen(code);
      expect(designs).toHaveLength(5);
      await act(code, 'slide', 5, 0);
      await act(code, 'hold');
      await act(code, 'show', undefined, 5);
      expect(sum((await screen(code)).tally)).toBe(19);
    }
    await act(code, 'next', s);
  }
  expect((await screen(code)).top).toHaveLength(3);
});

it('races for a second code, and brings vaults for a room where every team sealed well', async () => {
  const vault = await openVault();
  const code = await open([stage('seats'), stage('crack', 2), stage('seal'), stage('raid', 5)]);
  const [a, b] = [
    await join(code, 2),
    await join(code, 4),
    await join(code, 5),
    await join(code, 6),
  ];
  await act(code, 'next', -1);
  await act(code, 'next', 0);
  const mates = await Promise.all([a, b].map(look));
  const find = async (p: string) => tryAll(vault, 'plain', (await look(p)).hash!).code!;
  const first = await find(a);
  expect(await look(a)).toMatchObject({ rounds: 2, done: {} });
  await mark(a, 1, 0, first);
  expect((await panel(code)).teams[mates[0].team! - 1].done).toBe(50);
  const second = await find(a);
  await expect(mark(a, 1, 1, (second + 1) % 256)).rejects.toThrow('wrong');
  await mark(a, 1, 1, second);
  expect(await look(a)).toMatchObject({ done: { 0: first, 1: second }, points: 130 });

  await act(code, 'next', 1);
  const before = (await look(a)).points!;
  expect((await screen(code)).vaults).toEqual([]);
  await act(code, 'next', 2);
  const { targets } = await look(a);
  expect(targets!.map((t) => t.team)).toEqual([-1, -2, -3, -4]);
  expect(targets!.map((t) => t.way).sort()).toEqual(['fixed', 'plain', 'plain', 'secret']);
  expect((await look(b)).targets).toEqual(targets); // the same for everyone, every time
  const hit = (target: number, guess: number) =>
    call(null, 'workshop_break', { player: a, at_stage: 3, target, guess });
  for (const t of targets!) {
    const { code: found } = tryAll(vault, t.way, t.seal);
    if (t.way === 'secret') {
      expect(found).toBeNull();
      await expect(hit(t.team, 0)).rejects.toThrow('wrong');
    } else {
      await expect(hit(t.team, (found! + 1) % 256)).rejects.toThrow('wrong');
      await hit(t.team, found!);
    }
  }
  await expect(hit(-5, 0)).rejects.toThrow('wrong');
  expect(await look(a)).toMatchObject({ points: before + 30 });
  const { vaults } = await screen(code);
  expect(vaults!.filter((v) => v.by === mates[0].team)).toHaveLength(3);
  expect(vaults!.filter((v) => v.by === null)).toHaveLength(1);
  await act(code, 'end');
});

it('counts only people whose phone was heard from lately', async () => {
  const code = await open([stage('seats'), stage('crack')]);
  const [a, b] = [await join(code), await join(code, 3)];
  await act(code, 'next', -1);
  await db.query(
    `update public.workshop_players set seen_at = now() - interval '4 minutes' where token = $1`,
    [b],
  );
  expect((await look(a)).mates).toHaveLength(1);
  expect((await look(b)).number).toBe(1); // back again
  expect((await look(a)).mates).toHaveLength(2);
  await act(code, 'end');
});

it('seats people with their account, once, and under their own name', async () => {
  const code = await open([stage('seats'), stage('crack')]);
  await expect(call(null, 'workshop_join', { room_code: code })).rejects.toThrow(
    'permission denied',
  );
  await expect(join(code, 9)).rejects.toThrow('no_name');
  const [a, b] = [await join(code, 2), await join(code, 3)];
  expect(await join(code, 2)).toBe(a);
  expect(await look(a)).toMatchObject({ number: 0, here: 2, names: { 0: 'user_2' } });
  expect((await screen(code)).names).toEqual({ 0: 'user_2', 1: 'user_3' });
  expect((await panel(code)).names).toEqual({ 0: 'user_2', 1: 'user_3' });
  await act(code, 'next', -1);
  expect((await look(b)).names).toEqual({ 0: 'user_2', 1: 'user_3' });
  /* the draw calls them by name, after that nobody is on the big screen any more */
  expect((await screen(code)).names).toEqual({ 0: 'user_2', 1: 'user_3' });
  await act(code, 'next', 0);
  expect((await screen(code)).names).toBeNull();
  /* whoever deletes their account is gone from the room as well */
  await call(3, 'delete_account', {});
  await expect(look(b)).rejects.toThrow('no_room');
  await act(code, 'end');
});

describe('hints, extra tasks and stars', () => {
  const hint = (player: string, at_stage: number, n: number | null) =>
    call(null, 'workshop_hint', { player, at_stage, hint: n });
  const extra = (player: string, at_stage: number, good: boolean) =>
    call(null, 'workshop_extra', { player, at_stage, good });

  it('opens a hint for the whole team, once, and takes 10 points for it', async () => {
    const code = await open([stage('seats'), stage('write', 2), stage('talk')]);
    const [a, b] = [await join(code, 2), await join(code, 4)];
    await act(code, 'next', -1);
    await expect(hint(a, 0, 1)).rejects.toThrow('too_late'); // nothing to be stuck on yet
    await act(code, 'next', 0);
    expect(await look(a)).toMatchObject({ hints: 0, extra: null, points: 0 });
    await hint(a, 1, 1);
    await hint(b, 1, 1); // at the same time
    expect(await look(b)).toMatchObject({ hints: 1, points: 0 }); // never below zero
    await hint(b, 1, 3); // no skipping
    expect((await look(a)).hints).toBe(2);
    for (const wrong of [0, 4, null]) await expect(hint(a, 1, wrong)).rejects.toThrow('bad_part');
    await mark(a, 1, 0);
    await mark(b, 1, 1);
    expect((await look(a)).points).toBe(130 - 20);
    await act(code, 'next', 1);
    expect(await look(a)).toMatchObject({ points: 110, hints: 0 });
    await act(code, 'end');
  });
  it('lets people do more once their part is done', async () => {
    const code = await open([stage('seats'), stage('try'), stage('write', 2)]);
    const [a, b] = [await join(code, 2), await join(code, 4)];
    await act(code, 'next', -1);
    await act(code, 'next', 0);
    await expect(extra(a, 1, true)).rejects.toThrow('too_early');
    await mark(a, 1);
    await expect(extra(b, 1, true)).rejects.toThrow('too_early'); // everyone for themselves
    await extra(a, 1, true);
    await extra(a, 1, false); // one try
    expect(await look(a)).toMatchObject({ extra: 1, points: 50 + 10 });
    expect((await look(b)).extra).toBeNull();
    await act(code, 'next', 1);
    await mark(a, 2, 0);
    await expect(extra(a, 2, true)).rejects.toThrow('too_early'); // here the whole team counts
    await mark(a, 2, 1);
    await extra(a, 2, true);
    await extra(b, 2, false);
    expect((await look(a)).points).toBe(60 + 130 + 10);
    await act(code, 'end');
  });
  it('sends a star to the big screen, but not too often', async () => {
    const code = await open([stage('seats')]);
    const a = await join(code, 2);
    expect((await screen(code)).waves).toEqual([]);
    await call(null, 'workshop_wave', { player: a });
    const [first] = (await screen(code)).waves!;
    expect(first.number).toBe(0);
    expect(Math.abs(Date.now() - first.at)).toBeLessThan(60_000);
    await call(null, 'workshop_wave', { player: a });
    expect((await screen(code)).waves).toEqual([first]);
    await act(code, 'next', -1);
    expect((await screen(code)).waves).toBeNull();
    await act(code, 'end');
  });
});

describe('the draw', () => {
  const seat = async (room_code: string, n: number, desk: boolean) =>
    (await call<{ token: string }>(n, 'workshop_join', { room_code, desk })).token;
  it('spreads the computers over the teams, and can be done again', async () => {
    const code = await open([stage('seats'), stage('talk')]);
    /* four people on computers come first and sit together */
    const people: string[] = [];
    for (const n of [1, 2, 4, 5, 6, 7, 8]) people.push(await seat(code, n, n <= 5));
    expect((await look(people[0])).drawn).toBeNull();
    await act(code, 'next', -1);
    const check = async () => {
      const { seated, tables, drawn } = await screen(code);
      expect(tables).toBe(4);
      expect(drawn).toBeGreaterThanOrEqual(0);
      expect(seated).toHaveLength(7);
      for (let team = 1; team <= 4; team++) {
        const there = seated!.filter((p) => p.team === team).map((p) => p.number);
        expect(there.filter((n) => n < 4)).toHaveLength(1);
        expect(there.length).toBeGreaterThan(0);
      }
      return JSON.stringify(seated);
    };
    const seen = new Set([await check()]);
    for (let i = 0; i < 6; i++) {
      await act(code, 'redraw');
      seen.add(await check());
    }
    expect(seen.size).toBeGreaterThan(1);
    const me = await look(people[0]);
    expect(me.desks).toEqual([0]);
    expect((await panel(code)).people.filter((p) => p.desk)).toHaveLength(4);
    /* once they sit, nobody is moved by accident */
    await act(code, 'next', 0);
    const teams = await Promise.all(people.map(async (p) => (await look(p)).team));
    await act(code, 'redraw');
    expect(await Promise.all(people.map(async (p) => (await look(p)).team))).toEqual(teams);
    expect(await look(people[0])).toMatchObject({ drawn: null });
    expect((await screen(code)).seated).toBeNull();
    await act(code, 'end');
  });
});

describe('with the host', () => {
  const two = async (...stages: object[]) => {
    const code = await open([stage('seats'), ...stages]);
    const people = [
      await join(code, 2),
      await join(code, 4),
      await join(code, 5),
      await join(code, 6),
    ];
    await act(code, 'next', -1);
    const seats = await Promise.all(people.map(look));
    const of = (team: number) => people.filter((_, i) => seats[i].team === team);
    await act(code, 'next', 0);
    return { code, one: of(1), other: of(2) };
  };
  it('goes through slides, and counts who got lost', async () => {
    const { code, one } = await two(stage('talk', 3), stage('talk'));
    await mark(one[0], 1, 0, 1);
    await mark(one[1], 1, 0, 1);
    expect((await panel(code)).lit).toBe(2);
    await mark(one[1], 1, 0, 0);
    expect((await panel(code)).lit).toBe(1);
    await act(code, 'slide', 1, 0);
    await act(code, 'slide', 1, 0); // a second tap on the same button
    expect(await screen(code)).toMatchObject({ slide: 1 });
    expect((await panel(code)).lit).toBe(0);
    await expect(mark(one[0], 1, 0, 1)).rejects.toThrow('too_late');
    await act(code, 'slide', 7, 1);
    expect((await screen(code)).slide).toBeLessThan(3);
    await act(code, 'next', 1);
    expect(await look(one[0])).toMatchObject({ slide: 0, shown: false, points: 0 });
    await act(code, 'end');
  });
  it('keeps a vote secret until the answer is shown', async () => {
    const vote = { ...stage('vote', 3), answers: [null, 2, 0] };
    const { code, one, other } = await two(vote, stage('talk'));
    for (const wrong of [{ ...vote, answers: [1] }, { ...vote, answers: [9, 0, 0] }, stage('vote')])
      await expect(open([stage('seats'), wrong])).rejects.toThrow('bad_plan');
    await mark(one[0], 1, 0, 1);
    await act(code, 'show', undefined, 0);
    expect((await screen(code)).tally).toEqual({ 1: 1 });
    expect((await look(one[0])).points).toBe(0); // it was only an opinion
    await act(code, 'slide', 1, 0);
    expect(await screen(code)).toMatchObject({ shown: false, tally: null, lit: 0 });
    await mark(one[0], 1, 1, 0);
    await mark(one[0], 1, 1, 2); // changed their mind
    await mark(one[1], 1, 1, 2);
    await mark(other[0], 1, 1, 1);
    await expect(mark(one[0], 1, 2, 1)).rejects.toThrow('too_late');
    await expect(mark(one[0], 1, 1, 4)).rejects.toThrow('bad_part');
    for (const p of [one[0], other[0]])
      expect(await look(p)).toMatchObject({ tally: null, points: 0 });
    expect((await screen(code)).lit).toBe(3);
    /* not even their own team sees who chose what */
    expect(Object.keys((await look(one[1])).done!)).toHaveLength(1);
    expect(Object.values((await look(one[0])).done!).sort()).toEqual([1, 2]);
    await act(code, 'show', undefined, 0); // meant for the question before
    expect((await look(one[0])).shown).toBe(false);
    await act(code, 'show', undefined, 1);
    expect((await look(other[0])).tally).toEqual({ 1: 1, 2: 2 });
    await expect(mark(other[0], 1, 1, 2)).rejects.toThrow('too_late');
    const { teams } = await panel(code);
    expect(teams[0].points).toBeGreaterThan(0);
    expect(teams[1].points).toBe(0);
    await act(code, 'end');
  });
  it('lets cards be sorted alone, and played in order together', async () => {
    const { code, one } = await two(stage('sort', 4), stage('order', 3), stage('talk'));
    await mark(one[0], 1, 0, 4);
    await mark(one[1], 1, 0, 2);
    const sorted = (await look(one[0])).points!;
    expect(sorted).toBe(75);
    await act(code, 'next', 1);
    await expect(mark(one[0], 2, 1)).rejects.toThrow('wrong');
    await mark(one[0], 2, 0);
    await mark(one[1], 2, 1);
    await mark(one[0], 2, 1); // played by both at once
    expect((await panel(code)).teams[0].done).toBe(67);
    await mark(one[0], 2, 2);
    expect((await panel(code)).teams[0].done).toBe(100);
    await act(code, 'end');
  });
  it('puts designs on stage, and lets nobody vote for their own team', async () => {
    const { code, one, other } = await two(stage('design', 3), stage('show'), stage('talk'));
    await expect(mark(one[0], 1, 1, 2)).rejects.toThrow('wrong'); // an idea comes first
    await mark(one[0], 1, 0, 1);
    await mark(one[0], 1, 1, 2);
    await mark(one[1], 1, 0, 3); // another idea starts from nothing
    expect((await look(one[0])).done).toEqual({ 0: 3 });
    await mark(one[0], 1, 1, 0);
    await mark(one[1], 1, 1, 1);
    await expect(mark(one[1], 1, 2, 3)).rejects.toThrow('bad_part');
    await mark(one[1], 1, 2, 2);
    await mark(other[0], 1, 0, 0);
    await mark(other[0], 1, 1, 0);
    await act(code, 'next', 1);
    /* the other team didn't finish, so it isn't called up */
    expect((await screen(code)).designs).toEqual([{ team: 1, picks: [3, 1, 2] }]);
    await expect(mark(one[0], 2, 0, 1)).rejects.toThrow('wrong');
    await expect(mark(one[0], 2, 0, 2)).rejects.toThrow('wrong');
    await mark(other[0], 2, 0, 1);
    await mark(other[1], 2, 0, 1);
    expect(await look(one[0])).toMatchObject({ tally: null });
    const before = (await panel(code)).teams[0].points;
    await act(code, 'slide', 1, 0);
    await act(code, 'show', undefined, 1);
    expect(await screen(code)).toMatchObject({ shown: true, tally: { 1: 2 } });
    expect((await panel(code)).teams[0].points).toBe(before + 20);
    await expect(mark(other[0], 2, 0, 1)).rejects.toThrow('too_late');
    await act(code, 'end');
  });
});
