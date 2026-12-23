import type { ExamQuestion, PickStep, QuestionStep, Step } from '../content/types';

/** One run through a lesson or an exam. Pure data: every function returns a new session. */
export type Session = {
  steps: Step[];
  exam: boolean;
  salt: number;
  /** Equals `steps.length` once finished. */
  index: number;
  /** Order in which options or lines are shown, as indexes into the content. */
  view: number[];
  pick: number | null;
  order: number[];
  sorted: (number | undefined)[];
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
  feedback: { lead?: string; text: string } | null;
};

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

function at(s: Session, index: number): Session {
  return {
    ...s,
    index,
    view: viewOf(s.steps[index], s.salt),
    pick: null,
    order: [],
    sorted: [],
    wrong: [],
    solved: false,
    tries: 0,
    showBad: false,
    feedback: null,
  };
}

function create(steps: Step[], exam: boolean, salt: number): Session {
  const blank = { steps, exam, salt, earned: 0, right: 0, missed: [], failed: [] };
  return at(blank as unknown as Session, 0);
}

export const startLesson = (steps: Step[]) => create(steps, false, 0);
/** Plays like a lesson, with questions drawn from several of them. */
export const startDaily = (questions: ExamQuestion[], salt: number) =>
  create(questions, false, salt);
export const startExam = (pool: ExamQuestion[], count: number, salt: number) =>
  create(shuffle(pool, salt).slice(0, count), true, salt);

export const stepOf = (s: Session): Step | undefined => s.steps[s.index];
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
  const step = stepOf(s);
  return step && step.kind !== 'read' ? step : null;
}

/** Enough has been filled in for the answer to be checked. */
export function isReady(s: Session): boolean {
  const q = question(s);
  if (!q) return true;
  if (q.kind === 'sort') return q.items.every((_, i) => s.sorted[i] !== undefined);
  if (q.kind === 'order') return s.order.length === q.lines.length;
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

function isCorrect(s: Session, q: QuestionStep): boolean {
  if (q.kind === 'sort') return q.items.every(([, label], i) => s.sorted[i] === label);
  if (q.kind === 'order') return s.order.every((v, i) => v === i);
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
      feedback: { lead: 'Right.', text: q.explain },
    };
  }
  const failed = { ...s, tries: s.tries + 1, failed: fail(s) };
  if (q.kind === 'sort')
    return {
      ...failed,
      showBad: true,
      feedback: { lead: 'Almost.', text: 'Move the crossed-out ones.' },
    };
  if (q.kind === 'order')
    return {
      ...failed,
      order: s.order.slice(
        0,
        s.order.findIndex((v, i) => v !== i),
      ),
      feedback: { lead: 'Not quite.', text: 'The ones you got right are still in place.' },
    };
  return {
    ...failed,
    wrong: [...s.wrong, s.pick!],
    pick: null,
    feedback: { lead: 'Not that one.', text: 'Try another.' },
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
    return { ...used, sorted, feedback: { text: 'One is sorted for you.' } };
  }
  if (q.kind === 'order') {
    let good = 0;
    while (s.order[good] === good) good++;
    if (good >= q.lines.length) return s;
    return {
      ...used,
      order: [...s.order.slice(0, good), good],
      feedback: { text: 'The next one is in place.' },
    };
  }
  const out = s.view.find((v) => v !== 0 && !s.wrong.includes(v));
  if (out === undefined) return s;
  return {
    ...used,
    wrong: [...s.wrong, out],
    pick: s.pick === out ? null : s.pick,
    feedback: { text: 'One wrong answer is out.' },
  };
}

/** Moves on from a reading step or a solved question. */
export function next(s: Session): Session {
  const step = stepOf(s);
  if (!step || (step.kind !== 'read' && !s.solved)) return s;
  return at(s, s.index + 1);
}
