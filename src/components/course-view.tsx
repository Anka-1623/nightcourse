'use client';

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
import { Link, useDict } from './lang';
import { PillLink } from './motion';

type Props = { lessons: LessonLink[]; compact: LessonLink[] };

export function CourseView({ lessons, compact }: Props) {
  const { course: t, nav, home, player, exams, modules: names } = useDict();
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
      title: exams.e3,
      href: examHref('e3'),
      done: (p.exams.e3 ?? 0) >= PASS_MARK,
    },
  ];

  const examRow = (id: ExamId) => (
    <Link key={id} className="row exam" href={examHref(id)}>
      <time>{EXAMS[id].time}</time>
      <span>{exams[id]}</span>
      <i>{p.exams[id] !== undefined ? t.best(p.exams[id]) : t.questions(EXAMS[id].count)}</i>
    </Link>
  );

  return (
    <>
      <section className="chead">
        <div className="say rise">
          <h1>{t.title}</h1>
          <p>{started ? t.progress(done, LESSON_COUNT) : t.intro(LESSON_COUNT)}</p>
          <div>
            <PillLink href={next ? lessonHref(next) : examHref('e3')}>
              {next ? (started ? home.continueAt : t.startAt)(hourOf(next)) : nav.finalExam}
            </PillLink>
          </div>
        </div>
        <Dial hours={hours} current={started ? (next ?? 24) : null} />
      </section>
      <section className="course">
        <div className="mod">
          <h2>{t.today}</h2>
          <div className="rows">
            <Link className="row" href="/daily">
              <time>{nav.daily}</time>
              <span>{t.dailyRow}</span>
              <i>
                {playedToday(p, now)
                  ? t.dailyDone(p.daily!.right)
                  : streak
                    ? t.keepStreak(streak)
                    : t.ready}
              </i>
            </Link>
            {ACCOUNTS && (
              <Link className="row" href="/league">
                <time>{nav.league}</time>
                <span>{t.leagueRow}</span>
                <i />
              </Link>
            )}
          </div>
        </div>
        {MODULES.map((m, i) => (
          <div key={i} className="mod">
            <h2>{names[i]}</h2>
            <div className="rows">
              {m.lessons.map((n) => (
                <Link key={n} className={`row ${n === next ? 'at' : ''}`} href={lessonHref(n)}>
                  <time>{hourOf(n)}</time>
                  <span>{titleOf(n)}</span>
                  <i>
                    {p.done.includes(n)
                      ? t.done
                      : n === next
                        ? started
                          ? player.continue
                          : t.startHere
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
          <h2>{exams.e3}</h2>
          <PillLink href={examHref('e3')}>
            {p.exams.e3 !== undefined ? t.again(p.exams.e3) : t.takeExam}
          </PillLink>
        </div>
        <div className="mod after">
          <div>
            <h2>{t.compactTitle}</h2>
            <p>{t.compactText(COMPACT_COUNT)}</p>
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
                <i>
                  {p.done.includes(l.id) ? t.done : l.id === compactNext ? player.continue : ''}
                </i>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
