import type { ExamQuestion } from '../content/types';
import { pathOf, type Progress } from './progress';
import { shuffle } from './session';

export const DAILY_SIZE = 5;
const NEWCOMER_POOL = 12;

export const daySeed = (day: string) => Number(day.replaceAll('-', ''));

/**
 * Today's questions: first the ones you got wrong, then ones from lessons you finished,
 * then the first ones on your path. The same day always gives the same set.
 */
export function pickDaily(pool: ExamQuestion[], p: Progress, day: string): ExamQuestion[] {
  const seed = daySeed(day);
  const missed = p.missed.flatMap((key) => pool.find((q) => q.key === key) ?? []);
  const rest = pool.filter((q) => !p.missed.includes(q.key));
  const learned = rest.filter((q) => p.done.includes(q.from));
  const path = pathOf(p);
  const ahead = rest.filter((q) => !p.done.includes(q.from) && path.includes(q.from));
  const unseen = ahead
    .sort((a, b) => path.indexOf(a.from) - path.indexOf(b.from))
    .slice(0, NEWCOMER_POOL);
  return [...missed, ...shuffle(learned, seed), ...shuffle(unseen, seed)].slice(0, DAILY_SIZE);
}
