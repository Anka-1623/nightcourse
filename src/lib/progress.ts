import { ALL_IDS, CORE_IDS, trackIds, trackOf, type TrackId } from '../content/course';
import { GOALS, LEVELS, pathLessons, type GoalId, type LevelId } from '../content/paths';
import { isTaskKey } from '../content/labs';
import { EXAM_IDS, type ExamId } from '../content/types';

/** What someone wants to learn, what they already know, and when they said so, in ms. */
export type Path = { goal: GoalId; level: LevelId; at: number };

export type Asked = { day: string; key: string; pick: number };

/** Everything the site remembers about a learner. */
export type Progress = {
  done: number[];
  exams: Partial<Record<ExamId, number>>;
  xp: number;
  /** XP earned per lesson, so an account can be credited for it later. */
  earned: Record<string, number>;
  streak: number;
  /** The longest streak so far. */
  best: number;
  /** Daily Fives played, and those with every answer right. */
  dailies: number;
  perfects: number;
  /** Each one covers a missed day. */
  freezes: number;
  /** Local date of the last finished lesson, exam or Daily Five, YYYY-MM-DD. */
  lastDay: string;
  /** The most recent active days. */
  days: string[];
  daily: { day: string; right: number; xp: number } | null;
  /** Questions to bring back in the Daily Five and in practice, oldest first. */
  missed: string[];
  dust: number;
  /** When the current refill minute started, in ms. */
  dustAt: number;
  /** Position of the NIGHT slider in lesson 22. */
  night: number;
  /** Null until they choose one. */
  path: Path | null;
  /** The last question of the day they answered. The day is in UTC. */
  asked: Asked | null;
  /** Finished tasks in the lab, as `lab:task`. */
  labs: string[];
};

export const MAX_DUST = 5;
export const MAX_FREEZES = 2;
const FREEZE_EVERY = 7;
const REFILL_MS = 60_000;
const DAY_MS = 86_400_000;
export const KEEP_DAYS = 84;
const KEEP_MISSED = 60;

export const FRESH: Progress = {
  done: [],
  exams: {},
  xp: 0,
  earned: {},
  streak: 0,
  best: 0,
  dailies: 0,
  perfects: 0,
  freezes: 0,
  lastDay: '',
  days: [],
  daily: null,
  missed: [],
  dust: MAX_DUST,
  dustAt: 0,
  night: 100,
  path: null,
  asked: null,
  labs: [],
};

/* ---------- days and streak ---------- */

export function dayKey(now: Date, offset = 0): string {
  const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + offset);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

const isDay = (v: unknown): v is string => typeof v === 'string' && /^\d{4}-\d\d-\d\d$/.test(v);
const daysBetween = (a: string, b: string) => Math.round((Date.parse(b) - Date.parse(a)) / DAY_MS);

/** Whole days skipped since the last active one. */
const missedDays = (p: Progress, now: Date) =>
  p.lastDay ? Math.max(0, daysBetween(p.lastDay, dayKey(now)) - 1) : Infinity;

export const currentStreak = (p: Progress, now: Date) =>
  missedDays(p, now) <= p.freezes ? p.streak : 0;

export const playedToday = (p: Progress, now: Date) => p.daily?.day === dayKey(now);

function touchDay(p: Progress, now: Date): Progress {
  const today = dayKey(now);
  if (p.lastDay >= today) return p; // same day, or the clock was turned back
  const streak = currentStreak(p, now) + 1;
  const left = streak > 1 ? p.freezes - missedDays(p, now) : p.freezes;
  return {
    ...p,
    streak,
    best: Math.max(p.best, streak),
    freezes: Math.min(MAX_FREEZES, left + (streak % FREEZE_EVERY === 0 ? 1 : 0)),
    lastDay: today,
    days: [...p.days, today].slice(-KEEP_DAYS),
  };
}

/* ---------- finishing things ---------- */

/** Question keys, split by whether they were solved cleanly. */
export type Answers = { right: string[]; wrong: string[] };

function remember(p: Progress, { right, wrong }: Answers): Progress {
  const kept = p.missed.filter((k) => !right.includes(k) && !wrong.includes(k));
  return { ...p, missed: [...kept, ...wrong].slice(-KEEP_MISSED) };
}

const NONE: Answers = { right: [], wrong: [] };

