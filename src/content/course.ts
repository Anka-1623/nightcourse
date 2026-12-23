import type { Exam, ExamId } from './types';

export const LESSON_COUNT = 23;
export const PASS_MARK = 80;

export const MODULES: { title: string; lessons: number[]; exam?: ExamId }[] = [
  { title: 'Lessons 1–3', lessons: [1, 2, 3] },
  { title: 'Core Concepts', lessons: [4, 5] },
  { title: 'Technical Foundations', lessons: [6, 7, 8] },
  { title: 'Smart Contracts', lessons: [9, 10, 11], exam: 'e1' },
  { title: 'Zero-Knowledge Proofs', lessons: [12, 13, 14, 15, 16] },
  { title: 'Midnight’s Architecture', lessons: [17, 18, 19, 20] },
  { title: 'Transactions, NIGHT, DUST, and Swaps', lessons: [21, 22, 23], exam: 'e2' },
];

export const EXAMS: Record<ExamId, Exam> = {
  e1: { id: 'e1', title: 'Foundations Practice Exam', time: '11:30', from: 1, to: 11, count: 10 },
  e2: { id: 'e2', title: 'Midnight Practice Exam', time: '23:30', from: 12, to: 23, count: 10 },
  e3: { id: 'e3', title: 'Comprehensive Final Exam', time: '00:00', from: 1, to: 23, count: 15 },
};

/** Lesson n sits at n o'clock. The final exam is 24, midnight. */
export const hourOf = (n: number) => String(n % 24).padStart(2, '0') + ':00';
export const lessonHref = (id: number) => `/learn/${id}`;
export const examHref = (id: ExamId) => `/exam/${id}`;
