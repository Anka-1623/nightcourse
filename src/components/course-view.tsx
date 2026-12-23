'use client';

import Link from 'next/link';
import {
  EXAMS,
  examHref,
  hourOf,
  LESSON_COUNT,
  lessonHref,
  MODULES,
  PASS_MARK,
} from '@/content/course';
import type { ExamId, LessonLink } from '@/content/types';
import { bigTime } from '@/lib/ascii';
import { nextLesson } from '@/lib/progress';
import { useProgress } from '@/lib/use-progress';
import { Dial, type DialHour } from './dial';
import { PillLink } from './motion';

export function CourseView({ lessons }: { lessons: LessonLink[] }) {
  const p = useProgress();
  const next = nextLesson(p);
  const started = p.done.length > 0;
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
              ? `${p.done.length} of ${LESSON_COUNT} lessons done.`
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
      </section>
    </>
  );
}
