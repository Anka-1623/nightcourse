'use client';

import { useState } from 'react';
import type { PracticeQuestion } from '@/content/types';
import { MODES, pickPractice, practiceFor, type Mode } from '@/lib/practice';
import { finishPractice } from '@/lib/progress';
import { answersOf, isDone, keyInPool, startDaily, type Session } from '@/lib/session';
import { updateProgress, useProgress } from '@/lib/use-progress';
import { useDict } from './lang';
import { Player } from './player';

type Round = { session: Session; mode: Mode };

const newSeed = () => 1 + Math.floor(Math.random() * 1e6);

export function PracticeView({ pool }: { pool: PracticeQuestion[] }) {
  const { practice: t } = useDict();
  const p = useProgress();
  const [round, setRound] = useState<Round | null>(null);

  function start(mode: Mode) {
    const seed = newSeed();
    setRound({ mode, session: startDaily(pickPractice(mode, pool, p, seed), seed) });
    scrollTo(0, 0);
  }

  if (!round)
    return (
      <section className="course">
        <div className="mod">
          <div>
            <h1>{t.title}</h1>
            <p>{t.intro}</p>
          </div>
          <div className="rows">
            {MODES.map((mode, i) => {
              const n = practiceFor(mode, pool, p).length;
              return (
                <button key={mode} className="opt big" disabled={!n} onClick={() => start(mode)}>
                  <span>{'ABC'[i]}</span>
                  <div>
                    <b>{t.modes[mode].name}</b>
                    <small>{t.modes[mode].text}</small>
                    <small>{n ? t.have(n) : t.empty[mode]}</small>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    );

  const { session, mode } = round;
  function change(next: Session) {
    if (isDone(next) && !isDone(session))
      updateProgress((q) => finishPractice(q, new Date(), answersOf(next, keyInPool)));
    setRound({ mode, session: next });
  }
  const right = session.steps.length - session.failed.length;
  return (
    <Player
      title={t.modes[mode].name}
      time="24:00"
      moonShare={(session.index + 1) / (session.steps.length + 1)}
      keyOf={keyInPool}
      session={session}
      onChange={change}
      end={{
        label: t.back,
        onClick: () => setRound(null),
        content: (
          <>
            <h2 className="score">{t.score(right, session.steps.length)}</h2>
            <p>{session.failed.length ? t.again : t.clean}</p>
          </>
        ),
      }}
    />
  );
}
