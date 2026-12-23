import { dict, type Lang } from '../i18n';
import { COMPACT_BASE, COMPACT_COUNT, EXAMS, examHref, lessonHref, timeOf } from './course';
import { EXAM_IDS } from './types';

/** Pages that shared posts link to, one per milestone. */
export const CARD_IDS = [...EXAM_IDS, 'compact'] as const;

export function getCard(lang: Lang, id: string) {
  const t = dict(lang);
  const known = CARD_IDS.find((c) => c === id);
  if (!known) return;
  if (known === 'compact')
    return {
      id: known,
      time: timeOf(COMPACT_BASE + COMPACT_COUNT),
      title: t.cards.compact,
      href: lessonHref(COMPACT_BASE + 1),
    };
  return {
    id: known,
    time: EXAMS[known].time,
    title: t.cards.exam(t.exams[known]),
    href: examHref(known),
  };
}
