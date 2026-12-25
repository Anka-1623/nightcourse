import type {
  ExamQuestion,
  Page,
  PickStep,
  PracticeQuestion,
  QuestionStep,
  Step,
} from '../content/types';
import { compareCode } from './compact';

/** One run through a lesson or an exam. Pure data: every function returns a new session. */
export type Session = {
  steps: Step[];
  exam: boolean;
  /** Lessons explain things first. Exams and practice don't. */
  teach: boolean;
  /** The page of the explanation. Past the last one comes the step itself. */
  page: number;
  /** Pages whose exercise is done, as `step.page`. */
  did: string[];
  salt: number;
  /** Equals `steps.length` once finished. */
  index: number;
  /** Order in which options or lines are shown, as indexes into the content. */
  view: number[];
  pick: number | null;
  order: number[];
  sorted: (number | undefined)[];
  /** Code typed so far. */
  text: string;
  /** After a wrong answer in code: how much of the text is right. */
  upTo: number;
  wrong: number[];
  solved: boolean;
  tries: number;
  /** The last check failed, so misplaced items are crossed out. */
  showBad: boolean;
  earned: number;
  right: number;
  missed: ExamQuestion[];
  /** Steps that were not solved cleanly: a wrong answer or a hint. */
  failed: number[];
  feedback: Feedback | null;
};

/** What the player says under the question. The words are in `src/i18n`. */
export type Feedback =
  | 'right'
  | 'wrong'
  | 'badSort'
  | 'badOrder'
  | 'hintSort'
  | 'hintOrder'
  | 'hintPick'
  | 'badStart'
  | 'badCode'
  | 'unfinished'
  | 'hintCode'
  | 'shown';

export const FIRST_TRY_XP = 10;
export const LATER_TRY_XP = 5;

