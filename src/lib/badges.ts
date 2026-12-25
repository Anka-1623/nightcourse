import {
  COMPACT_READING,
  COMPACT_WRITING,
  EXAMS,
  LESSON_COUNT,
  PASS_MARK,
  timeOf,
  trackEnd,
  trackIds,
  TRACKS,
} from '../content/course';
import type { ExamId } from '../content/types';
import { coreDone, trackDone, type Progress } from './progress';

/** What badges are based on. Comes from your own progress or from someone's open profile. */
export type Feats = {
  lessons: number;
  basics: number;
  compact: number;
  app: number;
  ecosystem: number;
  projects: number;
  /** Daily Fives played, and those with every answer right. */
  dailies: number;
  perfects: number;
  /** Longest streak. */
  best: number;
  exams: Partial<Record<ExamId, number>>;
};

export const featsOf = (p: Progress): Feats => ({
  lessons: coreDone(p),
  basics: trackDone(p, 'basics'),
  compact: trackDone(p, 'compact'),
  app: trackDone(p, 'app'),
  ecosystem: trackDone(p, 'ecosystem'),
  projects: trackDone(p, 'project'),
  dailies: p.dailies,
  perfects: p.perfects,
  best: p.best,
  exams: p.exams,
});

/** Each badge is a time or a number on the clock. Names are in `src/i18n`, ids also in the database. */
export const BADGES = [
  {
    id: 'first',
    face: '01:00',
    need: 1,
    have: (f: Feats) => f.lessons + f.basics + f.compact + f.app + f.ecosystem,
  },
  {
    id: 'starter',
    face: trackEnd('basics'),
    need: TRACKS.basics.count,
    have: (f: Feats) => f.basics,
  },
  { id: 'noon', face: '12:00', need: 12, have: (f: Feats) => f.lessons },
  { id: 'midnight', face: '23:00', need: LESSON_COUNT, have: (f: Feats) => f.lessons },
  {
    id: 'compact',
    face: trackEnd('compact', COMPACT_READING),
    need: COMPACT_READING,
    have: (f: Feats) => f.compact,
  },
  {
    id: 'writer',
    face: trackEnd('compact', COMPACT_WRITING),
    need: COMPACT_WRITING,
    have: (f: Feats) => f.compact,
  },
  { id: 'builder', face: trackEnd('app'), need: TRACKS.app.count, have: (f: Feats) => f.app },
  {
    id: 'local',
    face: trackEnd('ecosystem'),
    need: TRACKS.ecosystem.count,
    have: (f: Feats) => f.ecosystem,
  },
  { id: 'maker', face: timeOf(trackIds('project')[0]), need: 1, have: (f: Feats) => f.projects },
  { id: 'e1', face: EXAMS.e1.time, need: PASS_MARK, have: (f: Feats) => f.exams.e1 ?? 0 },
  { id: 'e2', face: EXAMS.e2.time, need: PASS_MARK, have: (f: Feats) => f.exams.e2 ?? 0 },
  { id: 'e3', face: EXAMS.e3.time, need: PASS_MARK, have: (f: Feats) => f.exams.e3 ?? 0 },
  {
    id: 'flawless',
    face: '100',
    need: 100,
    have: (f: Feats) => Math.max(0, ...Object.values(f.exams)),
  },
  { id: 'week', face: '7', need: 7, have: (f: Feats) => f.best },
  { id: 'month', face: '30', need: 30, have: (f: Feats) => f.best },
  { id: 'regular', face: '10', need: 10, have: (f: Feats) => f.dailies },
  { id: 'five', face: '5', need: 1, have: (f: Feats) => f.perfects },
] as const;

export type Badge = (typeof BADGES)[number];
export type BadgeId = Badge['id'];
export const MAX_PINS = 3;

export const hasBadge = (f: Feats, id: BadgeId) => {
  const b = BADGES.find((x) => x.id === id)!;
  return b.have(f) >= b.need;
};
export const earnedBadges = (f: Feats) => BADGES.filter((b) => b.have(f) >= b.need);

/** Pinned badges that were really earned, in the order they were pinned. */
export const pinned = (f: Feats, pins: string[]) =>
  pins.flatMap((id) => earnedBadges(f).filter((b) => b.id === id)).slice(0, MAX_PINS);

export function togglePin(pins: BadgeId[], id: BadgeId): BadgeId[] {
  if (pins.includes(id)) return pins.filter((x) => x !== id);
  return pins.length < MAX_PINS ? [...pins, id] : pins;
}
