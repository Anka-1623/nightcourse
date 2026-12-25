import type { Exam, ExamId } from './types';

export const LESSON_COUNT = 23;
/** Tracks next to the core lessons. Lesson n of a track has the id base + n. */
export const TRACKS = {
  /** The evening before the first lesson, from 22:10: for people who start from zero. */
  basics: { base: 500, count: 8, hour: 22 },
  /** After midnight, from 00:10. */
  compact: { base: 100, count: 21, hour: 0 },
  /** In the small hours, from 04:10: the app around a contract. */
  app: { base: 400, count: 9, hour: 4 },
  /** At dawn, from 06:10. */
  ecosystem: { base: 200, count: 8, hour: 6 },
  /** In the morning, from 08:10: one at the end of every path. */
  project: { base: 300, count: 4, hour: 8 },
} as const;
export type TrackId = keyof typeof TRACKS;
export const TRACK_IDS = Object.keys(TRACKS) as TrackId[];
/** The Compact lessons that teach you to read a contract. The rest are about writing one. */
export const COMPACT_READING = 10;
/** So many of them earn the badge for writing, also after new ones were added. */
export const COMPACT_WRITING = 16;

const range = (from: number, count: number) => Array.from({ length: count }, (_, i) => from + i);
export const CORE_IDS = range(1, LESSON_COUNT);
export const trackIds = (id: TrackId) => range(TRACKS[id].base + 1, TRACKS[id].count);
export const ALL_IDS = [...CORE_IDS, ...TRACK_IDS.flatMap(trackIds)];
/** The track a lesson belongs to, or null for the 23 core lessons. */
export const trackOf = (id: number): TrackId | null =>
  TRACK_IDS.find((t) => trackIds(t).includes(id)) ?? null;
export const PASS_MARK = 80;

/** Their names, like those of the exams, are in `src/i18n`. */
export const MODULES: { lessons: number[]; exam?: ExamId }[] = [
  { lessons: [1, 2, 3] },
  { lessons: [4, 5] },
  { lessons: [6, 7, 8] },
  { lessons: [9, 10, 11], exam: 'e1' },
  { lessons: [12, 13, 14, 15, 16] },
  { lessons: [17, 18, 19, 20] },
  { lessons: [21, 22, 23], exam: 'e2' },
];

export const EXAMS: Record<ExamId, Exam> = {
  e1: { id: 'e1', time: '11:30', from: 1, to: 11, count: 10 },
  e2: { id: 'e2', time: '23:30', from: 12, to: 23, count: 10 },
  e3: { id: 'e3', time: '00:00', from: 1, to: 23, count: 15 },
};

/** Lesson n sits at n o'clock. The final exam is 24, midnight. */
export const hourOf = (n: number) => String(n % 24).padStart(2, '0') + ':00';

/** Lessons in a track are ten minutes apart. */
export function timeOf(id: number): string {
  const track = trackOf(id);
  if (!track) return hourOf(id);
  const minutes = TRACKS[track].hour * 60 + (id - TRACKS[track].base) * 10;
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${pad(Math.floor(minutes / 60))}:${pad(minutes % 60)}`;
}

/** When the last lesson of a track, or the first `n` of them, is done. */
export const trackEnd = (id: TrackId, n: number = TRACKS[id].count) => timeOf(TRACKS[id].base + n);

export function lessonHref(id: number) {
  const track = trackOf(id);
  return track ? `/${track}/${id - TRACKS[track].base}` : `/learn/${id}`;
}
export const examHref = (id: ExamId) => `/exam/${id}`;
