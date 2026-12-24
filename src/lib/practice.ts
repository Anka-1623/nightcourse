import type { PracticeQuestion } from '../content/types';
import type { Progress } from './progress';
import { shuffle } from './session';

export const MODES = ['missed', 'code', 'mixed'] as const;
export type Mode = (typeof MODES)[number];
const SIZE: Record<Mode, number> = { missed: 10, code: 5, mixed: 10 };

/** Everything a mode can draw from right now. */
export function practiceFor(mode: Mode, pool: PracticeQuestion[], p: Progress): PracticeQuestion[] {
  if (mode === 'missed') return p.missed.flatMap((key) => pool.find((q) => q.key === key) ?? []);
  const learned = pool.filter((q) => p.done.includes(q.from));
  return mode === 'code' ? learned.filter((q) => q.kind === 'write') : learned;
}

/** One round: missed questions oldest first, the others at random. */
export function pickPractice(mode: Mode, pool: PracticeQuestion[], p: Progress, seed: number) {
  const all = practiceFor(mode, pool, p);
  return (mode === 'missed' ? all : shuffle(all, seed)).slice(0, SIZE[mode]);
}
