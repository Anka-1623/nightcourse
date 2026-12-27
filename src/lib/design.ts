import type { Place, Stage } from '../content/workshops/types';
import type { Design } from './workshop';

export type Idea = Extract<Stage, { kind: 'design' }>['ideas'][number];
type Fact = Idea['facts'][number];

/** The ideas of the design stage that a `show` belongs to. */
export const ideasOf = (stages: Stage[], before: number): Idea[] =>
  stages.slice(0, before).findLast((s) => s.kind === 'design')?.ideas ?? [];

/** What a stranger, or somebody who has to check the rule, makes of a design. */
export function review(ideas: Idea[], { picks }: Pick<Design, 'picks'>) {
  const idea = ideas[picks[0] % ideas.length];
  const facts = idea.facts.map((fact, i) => ({ ...fact, place: picks[i + 1] as Place }));
  const at = (place: Place): Fact[] => facts.filter((f) => f.place === place);
  return {
    idea,
    open: at(2),
    proved: at(1),
    kept: at(0),
    /** Shown, though nobody needs it. */
    leaked: facts.filter((f) => f.place === 2 && f.best !== 2),
    /** Part of the rule, but nobody can tell if it's true. */
    unchecked: facts.filter((f) => f.place === 0 && f.best === 1),
  };
}
