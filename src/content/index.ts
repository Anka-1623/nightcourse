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
import c11 from './compact/11-one-row-per-player';
import c12 from './compact/12-keep-it-together';
import c13 from './compact/13-count-without-colliding';
import c14 from './compact/14-loops-that-always-end';
import c15 from './compact/15-set-it-once';
import c16 from './compact/16-divide-without-dividing';
import c17 from './compact/17-before-the-clock-strikes';
import c18 from './compact/18-one-step-at-a-time';
import c19 from './compact/19-take-tokens-pay-them-out';
import c20 from './compact/20-build-with-blocks';
import c21 from './compact/21-break-it-first';
import a01 from './app/01-what-the-compiler-gives-you';
import a02 from './app/02-answer-the-contract';
import a03 from './app/03-test-it-without-a-network';
import a04 from './app/04-meet-the-wallet';
import a05 from './app/05-six-helpers';
import a06 from './app/06-open-the-show';
import a07 from './app/07-buy-enter-read';
import a08 from './app/08-let-someone-else-pay';
import a09 from './app/09-after-the-launch';
import n01 from './ecosystem/01-one-wallet-three-addresses';
import n02 from './ecosystem/02-fill-a-test-wallet';
import n03 from './ecosystem/03-keep-your-dust-alive';
import n04 from './ecosystem/04-which-network-is-this';
import n05 from './ecosystem/05-who-can-see-you';
import n06 from './ecosystem/06-read-the-explorer';
import n07 from './ecosystem/07-who-runs-midnight';
import n08 from './ecosystem/08-stay-safe-ask-well';
import b01 from './basics/01-what-is-crypto';
import b02 from './basics/02-what-is-a-blockchain';
import b03 from './basics/03-what-is-a-wallet';
import b04 from './basics/04-the-words-that-open-everything';
import b05 from './basics/05-send-something';
import b06 from './basics/06-coins-tokens-and-nfts';
import b07 from './basics/07-what-is-a-smart-contract';
import b08 from './basics/08-why-midnight';
import type { Lang } from '../i18n';
import p01 from './project/01-a-vote-without-names';
import p02 from './project/02-a-friends-first-day';
import p03 from './project/03-sell-tickets-without-names';
import p04 from './project/04-put-the-tickets-online';
import { EXAMS, TRACK_IDS, TRACKS, type TrackId } from './course';
import { TR } from './tr';
import { translate } from './translate';
import type { ExamId, ExamQuestion, Lesson, PracticeQuestion } from './types';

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

/** For people who have never held a coin. */
export const BASICS: Lesson[] = [b01, b02, b03, b04, b05, b06, b07, b08];

/** The Compact track. It starts where the clock ends, at midnight. */
export const COMPACT_LESSONS: Lesson[] = [
  c01,
  c02,
  c03,
  c04,
  c05,
  c06,
  c07,
  c08,
  c09,
  c10,
  c11,
  c12,
  c13,
  c14,
  c15,
  c16,
  c17,
  c18,
  c19,
  c20,
  c21,
];

/** Building an app around a contract, in TypeScript. */
export const APP_LESSONS: Lesson[] = [a01, a02, a03, a04, a05, a06, a07, a08, a09];

/** Using Midnight: wallets, networks and staying safe. */
export const ECOSYSTEM_LESSONS: Lesson[] = [n01, n02, n03, n04, n05, n06, n07, n08];

/** A bigger task at the end of a path. */
export const PROJECTS: Lesson[] = [p01, p02, p03, p04];

export const TRACK_LESSONS: Record<TrackId, Lesson[]> = {
  basics: BASICS,
  compact: COMPACT_LESSONS,
  app: APP_LESSONS,
  ecosystem: ECOSYSTEM_LESSONS,
  project: PROJECTS,
};

export const ALL_LESSONS = [
  ...LESSONS,
  ...BASICS,
  ...COMPACT_LESSONS,
  ...APP_LESSONS,
  ...ECOSYSTEM_LESSONS,
  ...PROJECTS,
];

/** One lesson in the given language. */
export function getLesson(lang: Lang, id: number): Lesson | undefined {
  const lesson = ALL_LESSONS.find((l) => l.id === id);
  return lesson && (lang === 'en' ? lesson : translate(lesson, TR[id]));
}

/** The pages of all tracks, as route parameters. */
export const trackParams = () =>
  TRACK_IDS.flatMap((track) =>
    TRACK_LESSONS[track].map((l) => ({ track, n: String(l.id - TRACKS[track].base) })),
  );
export function getTrackLesson(lang: Lang, track: string, n: string): Lesson | undefined {
  const id = TRACK_IDS.find((t) => t === track);
  return id && getLesson(lang, TRACKS[id].base + Number(n));
}

const read = (lang: Lang, lessons: Lesson[]) => lessons.map((l) => getLesson(lang, l.id)!);

/** Every lesson's title, by id. */
export const lessonTitles = (lang: Lang): Record<number, string> =>
  Object.fromEntries(read(lang, ALL_LESSONS).map((l) => [l.id, l.title]));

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

/** Everything the Daily Five can draw from. Questions in a project only make sense there. */
export const dailyPool = (lang: Lang): ExamQuestion[] =>
  read(
    lang,
    ALL_LESSONS.filter((l) => !PROJECTS.includes(l)),
  ).flatMap(questionsOf);

/** Questions of every kind, for practice. */
export const practicePool = (lang: Lang): PracticeQuestion[] =>
  read(lang, ALL_LESSONS).flatMap((l) =>
    l.steps.flatMap((s, i) =>
      s.kind === 'read' ? [] : [{ ...s, from: l.id, key: `${l.id}:${i}` }],
    ),
  );
