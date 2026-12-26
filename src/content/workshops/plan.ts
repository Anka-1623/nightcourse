import type { Stage, StageKind, WorkshopTheme } from './types';

/** What the server has to know about a stage: its kind, how many things are to be done, how long. */
export type PlanStage = { kind: StageKind; parts: number; minutes: number };
export function planOf(theme: WorkshopTheme): PlanStage[] {
  const parts = (s: Stage) =>
    s.kind === 'write' ? s.lines.length : s.kind === 'quiz' ? s.ask.length : 1;
  return theme.stages.map((s) => ({ kind: s.kind, parts: parts(s), minutes: s.minutes }));
}
