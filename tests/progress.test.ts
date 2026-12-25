import { describe, expect, it } from 'vitest';
import { dustFor } from '../src/lib/dust';
import * as p from '../src/lib/progress';

const day = (n: number) => new Date(2026, 11, n, 12);

describe('saved data', () => {
  it('survives a round trip', () => {
    const saved = p.finishExam(p.finishLesson(p.FRESH, 1, 50, day(1)), 'e1', 80, day(1));
    expect(p.parse(JSON.stringify(saved))).toEqual(saved);
  });
  it('keeps a path and drops one that does not exist', () => {
    const saved = p.choosePath(p.FRESH, 'compact', 'known', day(1));
    expect(p.parse(JSON.stringify(saved))).toEqual(saved);
    for (const path of ['{"goal":"x","level":"new","at":1}', '{"goal":"all"}', '"all"', '[]'])
      expect(p.parse(`{"path":${path}}`).path).toBeNull();
  });
  it('keeps lab tasks, adds no XP for them and drops unknown ones', () => {
    const saved = p.finishTasks(p.FRESH, ['show:0', 'show:1'], day(1));
    expect(saved).toMatchObject({ labs: ['show:0', 'show:1'], xp: 0, streak: 1 });
    expect(p.finishTasks(saved, ['show:0'], day(1))).toEqual(saved);
    expect(p.parse(JSON.stringify(saved))).toEqual(saved);
    expect(p.parse('{"labs":["show:0","show:99","nope:0",3]}').labs).toEqual(['show:0']);
  });
  it.each([null, '', 'nope', 'null', '[]', '{"done":"x","dust":"y"}'])(
    'falls back on %s',
    (raw) => {
      expect(p.parse(raw)).toEqual(p.FRESH);
    },
  );
  it('drops impossible values', () => {
    const got = p.parse('{"done":[1,1,99,"2"],"dust":50,"xp":-5,"exams":{"e1":900,"zz":1}}');
    expect(got).toMatchObject({ done: [1], dust: p.MAX_DUST, xp: 0, exams: { e1: 100 } });
  });
});

describe('questions outside lessons', () => {
  const asked = { day: '2026-12-25', key: '3:1', pick: 2 };
  it('takes one answer a day to the question of the day', () => {
    const s = p.finishQuestion(p.FRESH, asked, day(25));
    expect(s).toMatchObject({ asked, missed: ['3:1'], streak: 1, xp: 0 });
    expect(p.finishQuestion(s, { ...asked, pick: 0 }, day(25))).toBe(s);
    const later = p.finishQuestion(s, { ...asked, day: '2026-12-26', pick: 0 }, day(26));
    expect(later).toMatchObject({ missed: [], streak: 2 });
    expect(p.parse(JSON.stringify(s))).toEqual(s);
    expect(p.merge(s, later).asked?.day).toBe('2026-12-26');
  });
  it('drops a saved answer that makes no sense', () => {
    for (const bad of [{ ...asked, pick: 7 }, { ...asked, key: '<b>' }, { ...asked, day: 'x' }, 5])
      expect(p.parse(JSON.stringify({ asked: bad })).asked).toBeNull();
  });
  it('lets practice clear missed questions without paying XP', () => {
    const s = { ...p.FRESH, missed: ['1:2', '103:6'] };
    const after = p.finishPractice(s, day(2), { right: ['103:6'], wrong: ['1:2'] });
    expect(after).toMatchObject({ missed: ['1:2'], xp: 0, streak: 1 });
  });
});

describe('streak', () => {
  it('grows daily, ignores the same day and resets after a gap', () => {
    let s = p.finishLesson(p.FRESH, 1, 10, day(1));
    s = p.finishLesson(s, 2, 10, day(1));
    expect(s.streak).toBe(1);
    s = p.finishLesson(s, 3, 10, day(2));
    expect(p.currentStreak(s, day(3))).toBe(2);
    expect(p.currentStreak(s, day(4))).toBe(0);
    expect(p.finishLesson(s, 4, 10, day(4)).streak).toBe(1);
  });
  it('crosses month boundaries', () => {
    const s = p.finishLesson(p.FRESH, 1, 10, new Date(2026, 11, 31, 23));
    expect(p.currentStreak(s, new Date(2027, 0, 1, 1))).toBe(1);
  });
});

describe('DUST', () => {
  it('refills one per minute up to the cap', () => {
    let s = p.spendDust(p.spendDust(p.FRESH, 1000), 1000);
    expect(s.dust).toBe(3);
    expect(p.refill(s, 60_999).dust).toBe(3);
    s = p.refill(s, 61_000);
    expect(s.dust).toBe(4);
    expect(p.refill(s, 10_000_000).dust).toBe(p.MAX_DUST);
  });
  it('cannot go below zero', () => {
    let s = p.FRESH;
    for (let i = 0; i < 7; i++) s = p.spendDust(s, 1000);
    expect(s.dust).toBe(0);
  });
  it('fills in about a week, whatever you hold', () => {
    expect(dustFor(100).daysToFull).toBeCloseTo(7, 1);
    expect(dustFor(2000).daysToFull).toBeCloseTo(dustFor(100).daysToFull);
  });
});

describe('what comes next', () => {
  it('goes forward, wraps to skipped lessons, then ends', () => {
    const done = (list: number[]) => ({ ...p.FRESH, done: list });
    expect(p.nextLesson(p.FRESH)).toBe(1);
    expect(p.nextLesson(done([5]), 5)).toBe(6);
    expect(p.nextLesson(done([23]), 23)).toBe(1);
    expect(p.nextLesson(done(Array.from({ length: 23 }, (_, i) => i + 1)))).toBeNull();
  });
  it('follows the path', () => {
    let s = p.choosePath(p.FRESH, 'compact', 'known', day(1));
    expect([p.nextLesson(s), p.nextLesson(s, 14), p.nextLesson(s, 19)]).toEqual([12, 19, 101]);
    for (const n of [12, 14, 19]) s = p.finishLesson(s, n, 10, day(1));
    expect(p.nextLesson(s, 19)).toBe(101);
    expect([p.pathDone(s), p.pathOf(s).length]).toEqual([3, 25]);
    s = p.choosePath(s, 'ecosystem', 'known', day(2));
    expect(p.nextLesson(s)).toBe(20);
    expect(s.done).toEqual([12, 14, 19]);
  });
  it('starts beginners from zero, but sends nobody back', () => {
    const before = p.choosePath(p.FRESH, 'midnight', 'new', day(1));
    const after = p.choosePath(p.FRESH, 'midnight', 'new', new Date('2027-01-01'));
    expect([before, after].map((s) => p.nextLesson(s))).toEqual([501, 501]);
    const begun = [before, after].map((s) => p.finishLesson(s, 1, 10, day(1)));
    expect(begun.map((s) => p.nextLesson(s))).toEqual([2, 501]);
  });
  it('pays a lesson once and keeps the best exam score', () => {
    const s = p.finishLesson(p.FRESH, 1, 50, day(1));
    expect(p.finishLesson(s, 1, 50, day(1)).xp).toBe(50);
    expect(p.finishExam(p.finishExam(s, 'e1', 90, day(1)), 'e1', 40, day(1)).exams.e1).toBe(90);
  });
});
