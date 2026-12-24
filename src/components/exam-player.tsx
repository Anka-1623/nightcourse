'use client';

import { useState } from 'react';
import { lessonHref, PASS_MARK } from '@/content/course';
import type { Exam, ExamQuestion } from '@/content/types';
import { finishExam } from '@/lib/progress';
import { answersOf, isDone, keyInPool, scoreOf, startExam, type Session } from '@/lib/session';
import { updateProgress, useMounted } from '@/lib/use-progress';
import { Link, useDict } from './lang';
import { Player } from './player';
import { ShareCard } from './share-card';

const MOON = { e1: 0.5, e2: 0.96, e3: 1 };

type Props = { exam: Exam; pool: ExamQuestion[] };

/** Questions are drawn at random, so an exam can only start in the browser. */
export function ExamPlayer(props: Props) {
  return useMounted() ? <RunningExam {...props} /> : <div className="player" />;
}

function RunningExam({ exam, pool }: Props) {
  const { exam: t, exams, nav } = useDict();
  const title = exams[exam.id];
  const [session, setSession] = useState(() =>
    startExam(pool, exam.count, 1 + Math.floor(Math.random() * 1e6)),
  );
  const score = scoreOf(session);

  function change(next: Session) {
    if (isDone(next) && !isDone(session))
      updateProgress((p) =>
        finishExam(p, exam.id, scoreOf(next), new Date(), answersOf(next, keyInPool)),
      );
    setSession(next);
  }

  return (
    <Player
      title={title}
      time={exam.time}
      moonShare={MOON[exam.id]}
      keyOf={keyInPool}
      session={session}
      onChange={change}
      end={{
        label: nav.back,
        href: '/course',
        content: (
          <>
            <h2 className="score">{score}%</h2>
            <p>{score < PASS_MARK ? t.failed(PASS_MARK) : exam.id === 'e3' ? t.final : t.passed}</p>
            {score >= PASS_MARK && (
              <ShareCard
                card={{
                  time: exam.time,
                  moonShare: MOON[exam.id],
                  title,
                  line: t.cardLine(score),
                }}
                post={t.post(title, score)}
                path={`/card/${exam.id}`}
              />
            )}
            {session.missed.map((q) => (
              <div key={q.prompt} className="miss">
                <b>{q.prompt}</b>
                <span>
                  {q.options[0]}. <Link href={lessonHref(q.from)}>{t.lesson(q.from)}</Link>
                </span>
              </div>
            ))}
          </>
        ),
      }}
    />
  );
}
