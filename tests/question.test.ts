import { describe, expect, it } from 'vitest';
import { dailyPool, practicePool } from '../src/content';
import { DAY_QUESTIONS, FIRST_DAY } from '../src/content/question-of-the-day';
import { practiceFor, pickPractice } from '../src/lib/practice';
import { FRESH } from '../src/lib/progress';
import { nextUtcDay, questionOf, shares, utcDay } from '../src/lib/question';

describe('question of the day', () => {
  it('lists real questions, each once', () => {
    const keys = dailyPool('en').map((q) => q.key);
    expect(DAY_QUESTIONS.filter((k) => !keys.includes(k))).toEqual([]);
    expect(new Set(DAY_QUESTIONS).size).toBe(DAY_QUESTIONS.length);
  });
  it('meets newcomers on 1 January with something easy', () => {
    expect(questionOf('2027-01-01').key).toBe('501:1');
  });
  it('changes every day at midnight UTC and starts over at the end', () => {
    expect(questionOf(FIRST_DAY)).toEqual({ number: 1, key: DAY_QUESTIONS[0] });
    expect(questionOf('2026-12-24').number).toBe(1);
    expect(questionOf('2027-01-01')).toEqual({ number: 8, key: DAY_QUESTIONS[7] });
    const last = new Date(Date.parse(FIRST_DAY) + DAY_QUESTIONS.length * 86_400_000);
    expect(questionOf(utcDay(last)).key).toBe(DAY_QUESTIONS[0]);
    expect(nextUtcDay(new Date('2026-12-31T23:59:00Z')).toISOString()).toBe(
      '2027-01-01T00:00:00.000Z',
    );
  });
  it('turns votes into percentages', () => {
    expect(shares([3, 1, 0, 0])).toEqual([75, 25, 0, 0]);
    expect(shares([0, 0, 0, 0])).toEqual([0, 0, 0, 0]);
  });
});

describe('practice', () => {
  const pool = practicePool('en');
  const keyOf = (kind: string) => pool.find((q) => q.kind === kind)!.key;
  const missed = [keyOf('write'), keyOf('sort')];
  const p = { ...FRESH, done: [1, 101], missed: [...missed, '999:1'] };
  it('offers missed questions of every kind, and only finished lessons otherwise', () => {
    expect(practiceFor('missed', pool, p).map((q) => q.key)).toEqual(missed);
    expect(practiceFor('code', pool, p).map((q) => q.from)).toEqual([101]);
    expect(new Set(practiceFor('mixed', pool, p).map((q) => q.from))).toEqual(new Set([1, 101]));
    expect(practiceFor('mixed', pool, FRESH)).toEqual([]);
  });
  it('keeps a round short', () => {
    const all = { ...FRESH, done: pool.map((q) => q.from) };
    expect(pickPractice('code', pool, all, 3)).toHaveLength(5);
    expect(pickPractice('mixed', pool, all, 3)).toHaveLength(10);
  });
});
