'use client';

import Link from 'next/link';
import { useState } from 'react';
import { lessonHref, PASS_MARK } from '@/content/course';
import type { Exam, ExamQuestion } from '@/content/types';
import { finishExam } from '@/lib/progress';
import { answersOf, isDone, keyInPool, scoreOf, startExam, type Session } from '@/lib/session';
import { updateProgress, useMounted } from '@/lib/use-progress';
import { Player } from './player';
import { ShareCard } from './share-card';

const MOON = { e1: 0.5, e2: 0.96, e3: 1 };

type Props = { exam: Exam; pool: ExamQuestion[] };

/** Questions are drawn at random, so an exam can only start in the browser. */
export function ExamPlayer(props: Props) {
  return useMounted() ? <RunningExam {...props} /> : <div className="player" />;
}

function RunningExam({ exam, pool }: Props) {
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
      title={exam.title}
      time={exam.time}
      moonShare={MOON[exam.id]}
      session={session}
      onChange={change}
      end={{
        label: 'Back to the course',
        href: '/course',
        content: (
          <>
            <h2 className="score">{score}%</h2>
            <p>
              {score < PASS_MARK
                ? `You need ${PASS_MARK}% to pass. Review these and try again.`
                : exam.id === 'e3'
                  ? 'It’s midnight. You passed the final.'
                  : 'You passed.'}
            </p>
            {score >= PASS_MARK && (
              <ShareCard
                card={{
                  time: exam.time,
                  moonShare: MOON[exam.id],
                  title: exam.title,
                  line: `Passed with ${score}%`,
                }}
                post={`I passed the ${exam.title} on Nightcourse with ${score}%.`}
                path={`/card/${exam.id}`}
              />
            )}
            {session.missed.map((q) => (
              <div key={q.prompt} className="miss">
                <b>{q.prompt}</b>
                <span>
                  {q.options[0]}. <Link href={lessonHref(q.from)}>Lesson {q.from}</Link>
                </span>
              </div>
            ))}
          </>
        ),
      }}
    />
  );
}
