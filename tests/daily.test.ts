import { describe, expect, it } from 'vitest';
import { dailyPool } from '../src/content';
import { DAILY_SIZE, daySeed, pickDaily } from '../src/lib/daily';
import { leagueOf, nextLeague, weekEnds } from '../src/lib/league';
import * as p from '../src/lib/progress';
import * as quiz from '../src/lib/session';

const pool = dailyPool('en');
const day = (n: number) => new Date(2026, 11, n, 12);
const none = { right: [], wrong: [] };

describe('Daily Five', () => {
  it('has unique keys and only choice questions', () => {
    expect(new Set(pool.map((q) => q.key)).size).toBe(pool.length);
    expect(pool.every((q) => q.kind === 'choice')).toBe(true);
  });
  it('gives newcomers easy questions, the same ones all day', () => {
    const a = pickDaily(pool, p.FRESH, '2026-12-23');
    expect(a).toHaveLength(DAILY_SIZE);
    expect(a).toEqual(pickDaily(pool, p.FRESH, '2026-12-23'));
    expect(a).not.toEqual(pickDaily(pool, p.FRESH, '2026-12-24'));
    expect(a.every((q) => q.from <= 12)).toBe(true);
  });
  it('gives newcomers questions from their own path', () => {
    const s = p.choosePath(p.FRESH, 'compact', 'known', day(1));
    const got = pickDaily(pool, s, '2026-12-23');
    expect(got).toHaveLength(DAILY_SIZE);
    expect(got.every((q) => [12, 14, 19].includes(q.from) || q.from > 100)).toBe(true);
  });
  it('starts with missed questions and ignores ones that no longer exist', () => {
    const key = pool[40].key;
    const got = pickDaily(pool, { ...p.FRESH, missed: ['999:9', key] }, '2026-12-23');
    expect(got[0].key).toBe(key);
    expect(new Set(got.map((q) => q.key)).size).toBe(DAILY_SIZE);
  });
  it('sorts answers into right and wrong', () => {
    const five = pickDaily(pool, p.FRESH, '2026-12-23');
    let s = quiz.startDaily(five, daySeed('2026-12-23'));
    s = quiz.check(quiz.pick(s, 1));
    while (!quiz.isDone(s)) s = quiz.next(quiz.check(quiz.pick(s, 0)));
    const { right, wrong } = quiz.answersOf(s, quiz.keyInPool);
    expect(wrong).toEqual([five[0].key]);
    expect(right).toHaveLength(4);
    expect(s.earned).toBe(45);
  });
  it('counts once a day and keeps what was missed until it is solved', () => {
    let s = p.finishDaily(p.FRESH, 45, day(1), { right: ['1:1'], wrong: ['2:1'] });
    expect(s).toMatchObject({ xp: 45, streak: 1, missed: ['2:1'], daily: { right: 1 } });
    expect(p.finishDaily(s, 50, day(1), none)).toBe(s);
    s = p.finishDaily(s, 50, day(2), { right: ['2:1'], wrong: [] });
    expect(s).toMatchObject({ xp: 95, streak: 2, missed: [] });
  });
});

describe('streak freezes', () => {
  const week = () => {
    let s = p.FRESH;
    for (let d = 1; d <= 7; d++) s = p.finishDaily(s, 10, day(d), none);
    return s;
  };
  it('come every seventh day and cover one missed day', () => {
    const s = week();
    expect(s).toMatchObject({ streak: 7, freezes: 1 });
    expect(p.currentStreak(s, day(9))).toBe(7);
    expect(p.finishDaily(s, 10, day(9), none)).toMatchObject({ streak: 8, freezes: 0 });
  });
  it('do not cover more days than there are freezes', () => {
    const s = week();
    expect(p.currentStreak(s, day(10))).toBe(0);
    expect(p.finishDaily(s, 10, day(10), none)).toMatchObject({ streak: 1, freezes: 1 });
  });
  it('are not spent when the clock is turned back', () => {
    const s = week();
    expect(p.finishLesson(s, 1, 10, day(3)).lastDay).toBe(s.lastDay);
  });
});

describe('merging two devices', () => {
  const a = p.finishLesson(p.finishLesson(p.FRESH, 1, 50, day(1)), 2, 60, day(2));
  const b = p.finishExam(p.finishLesson(p.FRESH, 3, 40, day(4)), 'e1', 90, day(4));
  it('keeps everything from both, in either order', () => {
    for (const m of [p.merge(a, b), p.merge(b, a)]) {
      expect(m.done.toSorted()).toEqual([1, 2, 3]);
      expect(m).toMatchObject({ exams: { e1: 90 }, lastDay: '2026-12-04', streak: 1 });
      expect(m.earned).toEqual({ 1: 50, 2: 60, 3: 40 });
      expect(m.xp).toBe(150);
    }
  });
  it('keeps the path that was chosen last', () => {
    const early = p.choosePath(a, 'compact', 'new', day(3));
    const late = p.choosePath(b, 'ecosystem', 'known', day(5));
    for (const m of [p.merge(early, late), p.merge(late, early)]) expect(m.path).toEqual(late.path);
    for (const m of [p.merge(early, b), p.merge(b, early)]) expect(m.path).toEqual(early.path);
  });
  it('changes nothing when both are the same or one is new', () => {
    expect(p.merge(a, a)).toEqual(a);
    expect(p.merge(a, p.FRESH)).toEqual(a);
  });
});

describe('leagues', () => {
  it('follow total XP', () => {
    expect([0, 199, 200, 1400, 9999].map((xp) => leagueOf(xp).id)).toEqual([
      'new',
      'new',
      'crescent',
      'full',
      'full',
    ]);
    expect(nextLeague(200)?.id).toBe('half');
    expect(nextLeague(1400)).toBeNull();
  });
  it('end on Monday, 00:00 UTC', () => {
    const end = '2026-12-28T00:00:00.000Z';
    expect(weekEnds(new Date('2026-12-21T00:00:00Z')).toISOString()).toBe(end);
    expect(weekEnds(new Date('2026-12-27T23:59:59Z')).toISOString()).toBe(end);
  });
});