/** A lesson pays XP once. Replays are for practice. */
export function finishLesson(
  p: Progress,
  id: number,
  xp: number,
  now: Date,
  answers = NONE,
): Progress {
  const next = touchDay(remember(p, answers), now);
  if (p.done.includes(id)) return next;
  return {
    ...next,
    done: [...p.done, id],
    xp: p.xp + xp,
    earned: { ...p.earned, [id]: xp },
  };
}

export function finishExam(
  p: Progress,
  id: ExamId,
  score: number,
  now: Date,
  answers = NONE,
): Progress {
  const exams = { ...p.exams, [id]: Math.max(p.exams[id] ?? 0, score) };
  return touchDay({ ...remember(p, answers), exams }, now);
}

/** The Daily Five counts once a day. */
export function finishDaily(p: Progress, xp: number, now: Date, answers: Answers): Progress {
  if (playedToday(p, now)) return p;
  return touchDay(
    {
      ...remember(p, answers),
      xp: p.xp + xp,
      dailies: p.dailies + 1,
      perfects: p.perfects + (answers.wrong.length ? 0 : 1),
      daily: { day: dayKey(now), right: answers.right.length, xp },
    },
    now,
  );
}

/** The question of the day can be answered once. It pays no XP, but the day counts. */
export function finishQuestion(p: Progress, asked: Asked, now: Date): Progress {
  if (p.asked?.day === asked.day) return p;
  const answers =
    asked.pick === 0 ? { right: [asked.key], wrong: [] } : { right: [], wrong: [asked.key] };
  return touchDay({ ...remember(p, answers), asked }, now);
}

/** Practice pays no XP either. What went well leaves the list of missed questions. */
export const finishPractice = (p: Progress, now: Date, answers: Answers): Progress =>
  touchDay(remember(p, answers), now);

/** Tasks in the lab pay no XP, but the day counts. */
export function finishTasks(p: Progress, keys: string[], now: Date): Progress {
  const fresh = keys.filter((k) => !p.labs.includes(k));
  return fresh.length ? touchDay({ ...p, labs: [...p.labs, ...fresh] }, now) : p;
}

/* ---------- DUST ---------- */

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

/* ---------- where to go next ---------- */

export const choosePath = (p: Progress, goal: GoalId, level: LevelId, now: Date): Progress => ({
  ...p,
  path: { goal, level, at: now.getTime() },
});

/** The lessons on someone's path. Without one it's the 23 core lessons. */
export function pathOf(p: Progress): number[] {
  if (!p.path) return CORE_IDS;
  const path = pathLessons(p.path.goal, p.path.level);
  /* whoever was on their way before the lessons for beginners came isn't sent back to them */
  const isOlder = p.path.at < BASICS_SINCE && p.done.length > 0;
  return isOlder ? path.filter((n) => trackOf(n) !== 'basics') : path;
}
const BASICS_SINCE = Date.UTC(2026, 11, 25, 23);

const countDone = (ids: number[], p: Progress) => ids.filter((n) => p.done.includes(n)).length;
export const coreDone = (p: Progress) => countDone(CORE_IDS, p);
export const trackDone = (p: Progress, id: TrackId) => countDone(trackIds(id), p);
export const pathDone = (p: Progress) => countDone(pathOf(p), p);

/** The first unfinished lesson behind `after` in the list, else the first one that was skipped. */
export function firstOpen(ids: number[], p: Progress, after = 0): number | null {
  const open = (n: number) => !p.done.includes(n);
  return ids.slice(ids.indexOf(after) + 1).find(open) ?? ids.find(open) ?? null;
}
/** What to do next on the path, or null when it's finished. */
export const nextLesson = (p: Progress, after = 0) => firstOpen(pathOf(p), p, after);

/* ---------- saved data ---------- */

const num = (v: unknown, fallback: number, max = Number.MAX_SAFE_INTEGER) =>
  typeof v === 'number' && Number.isFinite(v) ? Math.min(max, Math.max(0, v)) : fallback;
const list = (v: unknown): unknown[] => (Array.isArray(v) ? v : []);
const record = (v: unknown) =>
  v && typeof v === 'object' && !Array.isArray(v) ? (v as Record<string, unknown>) : {};
const known = (n: unknown): n is number => ALL_IDS.includes(n as number);

function cleanPath(v: unknown): Path | null {
  const d = record(v);
  const goal = GOALS.find((g) => g === d.goal);
  const level = LEVELS.find((l) => l === d.level);
  return goal && level ? { goal, level, at: num(d.at, 0) } : null;
}

