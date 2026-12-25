'use client';

import { bigTime } from '@/lib/ascii';
import { BADGES, hasBadge, type BadgeId, type Feats } from '@/lib/badges';
import { EXAMS, LESSON_COUNT, TRACKS } from '@/content/course';
import { EXAM_IDS } from '@/content/types';
import { dayKey } from '@/lib/progress';
import { useMounted } from '@/lib/use-progress';
import { useDict, useLang } from './lang';

export function Face({ face }: { face: string }) {
  return (
    <pre className="face" aria-hidden="true">
      {bigTime(face)}
    </pre>
  );
}

type WallProps = {
  feats: Feats;
  pins?: BadgeId[];
  /** Turns earned badges into buttons that pin them. */
  onPin?: (id: BadgeId) => void;
};

export function BadgeWall({ feats, pins = [], onPin }: WallProps) {
  const t = useDict().profile;
  return (
    <ul className="badges">
      {BADGES.map((b) => {
        const earned = hasBadge(feats, b.id);
        const on = pins.includes(b.id);
        const { name, how } = t.badges[b.id];
        const body = (
          <>
            <Face face={b.face} />
            <b>{name}</b>
            <small>
              {earned
                ? onPin && (on ? t.pinnedNote : t.pin)
                : `${how} ${Math.min(b.have(feats), b.need)}/${b.need}`}
            </small>
          </>
        );
        return (
          <li key={b.id} className={earned ? 'got' : ''}>
            {earned && onPin ? (
              <button aria-pressed={on} onClick={() => onPin(b.id)}>
                {body}
              </button>
            ) : (
              <div>{body}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export function FeatRows({ feats }: { feats: Feats }) {
  const { profile: t, exams, stats, course } = useDict();
  const rows: [string, string][] = [
    [t.lessons, `${feats.lessons} / ${LESSON_COUNT}`],
    [t.basicsLessons, `${feats.basics} / ${TRACKS.basics.count}`],
    [t.compactLessons, `${feats.compact} / ${TRACKS.compact.count}`],
    [t.appLessons, `${feats.app} / ${TRACKS.app.count}`],
    [t.ecosystemLessons, `${feats.ecosystem} / ${TRACKS.ecosystem.count}`],
    [t.projects, `${feats.projects} / ${TRACKS.project.count}`],
    [t.dailies, String(feats.dailies)],
    [t.best, stats.streak(feats.best)],
    ...EXAM_IDS.map((id): [string, string] => {
      const score = feats.exams[id];
      return [exams[id], score ? course.best(score) : t.notTaken(EXAMS[id].time)];
    }),
  ];
  return (
    <div className="rows">
      {rows.map(([name, value]) => (
        <div key={name} className="row flat feat">
          <span>{name}</span>
          <i>{value}</i>
        </div>
      ))}
    </div>
  );
}

const WEEKS = 12;

/** The last twelve weeks, Monday first. */
export function Activity({ days }: { days: string[] }) {
  const t = useDict().profile;
  const lang = useLang();
  const mounted = useMounted();
  if (!mounted) return <pre className="activity" />;
  const now = new Date();
  const back = ((now.getDay() + 6) % 7) + (WEEKS - 1) * 7;
  const cell = (week: number, day: number) => {
    const offset = week * 7 + day - back;
    if (offset > 0) return '   ';
    return days.includes(dayKey(now, offset)) ? <b key={week}>## </b> : '.. ';
  };
  const count = days.filter((d) => d >= dayKey(now, -back)).length;
  return (
    <>
      <pre className="activity" role="img" aria-label={t.activeDays(count, WEEKS)}>
        {Array.from({ length: 7 }, (_, day) => (
          <span key={day}>
            {new Date(2024, 0, 1 + day)
              .toLocaleDateString(lang, { weekday: 'short' })
              .slice(0, 3)
              .padEnd(5)}
            {Array.from({ length: WEEKS }, (_, week) => cell(week, day))}
            {'\n'}
          </span>
        ))}
      </pre>
      <p className="note">{t.activeDays(count, WEEKS)}</p>
    </>
  );
}
