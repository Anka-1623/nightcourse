import type { Lesson, Step } from './types';

/**
 * The words of one step, in the order of the English lesson. Kind, code, right answers and
 * anything left out come from there.
 */
export type StepText = {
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

function translateStep(step: Step, { items, ...text }: StepText): Step {
  if (step.kind !== 'sort') return { ...step, ...text } as Step;
  const sorted = step.items.map(([was, label], i) => [items?.[i] ?? was, label]);
  return { ...step, ...text, items: sorted } as Step;
}

export const translate = (lesson: Lesson, text: LessonText): Lesson => ({
  ...lesson,
  title: text.title,
  summary: text.summary,
  steps: lesson.steps.map((step, i) => translateStep(step, text.steps[i])),
});
