'use client';

import { useState } from 'react';
import type { ExamQuestion } from '@/content/types';
import { DAILY_SIZE, daySeed, pickDaily } from '@/lib/daily';
import { currentStreak, dayKey, finishDaily, playedToday, type Progress } from '@/lib/progress';
import { answersOf, isDone, keyInPool, startDaily, type Session } from '@/lib/session';
import { updateProgress, useMounted, useProgress } from '@/lib/use-progress';
import { Played } from './countdown';
import { useDict, useLang } from './lang';
import { Player } from './player';
import { ReminderSwitch } from './reminder';
import { ShareCard } from './share-card';

type Props = { pool: ExamQuestion[] };

function nextLocalDay() {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
}

/** The questions depend on your date and progress, so they are picked in the browser. */
export function DailyPlayer(props: Props) {
  return useMounted() ? <Today {...props} /> : <div className="player" />;
}

function Today({ pool }: Props) {
  const { daily: t, nav } = useDict();
  const p = useProgress();
  const [session, setSession] = useState<Session | null>(() => {
    const now = new Date();
    if (playedToday(p, now)) return null;
    const day = dayKey(now);
    return startDaily(pickDaily(pool, p, day), daySeed(day));
  });

  if (!session)
    return (
      <Played title={t.countdown} next={nextLocalDay} link={{ label: nav.back, href: '/course' }}>
        <Result p={p} />
      </Played>
    );

  function change(next: Session) {
    if (isDone(next) && !isDone(session!))
      updateProgress((q) => finishDaily(q, next.earned, new Date(), answersOf(next, keyInPool)));
    setSession(next);
  }

  return (
    <Player
      title={t.title}
      time="00:00"
      moonShare={(session.index + 1) / (DAILY_SIZE + 1)}
      keyOf={keyInPool}
      session={session}
      onChange={change}
      end={{ label: nav.back, href: '/course', content: <Result p={p} /> }}
    />
  );
}

function Result({ p }: { p: Progress }) {
  const t = useDict().daily;
  const streak = currentStreak(p, new Date());
  const { right, xp } = p.daily ?? { right: 0, xp: 0 };
  return (
    <>
      <h2 className="score">{t.score(right, DAILY_SIZE)}</h2>
      <p>
        {t.result(xp, streak)} {right < DAILY_SIZE && t.comeBack}
      </p>
      <Week p={p} />
      <p className="src">{p.freezes ? t.freezes(p.freezes) : t.noFreeze}</p>
      <ReminderSwitch />
      <ShareCard
        card={{
          time: '00:00',
          moonShare: Math.max(0.08, right / DAILY_SIZE),
          title: t.cardTitle(right, DAILY_SIZE),
          line: t.cardLine(streak),
        }}
        post={t.post(right, DAILY_SIZE, streak)}
        path="/daily"
      />
    </>
  );
}

function Week({ p }: { p: Progress }) {
  const t = useDict().daily;
  const lang = useLang();
  const now = new Date();
  const days = Array.from({ length: 7 }, (_, i) => {
    const date = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i - 6);
    return {
      name: date.toLocaleDateString(lang, { weekday: 'short' }),
      on: p.days.includes(dayKey(date)),
    };
  });
  return (
    <ul className="week">
      {days.map((d) => (
        <li key={d.name} className={d.on ? 'on' : ''}>
          <pre aria-hidden="true">{d.on ? '####\n####' : '....\n....'}</pre>
          {d.name}
          <span className="sr">{d.on ? t.dayDone : t.dayMissed}</span>
        </li>
      ))}
    </ul>
  );
}
