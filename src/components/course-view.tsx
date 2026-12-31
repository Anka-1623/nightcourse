'use client';

import { Fragment } from 'react';
import {
  CORE_IDS,
  EXAMS,
  examHref,
  LESSON_COUNT,
  lessonHref,
  MODULES,
  PASS_MARK,
  timeOf,
  TRACK_IDS,
  trackIds,
  type TrackId,
} from '@/content/course';
import type { LabId } from '@/content/labs';
import type { ExamId } from '@/content/types';
import { bigTime } from '@/lib/ascii';
import { currentStreak, nextLesson, pathDone, pathOf, playedToday } from '@/lib/progress';
import { utcDay } from '@/lib/question';
import { ACCOUNTS } from '@/lib/site';
import { useProgress } from '@/lib/use-progress';
import { Dial, type DialHour } from './dial';
import { Jump } from './jump';
import { LabRows } from './lab-rows';
import { Link, useDict } from './lang';
import { NextLink } from './next-link';
import { PillLink } from './motion';
import { PathPart } from './path-part';

type Props = { titles: Record<number, string>; labs: Record<LabId, string> };

export function CourseView({ titles, labs }: Props) {
  const { course: t, start, nav, player, exams, lab, modules: names } = useDict();
  const p = useProgress();
  const next = nextLesson(p);
  const total = pathOf(p).length;
  const done = pathDone(p);
  const started = p.done.length > 0;
  const now = new Date();
  const streak = currentStreak(p, now);
  /* on the dial, everything after the core lessons is midnight */
  const hour = next && next <= LESSON_COUNT ? next : 24;

  const hours: DialHour[] = [
    ...CORE_IDS.map((n) => ({
      n,
      title: titles[n],
      href: lessonHref(n),
      done: p.done.includes(n),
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

  const lessonRow = (n: number) => (
    <Link key={n} className={`row ${n === next ? 'at' : ''}`} href={lessonHref(n)}>
      <time>{timeOf(n)}</time>
      <span>{titles[n]}</span>
      <i>
        {p.done.includes(n) ? t.done : n === next ? (started ? player.continue : t.startHere) : ''}
      </i>
    </Link>
  );

  const trackPart = (id: TrackId) => (
    <Fragment key={id}>
      <div className="mod" id={id}>
        <div>
          <h2>{t.tracks[id].title}</h2>
          <p>{t.tracks[id].text(trackIds(id).length)}</p>
        </div>
        <div className="rows">{trackIds(id).map(lessonRow)}</div>
      </div>
      {id === 'compact' && (
        <div className="mod" id="lab">
          <div>
            <h2>{lab.title}</h2>
            <p>{t.labsText}</p>
          </div>
          <LabRows titles={labs} />
        </div>
      )}
    </Fragment>
  );

  return (
    <>
      <section className="chead">
        <div className="say rise">
          <h1>{t.title}</h1>
          <p>
            {done
              ? t.progress(done, total)
              : p.path
                ? start.ready(total, 0)
                : t.intro(LESSON_COUNT)}
          </p>
          <div>
            <NextLink />
          </div>
        </div>
        <Dial hours={hours} current={started || p.path ? hour : null} />
      </section>
      <section className="course">
        <Jump
          sections={[
            ['today', t.jump.today],
            ['basics', t.jump.basics],
            ['core', t.jump.core],
            ...TRACK_IDS.filter((id) => id !== 'basics').flatMap((id): [string, string][] =>
              id === 'compact'
                ? [
                    [id, t.jump[id]],
                    ['lab', nav.lab],
                  ]
                : [[id, t.jump[id]]],
            ),
          ]}
        />
        <PathPart titles={titles} />
        <div className="mod" id="today">
          <h2>{t.today}</h2>
          <div className="rows">
            <Link className="row named" href="/daily">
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
            <Link className="row named" href="/question">
              <time>{nav.question}</time>
              <span>{t.questionRow}</span>
              <i>{p.asked?.day === utcDay(now) ? t.answered : t.ready}</i>
            </Link>
            <Link className="row named" href="/practice">
              <time>{nav.practice}</time>
              <span>{t.practiceRow}</span>
              <i>{t.toPractise(p.missed.length)}</i>
            </Link>
            {ACCOUNTS && (
              <Link className="row named" href="/league">
                <time>{nav.league}</time>
                <span>{t.leagueRow}</span>
                <i />
              </Link>
            )}
            {ACCOUNTS && (
              <Link className="row named" href="/workshop">
                <time>{nav.workshop}</time>
                <span>{t.workshopRow}</span>
                <i />
              </Link>
            )}
          </div>
        </div>
        {trackPart('basics')}
        {MODULES.map((m, i) => (
          <div key={i} className="mod" id={i ? undefined : 'core'}>
            <h2>{names[i]}</h2>
            <div className="rows">
              {m.lessons.map(lessonRow)}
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
        {TRACK_IDS.filter((id) => id !== 'basics').map(trackPart)}
      </section>
    </>
  );
}
