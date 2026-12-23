import type { Exam, ExamId } from './types';

export const LESSON_COUNT = 23;
/** Compact lessons have ids 101 to 110. */
export const COMPACT_BASE = 100;
export const COMPACT_COUNT = 10;
export const isCompact = (id: number) => id > COMPACT_BASE;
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

/** Compact lessons sit in the hour after midnight, ten minutes apart. */
export function timeOf(id: number): string {
  if (!isCompact(id)) return hourOf(id);
  const minutes = (id - COMPACT_BASE) * 10;
  return `0${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, '0')}`;
}

export const lessonHref = (id: number) =>
  isCompact(id) ? `/compact/${id - COMPACT_BASE}` : `/learn/${id}`;
export const examHref = (id: ExamId) => `/exam/${id}`;
