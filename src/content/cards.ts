import { dict, type Lang } from '../i18n';
import { EXAMS, examHref, lessonHref, timeOf, trackEnd, trackIds } from './course';
import { EXAM_IDS, type ExamId } from './types';

/** Pages that shared posts link to, one per milestone. */
const PROJECT_CARDS = ['p1', 'p2', 'p3', 'p4'] as const;
export const CARD_IDS = [...EXAM_IDS, 'compact', ...PROJECT_CARDS] as const;
/** The card for finishing a project. */
export const projectCard = (id: number) => PROJECT_CARDS[trackIds('project').indexOf(id)];

export function getCard(lang: Lang, id: string) {
  const t = dict(lang);
  const known = CARD_IDS.find((c) => c === id);
  if (!known) return;
  if (known === 'compact')
    return {
      id: known,
      time: trackEnd('compact'),
      title: t.cards.compact,
      href: lessonHref(trackIds('compact')[0]),
    };
  const project = PROJECT_CARDS.findIndex((c) => c === known);
  if (project >= 0) {
    const lesson = trackIds('project')[project];
    return {
      id: known,
      time: timeOf(lesson),
      title: t.projects[project].card,
      href: lessonHref(lesson),
    };
  }
  const exam = known as ExamId;
  return {
    id: known,
    time: EXAMS[exam].time,
    title: t.cards.exam(t.exams[exam]),
    href: examHref(exam),
  };
}
