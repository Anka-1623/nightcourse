import { describe, expect, it } from 'vitest';
import { ALL_LESSONS, examPool } from '../src/content';
import type { Step } from '../src/content/types';
import * as quiz from '../src/lib/session';
import type { Session } from '../src/lib/session';

const choice: Step = { kind: 'choice', prompt: 'Q', options: ['a', 'b', 'c', 'd'], explain: 'why' };
const sort: Step = {
  kind: 'sort',
  prompt: 'S',
  labels: ['x', 'y'],
  items: [
    ['one', 0],
    ['two', 1],
  ],
  explain: 'why',
};
const order: Step = { kind: 'order', prompt: 'O', lines: ['1', '2', '3'], explain: 'why' };

/** Answers the current step correctly and moves on. */
function solve(s: Session): Session {
  const step = quiz.stepOf(s)!;
  if (step.kind === 'read') return quiz.next(s);
  if (step.kind === 'sort') step.items.forEach(([, l], i) => (s = quiz.place(s, i, l)));
  else if (step.kind === 'order') step.lines.forEach((_, i) => (s = quiz.tapLine(s, i)));
  else if (step.kind === 'write') s = quiz.type(s, step.answers.at(-1)!);
  else s = quiz.pick(s, 0);
  s = quiz.check(s);
  return s.exam ? s : quiz.next(s);
}

describe('lessons', () => {
  it.each(ALL_LESSONS.map((l) => [l.id, l] as const))('lesson %i can be finished', (_, lesson) => {
    let s = quiz.startLesson(lesson.steps);
    while (!quiz.isDone(s)) {
      const before = s.index;
      s = solve(s);
      expect(s.index).toBe(before + 1);
    }
    const questions = lesson.steps.filter((x) => x.kind !== 'read').length;
    expect(s.earned).toBe(questions * quiz.FIRST_TRY_XP);
  });

  it('removes a wrong option and pays less afterwards', () => {
    let s = quiz.check(quiz.pick(quiz.startLesson([choice]), 2));
    expect(s).toMatchObject({ solved: false, wrong: [2], pick: null });
    expect(quiz.pick(s, 2)).toBe(s);
    s = quiz.check(quiz.pick(s, 0));
    expect(s).toMatchObject({ solved: true, earned: quiz.LATER_TRY_XP });
  });

  it('does not move on or check before there is an answer', () => {
    const s = quiz.startLesson([choice]);
    expect(quiz.isReady(s)).toBe(false);
    expect(quiz.check(s)).toBe(s);
    expect(quiz.next(s)).toBe(s);
  });

  it('keeps the right start of a wrong order', () => {
    let s = quiz.startLesson([order]);
    for (const line of [0, 2, 1]) s = quiz.tapLine(s, line);
    expect(quiz.check(s).order).toEqual([0]);
  });

  it('marks misplaced items', () => {
    let s = quiz.startLesson([sort]);
    s = quiz.place(quiz.place(s, 0, 1), 1, 1);
    expect(quiz.check(s)).toMatchObject({ solved: false, showBad: true });
  });

  it('gives hints that lead to the answer', () => {
    let c = quiz.startLesson([choice]);
    for (let i = 0; i < 3; i++) c = quiz.hint(c);
    expect(c.wrong.toSorted()).toEqual([1, 2, 3]);
    expect(quiz.hint(c)).toBe(c);

    let o = quiz.startLesson([order]);
    for (let i = 0; i < 3; i++) o = quiz.hint(o);
    expect(quiz.check(o).solved).toBe(true);

    let t = quiz.startLesson([sort]);
    for (let i = 0; i < 2; i++) t = quiz.hint(t);
    expect(quiz.check(t).solved).toBe(true);
  });
});

describe('typing code', () => {
  const write: Step = {
    kind: 'write',
    prompt: 'W',
    code: 'a ____ b',
    start: 'x = y;',
    answers: ['x = disclose(y);'],
    explain: 'why',
  };
  const typed = (text: string) => quiz.check(quiz.type(quiz.startLesson([write]), text));

  it('starts from the broken line and waits for a change', () => {
    const s = quiz.startLesson([write]);
    expect(s.text).toBe('x = y;');
    expect(quiz.isReady(s)).toBe(false);
    expect(typed('x=disclose( y ) ;')).toMatchObject({ solved: true, earned: quiz.FIRST_TRY_XP });
  });
  it('says how much is right', () => {
    expect(typed('x = disclos(y);')).toMatchObject({ feedback: 'badCode', upTo: 3 });
    expect(typed('y = x;')).toMatchObject({ feedback: 'badStart', upTo: 0 });
    expect(typed('x = disclose(y)')).toMatchObject({ feedback: 'unfinished' });
  });
  it('gives hints that lead to the answer', () => {
    let s = quiz.startLesson([write]);
    for (let i = 0; i < 9 && !quiz.check(s).solved; i++) s = quiz.hint(s);
    expect(quiz.check(s)).toMatchObject({ solved: true, earned: quiz.LATER_TRY_XP });
  });
  it('shows the answer after three tries and pays nothing for it', () => {
    let s = typed('no');
    expect(quiz.show(s)).toBe(s);
    s = quiz.check(quiz.check(s));
    expect(quiz.show(s)).toMatchObject({ solved: true, earned: 0, text: 'x = disclose(y);' });
  });
});

describe('exams', () => {
  const pool = examPool('en', 'e3');

  it('draws different questions for different salts', () => {
    const prompts = (salt: number) =>
      quiz.startExam(pool, 15, salt).steps.map((q) => (q.kind === 'choice' ? q.prompt : ''));
    expect(new Set(prompts(1)).size).toBe(15);
    expect(prompts(1)).not.toEqual(prompts(2));
  });

  it('scores answers and remembers the missed ones', () => {
    let s = quiz.startExam(pool, 10, 42);
    s = quiz.check(quiz.pick(s, 1));
    expect(s.index).toBe(1);
    while (!quiz.isDone(s)) s = solve(s);
    expect(quiz.scoreOf(s)).toBe(90);
    expect(s.missed).toHaveLength(1);
  });

  it('has no hints', () => {
    const s = quiz.startExam(pool, 10, 42);
    expect(quiz.hint(s)).toBe(s);
  });
});
