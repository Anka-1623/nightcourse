import type { Stage } from '../content/workshops/types';

/** What the button of the host does now, and the clicker at the big screen as well. */
export type Move = { does: 'slide'; to: number } | { does: 'show' } | { does: 'next' };
type Place = { slide: number; shown: boolean; designs?: unknown[] | null };

/** How many steps a stage has before it's over. */
export function slidesOf(stage: Stage, designs = 0): number {
  if (stage.kind === 'talk') return stage.slides?.length ?? 1;
  if (stage.kind === 'vote') return stage.votes.length;
  /* one for every team, and one to choose the best */
  return stage.kind === 'show' ? designs + 1 : 1;
}
export function moveOn(stage: Stage | undefined, { slide, shown, designs }: Place): Move {
  if (!stage) return { does: 'next' };
  const last = slide >= slidesOf(stage, designs?.length) - 1;
  if (!shown && (stage.kind === 'vote' || (stage.kind === 'show' && last && !!designs?.length)))
    return { does: 'show' };
  return last ? { does: 'next' } : { does: 'slide', to: slide + 1 };
}
export const isQuiet = (stage: Stage | undefined) =>
  !stage || ['seats', 'talk', 'vote', 'show'].includes(stage.kind);
