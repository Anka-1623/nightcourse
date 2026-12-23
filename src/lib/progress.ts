import { EXAM_IDS, type ExamId } from '../content/types';
import { LESSON_COUNT } from '../content/course';

/** Everything the site remembers. It never leaves the browser. */
export type Progress = {
  done: number[];
  exams: Partial<Record<ExamId, number>>;
  xp: number;
  streak: number;
  /** Local date of the last finished lesson or exam, YYYY-MM-DD. */
  lastDay: string;
  dust: number;
  /** When the current refill minute started, in ms. */
  dustAt: number;
  /** Position of the NIGHT slider in lesson 22. */
  night: number;
};

export const MAX_DUST = 5;
const REFILL_MS = 60_000;
const REPLAY_XP = 10;

export const FRESH: Progress = {
  done: [],
  exams: {},
  xp: 0,
  streak: 0,
  lastDay: '',
  dust: MAX_DUST,
  dustAt: 0,
  night: 100,
};

export function dayKey(now: Date, offset = 0): string {
  const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + offset);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

const num = (v: unknown, fallback: number, max = Number.MAX_SAFE_INTEGER) =>
  typeof v === 'number' && Number.isFinite(v) ? Math.min(max, Math.max(0, v)) : fallback;

/** Reads saved data without trusting it: anything malformed falls back to its default. */
export function parse(raw: string | null): Progress {
  let d: Record<string, unknown>;
  try {
    d = JSON.parse(raw ?? '');
  } catch {
    return FRESH;
  }
  if (!d || typeof d !== 'object') return FRESH;
  const done = Array.isArray(d.done) ? d.done : [];
  const exams: Progress['exams'] = {};
  const savedExams = (d.exams ?? {}) as Record<string, unknown>;
  for (const id of EXAM_IDS)
    if (typeof savedExams[id] === 'number') exams[id] = num(savedExams[id], 0, 100);
  return {
    done: [...new Set(done)].filter(
      (n): n is number => Number.isInteger(n) && n >= 1 && n <= LESSON_COUNT,
    ),
    exams,
    xp: num(d.xp, 0),
    streak: num(d.streak, 0),
    lastDay: typeof d.lastDay === 'string' ? d.lastDay : '',
    dust: Math.floor(num(d.dust, MAX_DUST, MAX_DUST)),
    dustAt: num(d.dustAt, 0),
    night: Math.max(100, num(d.night, 100, 2000)),
  };
}

export function currentStreak(p: Progress, now: Date): number {
  return p.lastDay === dayKey(now) || p.lastDay === dayKey(now, -1) ? p.streak : 0;
}

function touchDay(p: Progress, now: Date): Progress {
  const today = dayKey(now);
  if (p.lastDay === today) return p;
  return { ...p, streak: currentStreak(p, now) + 1, lastDay: today };
}

export function finishLesson(p: Progress, id: number, earned: number, now: Date): Progress {
  const replay = p.done.includes(id);
  return touchDay(
    {
      ...p,
      done: replay ? p.done : [...p.done, id],
      xp: p.xp + (replay ? Math.min(earned, REPLAY_XP) : earned),
    },
    now,
  );
}

export function finishExam(p: Progress, id: ExamId, score: number, now: Date): Progress {
  return touchDay({ ...p, exams: { ...p.exams, [id]: Math.max(p.exams[id] ?? 0, score) } }, now);
}

/** One DUST comes back every minute, up to the cap. */
export function refill(p: Progress, now: number): Progress {
  if (p.dust >= MAX_DUST) return p;
  const gained = Math.floor((now - p.dustAt) / REFILL_MS);
  if (gained <= 0) return p;
  return {
    ...p,
    dust: Math.min(MAX_DUST, p.dust + gained),
    dustAt: p.dustAt + gained * REFILL_MS,
  };
}

export function spendDust(p: Progress, now: number): Progress {
  const cur = refill(p, now);
  if (cur.dust < 1) return cur;
  return { ...cur, dust: cur.dust - 1, dustAt: cur.dust === MAX_DUST ? now : cur.dustAt };
}

/** The first unfinished lesson, or null when all are done. */
export function nextLesson(p: Progress, after = 0): number | null {
  const open = Array.from({ length: LESSON_COUNT }, (_, i) => i + 1).filter(
    (n) => !p.done.includes(n),
  );
  return open.find((n) => n > after) ?? open[0] ?? null;
}
