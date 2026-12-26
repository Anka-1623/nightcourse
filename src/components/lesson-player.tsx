'use client';

import { useEffect, useState } from 'react';
import { projectCard } from '@/content/cards';
import { labHref, labOf } from '@/content/labs';
import {
  CORE_IDS,
  examHref,
  lessonHref,
  MODULES,
  timeOf,
  trackEnd,
  trackIds,
  trackOf,
  TRACKS,
} from '@/content/course';
import type { Lesson, Step } from '@/content/types';
import type { Dict } from '@/i18n';
import { count } from '@/lib/api';
import { finishLesson, firstOpen, pathOf, trackDone, type Progress } from '@/lib/progress';
import { answersOf, isDone, startLesson, type Session } from '@/lib/session';
import { getProgress, updateProgress, useProgress } from '@/lib/use-progress';
import { countForTeam } from '@/lib/workshop';
import { Link, useDict } from './lang';
import { CopyButton } from './copy-button';
import { afterPath } from './next-link';
import { Player } from './player';
import { ShareCard } from './share-card';

const EXAMPLE = 'https://github.com/Anka-1623/nightcourse/tree/main/examples/ticket-app';

/** Along the path. A lesson from outside it leads on through its own part of the course. */
function whereNext(p: Progress, id: number, words: Dict) {
  const { lesson: t, nav } = words;
  const track = trackOf(id);
  const path = pathOf(p);
  const onPath = path.includes(id);

  /* after the last lesson of a module comes its practice exam, unless it was already taken */
  const mod = MODULES.find((m) => m.lessons.at(-1) === id);
  const wholeModule = mod?.lessons.every((n) => path.includes(n)) || !onPath;
  if (mod?.exam && wholeModule && p.exams[mod.exam] === undefined)
    return { label: t.practiceExam, href: examHref(mod.exam) };

  const next = firstOpen(onPath ? path : track ? trackIds(track) : CORE_IDS, p, id);
  if (next) return { label: t.onTo(timeOf(next)), href: lessonHref(next) };
  if (onPath) return afterPath(p.path?.goal ?? null, words);
  return track
    ? { label: nav.back, href: '/course' }
    : { label: nav.finalExam, href: examHref('e3') };
}

export function LessonPlayer({ lesson }: { lesson: Lesson }) {
  const words = useDict();
  const t = words.lesson;
  const progress = useProgress();
  const [session, setSession] = useState(() => startLesson(lesson.steps));

  /** XP this run added: nothing if the lesson was already done. */
  const [gained, setGained] = useState(0);
  const track = trackOf(lesson.id);
  const compact = track === 'compact';
  const lab = labOf(lesson.id);
  const project = track === 'project' && words.projects[trackIds('project').indexOf(lesson.id)];
  const keyOf = (_: Step, i: number) => `${lesson.id}:${i}`;

  /* totals for the numbers page. A lesson that is already done doesn't count again */
  useEffect(() => {
    if (!getProgress().done.includes(lesson.id)) count(`start:${lesson.id}`);
  }, [lesson.id]);

  function change(next: Session) {
    if (isDone(next) && !isDone(session)) {
      if (!progress.done.includes(lesson.id)) {
        count(`done:${lesson.id}`);
        countForTeam();
      }
      setGained(progress.done.includes(lesson.id) ? 0 : next.earned);
      const answers = answersOf(next, (step, i) => (step.kind === 'read' ? null : keyOf(step, i)));
      updateProgress((p) => finishLesson(p, lesson.id, next.earned, new Date(), answers));
    }
    setSession(next);
  }

  return (
    <Player
      title={lesson.title}
      time={timeOf(lesson.id)}
      moonShare={track ? 1 : lesson.id / 24}
      keyOf={keyOf}
      session={session}
      onChange={change}
      end={{
        ...whereNext(progress, lesson.id, words),
        content: (
          <>
            <h2 className="score">{gained ? `+${gained} XP` : t.done}</h2>
            <p>{lesson.summary}</p>
            {!gained && <p>{t.practice}</p>}
            {lab && (
              <p>
                <Link href={labHref(lab)}>{words.lab.link}</Link>
              </p>
            )}
            {lesson.result && (
              <>
                <h3>{lesson.resultIs === 'app' ? t.app : t.contract}</h3>
                <p>{lesson.resultIs === 'app' ? t.appNote(EXAMPLE) : t.contractNote}</p>
                <pre className="codebox whole">{lesson.result}</pre>
                <CopyButton label={t.copyCode} text={() => lesson.result!} />
              </>
            )}
            {project && (
              <ShareCard
                card={{
                  time: timeOf(lesson.id),
                  moonShare: 1,
                  title: project.card,
                  line: project.line,
                }}
                post={project.post}
                path={`/card/${projectCard(lesson.id)}`}
              />
            )}
            {compact && gained > 0 && trackDone(progress, 'compact') === TRACKS.compact.count && (
              <ShareCard
                card={{
                  time: trackEnd('compact'),
                  moonShare: 1,
                  title: t.card,
                  line: t.cardLine(TRACKS.compact.count),
                }}
                post={t.post}
                path="/card/compact"
              />
            )}
            <p className="src">
              {lesson.docs ? (
                <a href={lesson.docs}>{t.docs}</a>
              ) : (
                <a href={`https://midnightlife.net/learn/${lesson.id}`}>{t.full}</a>
              )}
            </p>
          </>
        ),
      }}
    />
  );
}
