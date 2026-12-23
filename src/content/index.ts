import l01 from './lessons/01-from-paper-money-to-bitcoin';
import l02 from './lessons/02-how-a-blockchain-reaches-agreement';
import l03 from './lessons/03-how-crypto-evolved';
import l04 from './lessons/04-trust-verification-and-blockchain-history';
import l05 from './lessons/05-tokenomics-and-incentives';
import l06 from './lessons/06-hashes-keys-signatures-and-encryption';
import l07 from './lessons/07-how-blockchains-organize-their-data';
import l08 from './lessons/08-nodes-peers-and-application-services';
import l09 from './lessons/09-smart-contracts-as-rules-for-changing-state';
import l10 from './lessons/10-designing-and-reviewing-contracts-for-security';
import l11 from './lessons/11-standards-permissions-and-reusable-designs';
import l12 from './lessons/12-what-a-proof-establishes';
import l13 from './lessons/13-choosing-a-proof-system';
import l14 from './lessons/14-what-the-public-can-still-learn';
import l15 from './lessons/15-match-the-proof-to-the-application';
import l16 from './lessons/16-what-production-systems-teach';
import l17 from './lessons/17-designing-disclosure-into-an-application';
import l18 from './lessons/18-accounts-and-unspent-outputs';
import l19 from './lessons/19-kachina-and-shared-versus-private-state';
import l20 from './lessons/20-shielded-and-unshielded-operations';
import l21 from './lessons/21-from-an-action-to-an-accepted-transaction';
import l22 from './lessons/22-night-and-dust';
import l23 from './lessons/23-zswap-and-all-or-nothing-exchanges';
import c01 from './compact/01-read-your-first-contract';
import c02 from './compact/02-private-unless-you-say-so';
import c03 from './compact/03-ask-the-device';
import c04 from './compact/04-seal-it-now-prove-it-later';
import c05 from './compact/05-what-does-this-leak';
import c06 from './compact/06-build-a-lock';
import c07 from './compact/07-mint-your-own-token';
import c08 from './compact/08-prove-you-are-on-the-list';
import c09 from './compact/09-one-entry-each';
import c10 from './compact/10-put-it-on-a-network';
import type { Lang } from '../i18n';
import { EXAMS } from './course';
import { TR } from './tr';
import { translate } from './translate';
import type { ExamId, ExamQuestion, Lesson, LessonLink } from './types';

export const LESSONS: Lesson[] = [
  l01,
  l02,
  l03,
  l04,
  l05,
  l06,
  l07,
  l08,
  l09,
  l10,
  l11,
  l12,
  l13,
  l14,
  l15,
  l16,
  l17,
  l18,
  l19,
  l20,
  l21,
  l22,
  l23,
];

/** The Compact track. It starts where the clock ends, at midnight. */
export const COMPACT_LESSONS: Lesson[] = [c01, c02, c03, c04, c05, c06, c07, c08, c09, c10];

const ALL = [...LESSONS, ...COMPACT_LESSONS];

/** One lesson in the given language. */
export function getLesson(lang: Lang, id: number): Lesson | undefined {
  const lesson = ALL.find((l) => l.id === id);
  return lesson && (lang === 'en' ? lesson : translate(lesson, TR[id]));
}
const read = (lang: Lang, lessons: Lesson[]) => lessons.map((l) => getLesson(lang, l.id)!);

const links = (lessons: Lesson[]): LessonLink[] => lessons.map(({ id, title }) => ({ id, title }));
export const lessonLinks = (lang: Lang) => links(read(lang, LESSONS));
export const compactLinks = (lang: Lang) => links(read(lang, COMPACT_LESSONS));

/* the keys are the same in every language, so saved progress works in all of them */
const questionsOf = (lesson: Lesson): ExamQuestion[] =>
  lesson.steps.flatMap((s, i) =>
    s.kind === 'choice' ? [{ ...s, from: lesson.id, key: `${lesson.id}:${i}` }] : [],
  );

/** Every multiple-choice question an exam can draw from. */
export function examPool(lang: Lang, id: ExamId): ExamQuestion[] {
  const { from, to } = EXAMS[id];
  return read(
    lang,
    LESSONS.filter((l) => l.id >= from && l.id <= to),
  ).flatMap(questionsOf);
}

/** Everything the Daily Five can draw from. */
export const dailyPool = (lang: Lang): ExamQuestion[] => read(lang, ALL).flatMap(questionsOf);
