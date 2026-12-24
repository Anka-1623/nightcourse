'use client';

import { useState } from 'react';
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
import type { Lesson } from '@/content/types';
import type { Dict } from '@/i18n';
import { finishLesson, firstOpen, pathOf, trackDone, type Progress } from '@/lib/progress';
import { answersOf, isDone, startLesson, type Session } from '@/lib/session';
import { updateProgress, useProgress } from '@/lib/use-progress';
import { useDict } from './lang';
import { afterPath } from './next-link';
import { Player } from './player';
import { ShareCard } from './share-card';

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

  function change(next: Session) {
    if (isDone(next) && !isDone(session)) {
      setGained(progress.done.includes(lesson.id) ? 0 : next.earned);
      const answers = answersOf(next, (step, i) =>
        step.kind === 'choice' ? `${lesson.id}:${i}` : null,
      );
      updateProgress((p) => finishLesson(p, lesson.id, next.earned, new Date(), answers));
    }
    setSession(next);
  }

  return (
    <Player
      title={lesson.title}
      time={timeOf(lesson.id)}
      moonShare={track ? 1 : lesson.id / 24}
      session={session}
      onChange={change}
      end={{
        ...whereNext(progress, lesson.id, words),
        content: (
          <>
            <h2 className="score">{gained ? `+${gained} XP` : t.done}</h2>
            <p>{lesson.summary}</p>
            {!gained && <p>{t.practice}</p>}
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
