import type { ToyId } from '../lib/toys';
import type { Args, BenchId } from './labs';

/** Diagrams are at most 36 columns wide. Text between « and » is highlighted. */
type Art = { art?: string };

/** Compact code. Every snippet must appear in `contracts/`, which the compiler checks. */
type Code = { code?: string };

/**
 * Explains something before a step asks about it. Only lessons show pages: exams and practice
 * go straight to the question. In the code, «these» parts are what the page is about.
 */
export type Page = {
  heading: string;
  body: string[];
  /** Pieces of the code, each with what it does. */
  notes?: [code: string, text: string][];
  /** Something to do. The page can be left once it's done, or skipped. It pays no XP. */
  run?: Run;
  toy?: Play;
  type?: Typing;
} & Art &
  Code;

/** A press of a button that has to happen for a task. Whatever is left out doesn't matter. */
export type Goal = {
  circuit: string;
  who?: number;
  args?: Args;
  cheat?: boolean;
  /** The call must be refused, with these words in the message. */
  refused?: string;
  /** What the circuit must return. */
  gives?: string;
};
export type Task = { todo: string; why: string; needs: Goal[] };
/** A compiled contract, running in the lesson. */
export type Run = {
  bench: BenchId;
  /** Which circuits can be called. All of them if left out. */
  circuits?: string[];
  /** Calls that have already happened when the page opens. */
  before?: { who: number; circuit: string; args?: Args }[];
  /** Ana and Ben call it at the same moment, both starting from the same ledger. */
  race?: boolean;
  tasks: Task[];
};
/** Something small to try. `needs` are facts from `src/lib/toys.ts`. */
export type Play = { id: ToyId; tasks: { todo: string; why: string; needs: string[] }[] };
/** Code to type, like a `write` step. `shell` is a command and not part of a contract. */
export type Typing = {
  code: string;
  answers: string[];
  shell?: boolean;
  explain: string;
};
type Taught = { learn?: Page[] };

export type ReadStep = { kind: 'read'; heading: string; body: string[] } & Art & Code;

/** In every multiple-choice step the first option is the correct one. The player shuffles them. */
export type ChoiceStep = {
  kind: 'choice';
  prompt: string;
  options: string[];
  explain: string;
} & Art &
  Code;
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
export type OrderStep = {
  kind: 'order';
  prompt: string;
  lines: string[];
  /** The lines are code. */
  mono?: boolean;
  explain: string;
} & Art;

/** The learner types the code that belongs at `____`. */
export type WriteStep = {
  kind: 'write';
  prompt: string;
  code: string;
  /** What stands there at first: a line the compiler rejects. */
  start?: string;
  /** All of these compile and do the job. The first one is ours. Spacing doesn't matter. */
  answers: string[];
  explain: string;
} & Art;

export type PickStep = ChoiceStep | FillStep | CalcStep;
export type QuestionStep = (PickStep | SortStep | OrderStep | WriteStep) & Taught;
export type Step = (ReadStep | QuestionStep) & Taught;

export type Lesson = {
  id: number;
  title: string;
  summary: string;
  /** Where to read more. Core lessons link to midnightlife.net instead. */
  docs?: string;
  steps: Step[];
  /** The whole contract, shown at the end to take away. */
  result?: string;
  /** What the result is. A contract if left out. */
  resultIs?: 'app';
};

export const EXAM_IDS = ['e1', 'e2', 'e3'] as const;
export type ExamId = (typeof EXAM_IDS)[number];
export type Exam = {
  id: ExamId;
  time: string;
  from: number;
  to: number;
  count: number;
};
/** `key` is `lessonId:stepIndex` and names the question in saved progress. */
export type ExamQuestion = ChoiceStep & { from: number; key: string };

/** Any question, for practice. */
export type PracticeQuestion = QuestionStep & { from: number; key: string };

export const defineLesson = (lesson: Lesson) => lesson;
