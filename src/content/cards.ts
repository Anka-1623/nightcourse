import { COMPACT_BASE, COMPACT_COUNT, EXAMS, examHref, lessonHref, timeOf } from './course';
import { EXAM_IDS } from './types';

/** Pages that shared posts link to, one per milestone. */
export const CARDS = [
  ...EXAM_IDS.map((id) => ({
    id: id as string,
    time: EXAMS[id].time,
    title: `Passed the ${EXAMS[id].title}`,
    href: examHref(id),
  })),
  {
    id: 'compact',
    time: timeOf(COMPACT_BASE + COMPACT_COUNT),
    title: 'Finished the Compact lessons',
    href: lessonHref(COMPACT_BASE + 1),
  },
];
export const getCard = (id: string) => CARDS.find((c) => c.id === id);
