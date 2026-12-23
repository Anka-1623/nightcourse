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
import type { ChoiceStep, ExamId, ExamQuestion, Lesson, LessonLink } from './types';
import { EXAMS } from './course';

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

export const LESSON_LINKS: LessonLink[] = LESSONS.map(({ id, title }) => ({ id, title }));

export const getLesson = (id: string) => LESSONS.find((l) => String(l.id) === id);

/** Every multiple-choice question an exam can draw from. */
export function examPool(id: ExamId): ExamQuestion[] {
  const { from, to } = EXAMS[id];
  return LESSONS.filter((l) => l.id >= from && l.id <= to).flatMap((l) =>
    l.steps.filter((s): s is ChoiceStep => s.kind === 'choice').map((s) => ({ ...s, from: l.id })),
  );
}
