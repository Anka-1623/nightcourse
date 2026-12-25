import { CORE_IDS, trackIds } from './course';

const [VOTE, FIRST_DAY, TICKETS, ONLINE] = trackIds('project');

/** What people come for. Names are in `src/i18n`. */
export const GOALS = ['midnight', 'ecosystem', 'compact', 'app', 'all'] as const;
export type GoalId = (typeof GOALS)[number];
/** What they already know. */
export const LEVELS = ['new', 'known'] as const;
export type LevelId = (typeof LEVELS)[number];

/**
 * The lessons of a path in order, with a project at the end. Beginners start from zero, people who
 * know blockchains skip the groundwork.
 */
export function pathLessons(goal: GoalId, level: LevelId): number[] {
  const known = level === 'known';
  const start = known ? [] : [...trackIds('basics'), 1, 2, 6];
  switch (goal) {
    case 'midnight':
      return known ? [...CORE_IDS.slice(11), VOTE] : [...trackIds('basics'), ...CORE_IDS, VOTE];
    case 'ecosystem':
      return [...start, 20, 22, ...trackIds('ecosystem'), FIRST_DAY];
    case 'compact':
      return [...start, ...(known ? [] : [9]), 12, 14, 19, ...trackIds('compact'), TICKETS];
    case 'app':
      return [...pathLessons('compact', level), ...trackIds('app'), ONLINE];
    case 'all':
      return [
        ...(known ? CORE_IDS.slice(11) : [...trackIds('basics'), ...CORE_IDS]),
        ...trackIds('compact'),
        ...trackIds('app'),
        ...trackIds('ecosystem'),
        ...trackIds('project'),
      ];
  }
}
