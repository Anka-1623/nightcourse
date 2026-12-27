import type { Stage, StageKind, WorkshopTheme } from './types';

/** What the server has to know about a stage: its kind, how many things are to be done, how long. */
export type PlanStage = {
  kind: StageKind;
  parts: number;
  minutes: number;
  /** In a vote, the right option of every question. `null` where it's a matter of opinion. */
  answers?: (number | null)[];
};

const parts = (s: Stage): number => {
  switch (s.kind) {
    case 'talk':
      return s.slides?.length ?? 1;
    case 'vote':
      return s.votes.length;
    case 'write':
      return s.lines.length;
    case 'quiz':
      return s.ask.length;
    case 'sort':
    case 'order':
      return s.cards.length;
    case 'crack':
      return s.rounds ?? 1;
    case 'raid':
      /* the raid itself, and one for each vault */
      return 1 + (s.vaults ?? 0);
    case 'design':
      /* the idea, and a decision about each of its facts */
      return 1 + s.ideas[0].facts.length;
    default:
      return 1;
  }
};
export const planOf = (theme: WorkshopTheme): PlanStage[] =>
  theme.stages.map((s) => ({
    kind: s.kind,
    parts: parts(s),
    minutes: s.minutes,
    ...(s.kind === 'vote' && { answers: s.votes.map((v) => v.answer ?? null) }),
  }));
