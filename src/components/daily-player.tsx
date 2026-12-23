'use client';

import { useEffect, useState } from 'react';
import type { ExamQuestion } from '@/content/types';
import { bigTime } from '@/lib/ascii';
import { DAILY_SIZE, daySeed, pickDaily } from '@/lib/daily';
import { currentStreak, dayKey, finishDaily, playedToday, type Progress } from '@/lib/progress';
import { answersOf, isDone, keyInPool, startDaily, type Session } from '@/lib/session';
import { updateProgress, useMounted, useProgress } from '@/lib/use-progress';
import { PillLink } from './motion';
import { Player } from './player';
import { ShareCard } from './share-card';

type Props = { pool: ExamQuestion[] };

/** The questions depend on your date and progress, so they are picked in the browser. */
export function DailyPlayer(props: Props) {
  return useMounted() ? <Today {...props} /> : <div className="player" />;
}

function Today({ pool }: Props) {
  const p = useProgress();
  const [session, setSession] = useState<Session | null>(() => {
    const now = new Date();
    if (playedToday(p, now)) return null;
    const day = dayKey(now);
    return startDaily(pickDaily(pool, p, day), daySeed(day));
  });

  if (!session) return <Played p={p} />;

  function change(next: Session) {
    if (isDone(next) && !isDone(session!))
      updateProgress((q) => finishDaily(q, next.earned, new Date(), answersOf(next, keyInPool)));
    setSession(next);
  }

  return (
    <Player
      title="Daily Five"
      time="00:00"
      moonShare={(session.index + 1) / (DAILY_SIZE + 1)}
      session={session}
      onChange={change}
      end={{ label: 'Back to the course', href: '/course', content: <Result p={p} /> }}
    />
  );
}

function Result({ p }: { p: Progress }) {
  const streak = currentStreak(p, new Date());
  const { right, xp } = p.daily ?? { right: 0, xp: 0 };
  const days = `${streak} day${streak === 1 ? '' : 's'}`;
  return (
    <>
      <h2 className="score">
        {right} of {DAILY_SIZE}
      </h2>
      <p>
        +{xp} XP. Your streak is {days}.{' '}
        {right < DAILY_SIZE && 'The ones you missed will come back.'}
      </p>
      <Week p={p} />
      <p className="src">
        {p.freezes
          ? `You have ${p.freezes} streak freeze${p.freezes > 1 ? 's' : ''}. Each one covers a missed day.`
          : 'Every seventh day in a row earns a streak freeze, which covers a missed day.'}
      </p>
      <ShareCard
        card={{
          time: '00:00',
          moonShare: Math.max(0.08, right / DAILY_SIZE),
          title: `Daily Five: ${right} of ${DAILY_SIZE}`,
          line: `${days} in a row`,
        }}
        post={`Daily Five on Nightcourse: ${right} of ${DAILY_SIZE}. Streak: ${days}.`}
        path="/daily"
      />
    </>
  );
}

function Week({ p }: { p: Progress }) {
  const now = new Date();
  const days = Array.from({ length: 7 }, (_, i) => {
    const date = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i - 6);
    return {
      name: date.toLocaleDateString('en', { weekday: 'short' }),
      on: p.days.includes(dayKey(date)),
    };
  });
  return (
    <ul className="week">
      {days.map((d) => (
        <li key={d.name} className={d.on ? 'on' : ''}>
          <pre aria-hidden="true">{d.on ? '####\n####' : '....\n....'}</pre>
          {d.name}
          <span className="sr">{d.on ? ', done' : ', not done'}</span>
        </li>
      ))}
    </ul>
  );
}

function Played({ p }: { p: Progress }) {
  return (
    <div className="player">
      <section className="side countdown">
        <Countdown />
      </section>
      <section className="work">
        <div className="stage">
          <Result p={p} />
        </div>
        <div className="act btns">
          <PillLink className="go" href="/course">
            Back to the course
          </PillLink>
        </div>
      </section>
    </div>
  );
}

function untilMidnight() {
  const now = new Date();
  const end = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  const minutes = Math.ceil((end.getTime() - now.getTime()) / 60_000);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${pad(Math.floor(minutes / 60))}:${pad(minutes % 60)}`;
}

function Countdown() {
  const [left, setLeft] = useState(untilMidnight);
  useEffect(() => {
    const t = setInterval(() => setLeft(untilMidnight()), 5000);
    return () => clearInterval(t);
  }, []);
  return (
    <>
      <h1>New questions in</h1>
      <pre role="img" aria-label={`${left} hours`}>
        {bigTime(left)}
      </pre>
    </>
  );
}
