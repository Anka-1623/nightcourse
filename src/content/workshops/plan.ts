import type { Stage, StageKind, WorkshopTheme } from './types';

/** What the server has to know about a stage: its kind, how many things are to be done, how long. */
export type PlanStage = { kind: StageKind; parts: number; minutes: number };
export function planOf(theme: WorkshopTheme): PlanStage[] {
  const parts = (s: Stage) => {
    if (s.kind === 'write') return s.lines.length;
    if (s.kind === 'quiz') return s.ask.length;
    if (s.kind === 'crack') return s.rounds ?? 1;
    /* the raid itself, and one for each vault */
    return s.kind === 'raid' ? 1 + (s.vaults ?? 0) : 1;
  };
  return theme.stages.map((s) => ({ kind: s.kind, parts: parts(s), minutes: s.minutes }));
}
