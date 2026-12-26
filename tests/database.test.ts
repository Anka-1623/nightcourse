import { readdirSync, readFileSync } from 'node:fs';
import { PGlite } from '@electric-sql/pglite';
import { beforeAll, describe, expect, it } from 'vitest';
import { ALL_LESSONS } from '../src/content';
import { BADGES } from '../src/lib/badges';
import { FIRST_TRY_XP } from '../src/lib/session';

/* Runs the real migrations in a Postgres that lives in memory, with a stand-in for Supabase Auth. */
const db = new PGlite();
const id = (n: number) => `00000000-0000-0000-0000-00000000000${n}`;
const today = new Date().toISOString().slice(0, 10);

/** Runs a query the way a browser would: as `anon`, or signed in as user n. */
async function as<T = Record<string, unknown>>(
  n: number | null,
  sql: string,
  args: unknown[] = [],
) {
  return db.transaction(async (tx) => {
    await tx.query(`select set_config('test.uid', $1, true)`, [n ? id(n) : '']);
    await tx.exec(`set local role ${n ? 'authenticated' : 'anon'}`);
    return (await tx.query<T>(sql, args)).rows;
  });
}
type Synced = { name: string | null; progress: Record<string, unknown>; xp: number };
const sync = async (n: number, p: unknown) =>
  (
    await as<{ r: Synced }>(n, 'select public.sync_progress($1::jsonb) as r', [
      p === null ? null : JSON.stringify(p),
    ])
  )[0].r;
const board = (n: number | null) => as(n, 'select * from public.leaderboard()');

beforeAll(async () => {
  await db.exec(`
    create role anon; create role authenticated; create role service_role;
    grant usage on schema public to anon, authenticated;
    alter default privileges in schema public grant all on tables to anon, authenticated;
    alter default privileges in schema public grant execute on functions to anon, authenticated;
    create schema auth;
    create table auth.users (id uuid primary key);
    create function auth.uid() returns uuid language sql stable as
      $$ select nullif(current_setting('test.uid', true), '')::uuid $$;
    grant usage on schema auth to anon, authenticated;
    insert into auth.users select ('00000000-0000-0000-0000-00000000000' || n)::uuid
      from generate_series(1, 5) n;
  `);
  for (const f of readdirSync('supabase/migrations').sort())
    await db.exec(readFileSync(`supabase/migrations/${f}`, 'utf8'));
}, 60_000);