export function shuffle<T>(items: T[], seed: number): T[] {
  const a = items.slice();
  let h = seed || 1;
  for (let i = a.length - 1; i > 0; i--) {
    h = (Math.imul(h, 1103515245) + 12345) >>> 0;
    const j = (h >>> 8) % (i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const seedOf = (s: string) => {
  let h = 7;
  for (const c of s) h = (Math.imul(h, 31) + c.charCodeAt(0)) >>> 0;
  return h;
};

export const isPick = (s: Step): s is PickStep =>
  s.kind === 'choice' || s.kind === 'fill' || s.kind === 'calc';

function viewOf(step: Step | undefined, salt: number): number[] {
  if (!step) return [];
  if (isPick(step)) return shuffle([...step.options.keys()], seedOf(step.prompt) + salt);
  if (step.kind === 'order') {
    const view = shuffle([...step.lines.keys()], seedOf(step.prompt));
    return view.every((v, i) => v === i) ? view.reverse() : view;
  }
  return [];
}

const startText = (step: Step | undefined) => (step?.kind === 'write' ? (step.start ?? '') : '');

function at(s: Session, index: number): Session {
  return {
    ...s,
    index,
    page: 0,
    view: viewOf(s.steps[index], s.salt),
    pick: null,
    order: [],
    sorted: [],
    text: startText(s.steps[index]),
    upTo: 0,
    wrong: [],
    solved: false,
    tries: 0,
    showBad: false,
    feedback: null,
  };
}

function create(steps: Step[], exam: boolean, salt: number, teach = false): Session {
  const blank = { steps, exam, teach, salt, did: [], earned: 0, right: 0, missed: [], failed: [] };
  return at(blank as unknown as Session, 0);
}

export const startLesson = (steps: Step[]) => create(steps, false, 0, true);
/** Plays like a lesson, with questions drawn from several of them. */
export const startDaily = (questions: PracticeQuestion[], salt: number) =>
  create(questions, false, salt);
export const startExam = (pool: ExamQuestion[], count: number, salt: number) =>
  create(shuffle(pool, salt).slice(0, count), true, salt);

export const stepOf = (s: Session): Step | undefined => s.steps[s.index];
const pagesOf = (s: Session, step = stepOf(s)) => (s.teach && step?.learn) || [];
/** The explanation on screen, if there is one. */
export const pageOf = (s: Session): Page | undefined => pagesOf(s)[s.page];
/** Everything seen so far, newest last: pages and steps. */
export const seen = (s: Session): (Page | Step)[] =>
  s.steps
    .slice(0, s.index + 1)
    .flatMap((step, i) =>
      i < s.index
        ? [...pagesOf(s, step), step]
        : [...pagesOf(s, step).slice(0, s.page + 1), ...(pageOf(s) ? [] : [step])],
    );
/** How many screens the whole run has. */
export const screens = (s: Session) =>
  s.steps.reduce((n, step) => n + 1 + pagesOf(s, step).length, 0);
export const isDone = (s: Session) => s.index >= s.steps.length;
const fail = (s: Session) => (s.failed.includes(s.index) ? s.failed : [...s.failed, s.index]);

export const scoreOf = (s: Session) => Math.round((s.right / s.steps.length) * 100);

/** Which questions went well. `keyOf` names a step, or returns null if it can't come back. */
export function answersOf(s: Session, keyOf: (step: Step, index: number) => string | null) {
  const answers = { right: [] as string[], wrong: [] as string[] };
  s.steps.forEach((step, i) => {
    const key = keyOf(step, i);
    if (key) answers[s.failed.includes(i) ? 'wrong' : 'right'].push(key);
  });
  return answers;
}
export const keyInPool = (step: Step) => (step as ExamQuestion).key;

function question(s: Session): QuestionStep | null {
  const step = pageOf(s) ? undefined : stepOf(s);
  return step && step.kind !== 'read' ? step : null;
}

/** Enough has been filled in for the answer to be checked. */
export function isReady(s: Session): boolean {
  const page = pageOf(s);
  if (page) return !(page.run || page.toy || page.type) || s.did.includes(pageKey(s));
  const q = question(s);
  if (!q) return true;
  if (q.kind === 'sort') return q.items.every((_, i) => s.sorted[i] !== undefined);
  if (q.kind === 'order') return s.order.length === q.lines.length;
  if (q.kind === 'write') return s.text.trim() !== '' && s.text !== q.start;
  return s.pick !== null;
}

export function pick(s: Session, option: number): Session {
  if (s.solved || s.wrong.includes(option)) return s;
  return { ...s, pick: option, feedback: null };
}

export function place(s: Session, item: number, label: number): Session {
  if (s.solved) return s;
  const sorted = s.sorted.slice();
  sorted[item] = label;
  return { ...s, sorted, feedback: null };
}

export function tapLine(s: Session, line: number): Session {
  if (s.solved) return s;
  const order = s.order.includes(line) ? s.order.filter((v) => v !== line) : [...s.order, line];
  return { ...s, order, feedback: null };
}

export function type(s: Session, text: string): Session {
  return s.solved ? s : { ...s, text, feedback: null };
}

function isCorrect(s: Session, q: QuestionStep): boolean {
  if (q.kind === 'sort') return q.items.every(([, label], i) => s.sorted[i] === label);
  if (q.kind === 'order') return s.order.every((v, i) => v === i);
  if (q.kind === 'write') return compareCode(s.text, q.answers).ok;
  return s.pick === 0;
}

export function check(s: Session): Session {
  const q = question(s);
  if (!q || s.solved || !isReady(s)) return s;
  const ok = isCorrect(s, q);

  if (s.exam) {
    const scored = ok
      ? { ...s, right: s.right + 1 }
      : { ...s, missed: [...s.missed, q as ExamQuestion], failed: fail(s) };
    return at(scored, s.index + 1);
  }
  if (ok) {
    const xp = s.tries ? LATER_TRY_XP : FIRST_TRY_XP;
    return {
      ...s,
      solved: true,
      showBad: false,
      earned: s.earned + xp,
      feedback: 'right',
    };
  }
  const failed = { ...s, tries: s.tries + 1, failed: fail(s) };
  if (q.kind === 'sort')
    return {
      ...failed,
      showBad: true,
      feedback: 'badSort',
    };
  if (q.kind === 'order')
    return {
      ...failed,
      order: s.order.slice(
        0,
        s.order.findIndex((v, i) => v !== i),
      ),
      feedback: 'badOrder',
    };
  if (q.kind === 'write') {
    const { upTo, unfinished } = compareCode(s.text, q.answers);
    return {
      ...failed,
      upTo,
      feedback: unfinished ? 'unfinished' : upTo ? 'badCode' : 'badStart',
    };
  }
  return {
    ...failed,
    wrong: [...s.wrong, s.pick!],
    pick: null,
    feedback: 'wrong',
  };
}

/** Fills in one piece of the answer. The first-try bonus is gone afterwards. */
export function hint(s: Session): Session {
  const q = question(s);
  if (!q || s.solved || s.exam) return s;
  const used = { ...s, tries: s.tries + 1, failed: fail(s) };
  if (q.kind === 'sort') {
    const i = q.items.findIndex(([, label], j) => s.sorted[j] !== label);
    if (i < 0) return s;
    const sorted = s.sorted.slice();
    sorted[i] = q.items[i][1];
    return { ...used, sorted, feedback: 'hintSort' };
  }
  if (q.kind === 'order') {
    let good = 0;
    while (s.order[good] === good) good++;
    if (good >= q.lines.length) return s;
    return {
      ...used,
      order: [...s.order.slice(0, good), good],
      feedback: 'hintOrder',
    };
  }
  if (q.kind === 'write') {
    const { ok, next } = compareCode(s.text, q.answers);
    return ok ? s : { ...used, text: next, feedback: 'hintCode' };
  }
  const out = s.view.find((v) => v !== 0 && !s.wrong.includes(v));
  if (out === undefined) return s;
  return {
    ...used,
    wrong: [...s.wrong, out],
    pick: s.pick === out ? null : s.pick,
    feedback: 'hintPick',
  };
}

/** After this many tries at typing code, the answer can be shown. */
const TRIES_TO_SHOW = 3;
export const canShow = (s: Session) =>
  question(s)?.kind === 'write' && !s.solved && s.tries >= TRIES_TO_SHOW;

/** Gives up on typing. The answer appears and pays nothing. */
export function show(s: Session): Session {
  const q = question(s);
  if (q?.kind !== 'write' || !canShow(s)) return s;
  return { ...s, text: q.answers[0], solved: true, failed: fail(s), feedback: 'shown' };
}

const pageKey = (s: Session) => `${s.index}.${s.page}`;
/** The exercise on this page is done. */
export const practised = (s: Session): Session =>
  !pageOf(s) || s.did.includes(pageKey(s)) ? s : { ...s, did: [...s.did, pageKey(s)] };

/** One page back in the explanation. What was already answered stays. */
export const canGoBack = (s: Session) => pagesOf(s).length > 0 && s.page > 0;
export const back = (s: Session): Session => (canGoBack(s) ? { ...s, page: s.page - 1 } : s);

/** Moves on from a page, a reading step or a solved question. */
export function next(s: Session): Session {
  if (pageOf(s)) return { ...s, page: s.page + 1 };
  const step = stepOf(s);
  if (!step || (step.kind !== 'read' && !s.solved)) return s;
  return at(s, s.index + 1);
}
