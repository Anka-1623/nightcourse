import { DAY_QUESTIONS, FIRST_DAY } from '../content/question-of-the-day';

const DAY_MS = 86_400_000;
/** The whole world has the same day here: it changes at 00:00 UTC. */
export const utcDay = (now: Date) => now.toISOString().slice(0, 10);
export const nextUtcDay = (now: Date) => new Date(Date.parse(utcDay(now)) + DAY_MS);

/** Today's question for everyone. After the last one it starts over. */
export function questionOf(day: string): { number: number; key: string } {
  const n = Math.max(0, Math.round((Date.parse(day) - Date.parse(FIRST_DAY)) / DAY_MS));
  return { number: n + 1, key: DAY_QUESTIONS[n % DAY_QUESTIONS.length] };
}

/** Whole percentages of the votes, in the order of the options. */
export function shares(votes: number[]): number[] {
  const all = votes.reduce((a, b) => a + b, 0);
  return votes.map((n) => (all ? Math.round((n / all) * 100) : 0));
}
