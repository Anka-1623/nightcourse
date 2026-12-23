'use client';

import Link from 'next/link';
import {
  COMPACT_COUNT,
  EXAMS,
  examHref,
  hourOf,
  LESSON_COUNT,
  lessonHref,
  MODULES,
  PASS_MARK,
  timeOf,
} from '@/content/course';
import type { ExamId, LessonLink } from '@/content/types';
import { bigTime } from '@/lib/ascii';
import {
  compactDone,
  coreDone,
  currentStreak,
  nextCompact,
  nextLesson,
  playedToday,
} from '@/lib/progress';
import { ACCOUNTS } from '@/lib/site';
import { useProgress } from '@/lib/use-progress';
import { Dial, type DialHour } from './dial';
import { PillLink } from './motion';

type Props = { lessons: LessonLink[]; compact: LessonLink[] };

export function CourseView({ lessons, compact }: Props) {
  const p = useProgress();
  const next = nextLesson(p);
  const done = coreDone(p);
  const started = done > 0;
  const now = new Date();
  const streak = currentStreak(p, now);
  const compactNext = compactDone(p) ? nextCompact(p) : null;
  const titleOf = (id: number) => lessons[id - 1].title;

  const hours: DialHour[] = [
    ...lessons.map((l) => ({
      n: l.id,
      title: l.title,
      href: lessonHref(l.id),
      done: p.done.includes(l.id),
    })),
    {
      n: 24,
      title: EXAMS.e3.title,
      href: examHref('e3'),
      done: (p.exams.e3 ?? 0) >= PASS_MARK,
    },
  ];

  const examRow = (id: ExamId) => (
    <Link key={id} className="row exam" href={examHref(id)}>
      <time>{EXAMS[id].time}</time>
      <span>{EXAMS[id].title}</span>
      <i>{p.exams[id] !== undefined ? `Best ${p.exams[id]}%` : `${EXAMS[id].count} questions`}</i>
    </Link>
  );

  return (
    <>
      <section className="chead">
        <div className="say rise">
          <h1>The course</h1>
          <p>
            {started
              ? `${done} of ${LESSON_COUNT} lessons done.`
              : `${LESSON_COUNT} lessons, one for each hour. Most take a few minutes.`}
          </p>
          <div>
            <PillLink href={next ? lessonHref(next) : examHref('e3')}>
              {next
                ? `${started ? 'Continue' : 'Start'} at ${hourOf(next)}`
                : 'Take the final exam'}
            </PillLink>
          </div>
        </div>
        <Dial hours={hours} current={started ? (next ?? 24) : null} />
      </section>
      <section className="course">
        <div className="mod">
          <h2>Today</h2>
          <div className="rows">
            <Link className="row" href="/daily">
              <time>Daily</time>
              <span>Five questions a day</span>
              <i>
                {playedToday(p, now)
                  ? `${p.daily!.right} of 5 today`
                  : streak
                    ? `Keep your ${streak}-day streak`
                    : 'Ready'}
              </i>
            </Link>
            {ACCOUNTS && (
              <Link className="row" href="/league">
                <time>League</time>
                <span>This week’s table</span>
                <i />
              </Link>
            )}
          </div>
        </div>
        {MODULES.map((m) => (
          <div key={m.title} className="mod">
            <h2>{m.title}</h2>
            <div className="rows">
              {m.lessons.map((n) => (
                <Link key={n} className={`row ${n === next ? 'at' : ''}`} href={lessonHref(n)}>
                  <time>{hourOf(n)}</time>
                  <span>{titleOf(n)}</span>
                  <i>
                    {p.done.includes(n)
                      ? 'Done'
                      : n === next
                        ? started
                          ? 'Continue'
                          : 'Start here'
                        : ''}
                  </i>
                </Link>
              ))}
              {m.exam && examRow(m.exam)}
            </div>
          </div>
        ))}
        <div className="midnight">
          <pre aria-hidden="true">{bigTime(EXAMS.e3.time)}</pre>
          <h2>{EXAMS.e3.title}</h2>
          <PillLink href={examHref('e3')}>
            {p.exams.e3 !== undefined ? `Best ${p.exams.e3}%. Try again` : 'Take the exam'}
          </PillLink>
        </div>
        <div className="mod after">
          <div>
            <h2>After midnight: Compact</h2>
            <p>
              {COMPACT_COUNT} lessons on Midnight’s contract language. Every contract in them passes
              the real compiler.
            </p>
          </div>
          <div className="rows">
            {compact.map((l) => (
              <Link
                key={l.id}
                className={`row ${l.id === compactNext ? 'at' : ''}`}
                href={lessonHref(l.id)}
              >
                <time>{timeOf(l.id)}</time>
                <span>{l.title}</span>
                <i>{p.done.includes(l.id) ? 'Done' : l.id === compactNext ? 'Continue' : ''}</i>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
