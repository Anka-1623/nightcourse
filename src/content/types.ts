/** Diagrams are at most 36 columns wide. Text between « and » is highlighted. */
type Art = { art?: string };

export type ReadStep = { kind: 'read'; heading: string; body: string[] } & Art;

/** In every multiple-choice step the first option is the correct one. The player shuffles them. */
export type ChoiceStep = {
  kind: 'choice';
  prompt: string;
  options: string[];
  explain: string;
} & Art;
export type FillStep = {
  kind: 'fill';
  prompt: string;
  /** Contains `____` where the chosen option goes. */
  code: string;
  options: string[];
  explain: string;
} & Art;
export type CalcStep = {
  kind: 'calc';
  prompt: string;
  options: string[];
  explain: string;
} & Art;

export type SortStep = {
  kind: 'sort';
  prompt: string;
  labels: string[];
  /** [text, index of the right label] */
  items: [string, number][];
  explain: string;
} & Art;

/** `lines` are written in the correct order. */
export type OrderStep = { kind: 'order'; prompt: string; lines: string[]; explain: string } & Art;

export type PickStep = ChoiceStep | FillStep | CalcStep;
export type QuestionStep = PickStep | SortStep | OrderStep;
export type Step = ReadStep | QuestionStep;

export type Lesson = { id: number; title: string; summary: string; steps: Step[] };
export type LessonLink = Pick<Lesson, 'id' | 'title'>;

export const EXAM_IDS = ['e1', 'e2', 'e3'] as const;
export type ExamId = (typeof EXAM_IDS)[number];
export type Exam = {
  id: ExamId;
  title: string;
  time: string;
  from: number;
  to: number;
  count: number;
};
export type ExamQuestion = ChoiceStep & { from: number };

export const defineLesson = (lesson: Lesson) => lesson;