describe('database', () => {
  it('knows the most XP each lesson can pay', async () => {
    const { rows } = await db.query('select id, max_xp from public.lesson_xp order by id');
    const wanted = ALL_LESSONS.map((l) => ({
      id: l.id,
      max_xp: l.steps.filter((s) => s.kind !== 'read').length * FIRST_TRY_XP,
    }));
    expect(rows).toEqual(wanted.sort((a, b) => a.id - b.id));
  });

  it.each([
    'learners',
    'xp_events',
    'lesson_xp',
    'counts',
    'question_votes',
    'question_reports',
    'reminders',
    'reminder_setup',
  ])('keeps browsers out of %s', async (table) => {
    for (const who of [null, 1]) {
      await expect(as(who, `select * from public.${table}`)).rejects.toThrow('permission denied');
      await expect(as(who, `delete from public.${table}`)).rejects.toThrow('permission denied');
    }
  });

  it('lets visitors read the league and nothing else', async () => {
    expect(await board(null)).toEqual([]);
    for (const f of ['sync_progress()', "set_name('abc')", 'delete_account()'])
      await expect(as(null, `select public.${f}`)).rejects.toThrow('permission denied');
  });

  it('credits a lesson once and never above its maximum', async () => {
    const p = { done: [1, 2, 3, 999], earned: { 1: 5000, 2: -4 } };
    expect((await sync(1, p)).xp).toBe(50 + 0 + 25);
    expect((await sync(1, { ...p, earned: { 1: 50, 2: 60, 3: 50 } })).xp).toBe(75);
    expect((await sync(1, null)).progress).toMatchObject({ done: [1, 2, 3, 999] });
  });

  it('credits the Daily Five only around today', async () => {
    const daily = (day: string, xp: unknown = 50) => sync(2, { daily: { day, xp } });
    expect((await daily('2020-01-01')).xp).toBe(0);
    expect((await daily('2099-01-01')).xp).toBe(0);
    expect((await daily(today, 'lots')).xp).toBe(0);
    expect((await daily(today, 900)).xp).toBe(50);
    expect((await daily(today, 50)).xp).toBe(50);
  });

  it('refuses progress that is not an object or is too large', async () => {
    await expect(sync(1, [1])).rejects.toThrow('bad_progress');
    await expect(sync(1, { a: 'x'.repeat(20_001) })).rejects.toThrow('bad_progress');
  });

  it('checks names', async () => {
    const name = (n: number, v: string | null) => as(n, 'select public.set_name($1)', [v]);
    for (const bad of ['ab', 'has space', '<b>hi</b>', 'x'.repeat(21), null])
      await expect(name(1, bad)).rejects.toThrow('bad_name');
    await expect(name(1, 'Midnight_Team')).rejects.toThrow('reserved_name');
    await name(1, 'Luna');
    await expect(name(2, 'luna')).rejects.toThrow('name_taken');
    await name(1, 'Luna_2');
    await name(2, 'luna');
  });

  it('ranks this week, lists only named people and marks the caller', async () => {
    await sync(3, { done: [2], earned: { 2: 60 } });
    expect(await board(2)).toEqual([
      { place: 1, name: 'Luna_2', week_xp: 75, total_xp: 75, me: false, look: null, open: false },
      { place: 2, name: 'luna', week_xp: 50, total_xp: 50, me: true, look: null, open: false },
    ]);
    await db.exec(`update public.xp_events set earned_at = now() - interval '8 days'
      where user_id = '${id(1)}' and source = 'lesson:1'`);
    expect((await board(null))[1]).toMatchObject({ name: 'Luna_2', week_xp: 25, total_xp: 75 });
  });

  it('shows a profile only while it is open', async () => {
    const save = (look: string | null, pins: string[], open: boolean) =>
      as(1, 'select public.set_profile($1, $2, $3)', [look, pins, open]);
    const see = async (who: string) =>
      (await as<{ r: unknown }>(null, 'select public.get_profile($1) as r', [who]))[0].r;

    await save('342', ['first', 'noon'], false);
    expect(await sync(1, null)).toMatchObject({
      look: '342',
      pins: ['first', 'noon'],
      open: false,
    });
    expect(await see('Luna_2')).toBeNull();

    await sync(1, { best: 1e9, perfects: '<b>', exams: { e1: 85.7, e2: 'x' }, email: 'secret' });
    await save('342', ['first'], true);
    expect(await see('luna_2')).toEqual({
      name: 'Luna_2',
      look: '342',
      pins: ['first'],
      since: today.slice(0, 7),
      xp: 75,
      lessons: 3,
      basics: 0,
      compact: 0,
      app: 0,
      ecosystem: 0,
      projects: 0,
      dailies: 0,
      perfects: 0,
      best: 9999,
      exams: { e1: 85, e2: 0, e3: 0 },
    });
    expect((await board(null)).find((r) => r.name === 'Luna_2')).toMatchObject({ open: true });
  });

  it('counts each track on its own', async () => {
    await sync(4, {
      done: [1, 101, 116, 201, 202, 208, 303, 401, 409, 501],
      earned: { 1: 10, 101: 10, 116: 50, 201: 40 },
    });
    await as(4, 'select public.set_name($1)', ['Tracks']);
    await as(4, 'select public.set_profile(null, $1, true)', [['writer', 'starter']]);
    const [{ r }] = await as<{ r: unknown }>(null, `select public.get_profile('tracks') as r`);
    expect(r).toMatchObject({
      lessons: 1,
      basics: 1,
      compact: 2,
      app: 2,
      ecosystem: 3,
      projects: 1,
      pins: ['writer', 'starter'],
    });
    await as(4, 'select public.delete_account()');
    await db.exec(`insert into auth.users values ('${id(4)}')`);
  });

  it('knows every badge', async () => {
    const { rows } = await db.query<{ d: string }>(
      `select pg_get_constraintdef(oid) as d from pg_constraint where conname = 'learners_pins_check'`,
    );
    for (const b of BADGES) expect(rows[0].d).toContain(`'${b.id}'`);
  });

  it('rejects looks and badges that do not exist', async () => {
    const save = (n: number | null, look: string, pins: string[]) =>
      as(n, 'select public.set_profile($1, $2, true)', [look, pins]);
    await expect(save(1, '900', [])).rejects.toThrow();
    await expect(save(1, '000', ['admin'])).rejects.toThrow();
    await expect(save(1, '000', ['first', 'noon', 'e1', 'e2'])).rejects.toThrow();
    await expect(save(null, '000', [])).rejects.toThrow(/permission denied/);
    await expect(as(1, `select public.save_progress(null)`)).rejects.toThrow(/permission denied/);
  });

  it('takes votes for the question of the day', async () => {
    const vote = async (day: string, question: string, pick: number | null) =>
      (
        await as<{ r: number[] }>(null, 'select public.answer_question($1, $2, $3) as r', [
          day,
          question,
          pick,
        ])
      )[0].r;
    expect(await vote(today, '3:1', null)).toEqual([0, 0, 0, 0]);
    expect(await vote(today, '3:1', 0)).toEqual([1, 0, 0, 0]);
    await vote(today, '3:1', 0);
    expect(await vote(today, '3:1', 2)).toEqual([2, 0, 1, 0]);
    expect(await vote(today, '3:1', null)).toEqual([2, 0, 1, 0]);
    await expect(vote('2020-01-01', '3:1', 0)).rejects.toThrow('bad_vote');
    await expect(vote(today, '3:1', 4)).rejects.toThrow('bad_vote');
    for (const q of ['99:1', '3:99', '3:1; drop', ''])
      await expect(vote(today, q, 0)).rejects.toThrow('bad_question');
  });

  it('counts only what it knows, and publishes totals', async () => {
    const count = (what: string | null) => as(null, 'select public.count_event($1)', [what]);
    for (const what of ['visit', 'visit', 'from:discord', 'start:303', 'start:303', 'done:303'])
      await count(what);
    for (const bad of ['from:evil', 'start:999', 'start:', 'someone@example.com', '', null])
      await expect(count(bad)).rejects.toThrow('bad_event');

    const report = (q: string, lang: string, reason: string) =>
      as(null, 'select public.report_question($1, $2, $3)', [q, lang, reason]);
    await report('3:1', 'tr', 'typo');
    await report('3:1', 'tr', 'typo');
    await expect(report('3:1', 'tr', 'free text')).rejects.toThrow();
    await expect(report('nope', 'tr', 'typo')).rejects.toThrow('bad_question');

    const [{ r }] = await as<{ r: Record<string, unknown> }>(
      null,
      'select public.public_numbers() as r',
    );
    expect(r).toEqual({
      learners: 3,
      visits: 2,
      answers: 3,
      days: [{ day: today, n: 2 }],
      from: { discord: 1 },
      lessons: [{ id: 303, started: 2, done: 1 }],
      reports: [{ question: '3:1', lang: 'tr', reason: 'typo', n: 2 }],
    });
  });

  it('reminds people in their evening, once, until they are gone for a week', async () => {
    const at = (iso: string) =>
      db
        .query<{ e: string }>('select public.take_reminders($1) as e', [iso])
        .then((r) => r.rows.map((x) => x.e));
    const set = (endpoint: string, offset: number, day: string) =>
      as(null, 'select public.set_reminder($1, $2, $3)', [endpoint, offset, day]);
    const day = (n: number) => new Date(Date.now() + n * 86_400_000).toISOString().slice(0, 10);
    const istanbul = 'https://fcm.googleapis.com/fcm/send/istanbul';
    const mumbai = 'https://updates.push.services.mozilla.com/wpush/v2/mumbai';

    for (const bad of [
      'http://fcm.googleapis.com/x',
      'https://example.com/x',
      'https://fcm.googleapis.com.example.com/x',
      'https://fcm.googleapis.com@example.com/x',
      'https://evilpush.apple.com/x',
      'https://localhost/x',
    ])
      await expect(set(bad, 0, today)).rejects.toThrow('reminders_endpoint_check');
    await expect(set(istanbul, 9999, today)).rejects.toThrow();
    for (const good of ['https://jmt17.google.com/fcm/send/x', 'https://web.push.apple.com/x']) {
      await set(good, 0, today);
      await as(null, 'select public.stop_reminder($1)', [good]);
    }

    /* fixed dates from here on: the real clock only decides what a browser may send */
    await set(istanbul, 180, '2000-01-01');
    await set(mumbai, 330, '2099-01-01');
    const { rows } = await db.query<{ last: string }>(
      `select last_day::text as last from public.reminders order by utc_offset`,
    );
    expect([day(-1), today]).toContain(rows[0].last);
    expect([today, day(1)]).toContain(rows[1].last);
    await db.exec(`update public.reminders set last_day = '2027-01-01'`);

    expect(await at('2027-01-01T16:00:00Z')).toEqual([]); // both studied today
    expect(await at('2027-01-02T12:00:00Z')).toEqual([]); // 15:00 and 17:30
    expect(await at('2027-01-02T14:00:00Z')).toEqual([mumbai]); // 19:30 there
    expect(await at('2027-01-02T15:00:00Z')).toEqual([]);
    expect(await at('2027-01-02T16:00:00Z')).toEqual([istanbul]);
    expect(await at('2027-01-02T17:00:00Z')).toEqual([]);
    expect(await at('2027-01-08T16:00:00Z')).toEqual([istanbul]);
    expect(await at('2027-01-09T16:00:00Z')).toEqual([]);

    await as(null, 'select public.stop_reminder($1)', [istanbul]);
    const left = () => db.query('select endpoint from public.reminders').then((r) => r.rows);
    expect(await left()).toEqual([{ endpoint: mumbai }]);
    await at('2027-05-01T00:00:00Z');
    expect(await left()).toEqual([]);

    for (const f of ['take_reminders()', 'is_due(null, now())'])
      await expect(as(1, `select public.${f}`)).rejects.toThrow('permission denied');
    expect(await as(null, 'select public.reminder_key() as key')).toEqual([{ key: null }]);
  });

  it('deletes only the caller, with everything they had', async () => {
    await as(1, 'select public.delete_account()');
    const { rows } = await db.query(`select
      (select count(*)::int from auth.users) as users,
      (select count(*)::int from public.learners) as learners,
      (select count(*)::int from public.xp_events where user_id = '${id(1)}') as events`);
    expect(rows).toEqual([{ users: 4, learners: 2, events: 0 }]);
  });
});