const isKey = (v: unknown): v is string => typeof v === 'string' && /^\d+:\d+$/.test(v);

function cleanAsked(v: unknown): Asked | null {
  const { day, key, pick } = record(v);
  const real = isDay(day) && isKey(key) && [0, 1, 2, 3].includes(pick as number);
  return real ? { day, key, pick: pick as number } : null;
}

/** Checks saved data field by field: anything malformed falls back to its default. */
export function clean(raw: unknown): Progress {
  const d = record(raw);
  const exams: Progress['exams'] = {};
  for (const id of EXAM_IDS) {
    const score = record(d.exams)[id];
    if (typeof score === 'number') exams[id] = num(score, 0, 100);
  }
  const earned: Progress['earned'] = {};
  for (const [id, xp] of Object.entries(record(d.earned)))
    if (known(Number(id))) earned[id] = num(xp, 0, 200);
  const daily = record(d.daily);
  const streak = num(d.streak, 0);
  return {
    done: [...new Set(list(d.done))].filter(known),
    exams,
    xp: num(d.xp, 0),
    earned,
    streak,
    /* progress saved before these existed still counts */
    best: Math.max(streak, num(d.best, 0)),
    dailies: num(d.dailies, isDay(daily.day) ? 1 : 0),
    perfects: num(d.perfects, isDay(daily.day) && daily.right === 5 ? 1 : 0),
    freezes: Math.floor(num(d.freezes, 0, MAX_FREEZES)),
    lastDay: isDay(d.lastDay) ? d.lastDay : '',
    days: list(d.days).filter(isDay).slice(-KEEP_DAYS),
    daily: isDay(daily.day)
      ? { day: daily.day, right: num(daily.right, 0, 5), xp: num(daily.xp, 0, 50) }
      : null,
    missed: list(d.missed).filter(isKey).slice(-KEEP_MISSED),
    dust: Math.floor(num(d.dust, MAX_DUST, MAX_DUST)),
    dustAt: num(d.dustAt, 0),
    night: Math.max(100, num(d.night, 100, 2000)),
    path: cleanPath(d.path),
    asked: cleanAsked(d.asked),
    labs: [...new Set(list(d.labs))].filter(isTaskKey),
  };
}

export function parse(raw: string | null): Progress {
  try {
    return clean(JSON.parse(raw ?? ''));
  } catch {
    return FRESH;
  }
}

/** Joins progress from two devices. Nothing finished on either side is lost. */
export function merge(local: Progress, remote: Progress): Progress {
  const union = <T>(a: T[], b: T[]) => [...new Set([...a, ...b])];
  const later =
    local.lastDay > remote.lastDay ||
    (local.lastDay === remote.lastDay && local.streak >= remote.streak)
      ? local
      : remote;
  /* lesson XP that one side has and the other doesn't */
  const onlyIn = (a: Progress, b: Progress) =>
    a.done.reduce((sum, id) => sum + (b.done.includes(id) ? 0 : (a.earned[id] ?? 0)), 0);
  const exams: Progress['exams'] = { ...remote.exams };
  for (const id of EXAM_IDS)
    if (local.exams[id] !== undefined) exams[id] = Math.max(local.exams[id], exams[id] ?? 0);
  return {
    ...local,
    done: union(remote.done, local.done),
    exams,
    xp: Math.max(local.xp + onlyIn(remote, local), remote.xp + onlyIn(local, remote)),
    earned: { ...local.earned, ...remote.earned },
    streak: later.streak,
    best: Math.max(local.best, remote.best),
    dailies: Math.max(local.dailies, remote.dailies),
    perfects: Math.max(local.perfects, remote.perfects),
    freezes: later.freezes,
    lastDay: later.lastDay,
    days: union(remote.days, local.days).sort().slice(-KEEP_DAYS),
    daily: (local.daily?.day ?? '') >= (remote.daily?.day ?? '') ? local.daily : remote.daily,
    missed: union(remote.missed, local.missed).slice(-KEEP_MISSED),
    path: (local.path?.at ?? -1) >= (remote.path?.at ?? -1) ? local.path : remote.path,
    asked: (local.asked?.day ?? '') >= (remote.asked?.day ?? '') ? local.asked : remote.asked,
    labs: union(remote.labs, local.labs),
  };
}
