import { ALL_IDS, CORE_IDS, trackIds } from './course';

const [VOTE, FIRST_DAY, TICKETS, ONLINE] = trackIds('project');

/** What people come for. Names are in `src/i18n`. */
export const GOALS = ['midnight', 'ecosystem', 'compact', 'app', 'all'] as const;
export type GoalId = (typeof GOALS)[number];
/** What they already know. */
export const LEVELS = ['new', 'known'] as const;
export type LevelId = (typeof LEVELS)[number];

/** The lessons of a path in order, with a project at the end. People who know blockchains skip the groundwork. */
export function pathLessons(goal: GoalId, level: LevelId): number[] {
  const known = level === 'known';
  switch (goal) {
    case 'midnight':
      return [...(known ? CORE_IDS.slice(11) : CORE_IDS), VOTE];
    case 'ecosystem':
      return [...(known ? [20, 22] : [1, 2, 6, 20, 22]), ...trackIds('ecosystem'), FIRST_DAY];
    case 'compact':
      return [
        ...(known ? [12, 14, 19] : [1, 2, 6, 9, 12, 14, 19]),
        ...trackIds('compact'),
        TICKETS,
      ];
    case 'app':
      return [...pathLessons('compact', level), ...trackIds('app'), ONLINE];
    case 'all':
      return known ? ALL_IDS.slice(11) : ALL_IDS;
  }
}
