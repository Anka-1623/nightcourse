import { describe, expect, it } from 'vitest';
import { dict, LANGS } from '../src/i18n';
import { drawLook, PATTERNS, PHASES, readLook, TONES, writeLook } from '../src/lib/avatar';
import { BADGES, earnedBadges, featsOf, pinned, togglePin, type BadgeId } from '../src/lib/badges';
import { clean, finishDaily, finishExam, finishLesson, FRESH, merge } from '../src/lib/progress';

const day = (n: number) => new Date(2026, 0, n, 12);
const ids = (p = FRESH) => earnedBadges(featsOf(p)).map((b) => b.id);

describe('badges', () => {
  it('come from lessons and exams', () => {
    let p = finishLesson(FRESH, 1, 50, day(1));
    expect(ids(p)).toEqual(['first']);
    for (let i = 2; i <= 23; i++) p = finishLesson(p, i, 30, day(1));
    p = finishExam(finishExam(p, 'e1', 79, day(1)), 'e3', 100, day(1));
    expect(ids(p)).toEqual(['first', 'noon', 'midnight', 'e3', 'flawless']);
  });

  it('come from the tracks', () => {
    let p = FRESH;
    for (let i = 101; i <= 110; i++) p = finishLesson(p, i, 30, day(1));
    expect(ids(p)).toEqual(['first', 'compact']);
    for (let i = 111; i <= 116; i++) p = finishLesson(p, i, 30, day(1));
    for (let i = 201; i <= 208; i++) p = finishLesson(p, i, 30, day(1));
    expect(ids(p)).toEqual(['first', 'compact', 'writer', 'local']);
    expect(ids(finishLesson(p, 302, 60, day(1)))).toContain('maker');
    for (let i = 117; i <= 121; i++) p = finishLesson(p, i, 30, day(1));
    expect(ids(p)).toEqual(['first', 'compact', 'writer', 'local']);
    for (let i = 501; i <= 508; i++) p = finishLesson(p, i, 30, day(1));
    expect(ids(p)).toContain('starter');
    for (let i = 401; i <= 409; i++) p = finishLesson(p, i, 30, day(1));
    expect(ids(p)).toEqual(['first', 'starter', 'compact', 'writer', 'builder', 'local']);
  });

  it('come from Daily Fives and the longest streak, even after it breaks', () => {
    let p = FRESH;
    for (let i = 1; i <= 10; i++)
      p = finishDaily(p, 10, day(i), { right: ['1:1'], wrong: i === 3 ? [] : ['1:2'] });
    p = finishDaily(p, 10, day(25), { right: [], wrong: ['1:2'] });
    expect(p).toMatchObject({ streak: 1, best: 10, dailies: 11, perfects: 1 });
    expect(ids(p)).toEqual(['week', 'regular', 'five']);
  });

  it('count what was saved before they existed, and survive joining two devices', () => {
    const old = clean({ streak: 8, daily: { day: '2026-01-01', right: 5, xp: 50 } });
    expect(old).toMatchObject({ best: 8, dailies: 1, perfects: 1 });
    expect(merge(FRESH, old)).toMatchObject({ best: 8, dailies: 1, perfects: 1 });
  });

  it('pin up to three, and only if earned', () => {
    let pins: BadgeId[] = [];
    for (const id of ['first', 'noon', 'e1', 'e2'] as const) pins = togglePin(pins, id);
    expect(pins).toEqual(['first', 'noon', 'e1']);
    expect(togglePin(pins, 'noon')).toEqual(['first', 'e1']);
    const p = finishLesson(FRESH, 1, 50, day(1));
    expect(pinned(featsOf(p), pins).map((b) => b.id)).toEqual(['first']);
  });

  it('have words in every language', () => {
    for (const lang of LANGS) {
      const t = dict(lang).profile;
      for (const b of BADGES) expect(t.badges[b.id].how).toMatch(/\.$/);
      expect(t.patterns).toHaveLength(PATTERNS.length);
      expect(t.tones).toHaveLength(TONES.length);
    }
  });
});

describe('moons', () => {
  it('read back what they save and ignore anything else', () => {
    expect(readLook(writeLook({ pattern: 5, phase: 6, tone: 2 }), null)).toEqual({
      pattern: 5,
      phase: 6,
      tone: 2,
    });
    expect(readLook('999', 'luna')).toEqual(readLook(null, 'Luna'));
    expect(PATTERNS[readLook(null, 'luna').pattern].badge).toBeUndefined();
  });

  it('look different for every pattern and phase', () => {
    const all = PATTERNS.flatMap((_, pattern) =>
      PHASES.map((_, phase) => drawLook({ pattern, phase, tone: 0 }, 40)),
    );
    expect(new Set(all).size).toBe(all.length);
    for (const art of all)
      expect(
        new Set(
          art
            .slice(0, -1)
            .split('\n')
            .map((r) => r.length),
        ),
      ).toEqual(new Set([40]));
  });
});
