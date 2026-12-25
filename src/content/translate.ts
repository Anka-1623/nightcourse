import type { Lesson, Page, Step } from './types';

/**
 * The words of one step, in the order of the English lesson. Kind, code, right answers and
 * anything left out come from there.
 */
type PageText = {
  heading: string;
  body: string[];
  notes?: string[];
  art?: string;
  tasks?: { todo: string; why: string }[];
  explain?: string;
};
export type StepText = {
  learn?: PageText[];
  heading?: string;
  body?: string[];
  prompt?: string;
  options?: string[];
  labels?: string[];
  items?: string[];
  lines?: string[];
  explain?: string;
  art?: string;
};
export type LessonText = { title: string; summary: string; steps: StepText[] };

const translatePage = (page: Page, { notes, tasks, explain, ...text }: PageText): Page => ({
  ...page,
  ...text,
  notes: page.notes?.map(([code, was], i) => [code, notes?.[i] ?? was]),
  run: page.run && {
    ...page.run,
    tasks: page.run.tasks.map((task, i) => ({ ...task, ...tasks?.[i] })),
  },
  toy: page.toy && {
    ...page.toy,
    tasks: page.toy.tasks.map((task, i) => ({ ...task, ...tasks?.[i] })),
  },
  type: page.type && { ...page.type, explain: explain ?? page.type.explain },
});

function translateStep(was: Step, { items, learn, ...text }: StepText): Step {
  const step = learn
    ? { ...was, learn: was.learn?.map((page, i) => translatePage(page, learn[i])) }
    : was;
  if (step.kind !== 'sort') return { ...step, ...text } as Step;
  const sorted = step.items.map(([item, label], i) => [items?.[i] ?? item, label]);
  return { ...step, ...text, items: sorted } as Step;
}

export const translate = (lesson: Lesson, text: LessonText): Lesson => ({
  ...lesson,
  title: text.title,
  summary: text.summary,
  steps: lesson.steps.map((step, i) => translateStep(step, text.steps[i])),
});
