'use client';

import { useState } from 'react';
import {
  COMPACT_BASE,
  COMPACT_COUNT,
  examHref,
  hourOf,
  isCompact,
  lessonHref,
  MODULES,
  timeOf,
} from '@/content/course';
import type { Lesson } from '@/content/types';
import type { Dict } from '@/i18n';
import { compactDone, finishLesson, nextCompact, nextLesson, type Progress } from '@/lib/progress';
import { answersOf, isDone, startLesson, type Session } from '@/lib/session';
import { updateProgress, useProgress } from '@/lib/use-progress';
import { useDict } from './lang';
import { Player } from './player';
import { ShareCard } from './share-card';

/** After the last lesson of a module comes its practice exam, unless it was already taken. */
function whereNext(p: Progress, id: number, { lesson: t, nav }: Dict) {
  if (isCompact(id)) {
    const next = nextCompact(p, id);
    return next
      ? { label: t.onTo(timeOf(next)), href: lessonHref(next) }
      : { label: nav.back, href: '/course' };
  }
  const mod = MODULES.find((m) => m.lessons.includes(id))!;
  if (mod.exam && mod.lessons.at(-1) === id && p.exams[mod.exam] === undefined)
    return { label: t.practiceExam, href: examHref(mod.exam) };
  const next = nextLesson(p, id);
  return next
    ? { label: t.onTo(hourOf(next)), href: lessonHref(next) }
    : { label: nav.finalExam, href: examHref('e3') };
}

export function LessonPlayer({ lesson }: { lesson: Lesson }) {
  const words = useDict();
  const t = words.lesson;
  const progress = useProgress();
  const [session, setSession] = useState(() => startLesson(lesson.steps));

  /** XP this run added: nothing if the lesson was already done. */
  const [gained, setGained] = useState(0);
  const compact = isCompact(lesson.id);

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
      moonShare={compact ? 1 : lesson.id / 24}
      session={session}
      onChange={change}
      end={{
        ...whereNext(progress, lesson.id, words),
        content: (
          <>
            <h2 className="score">{gained ? `+${gained} XP` : t.done}</h2>
            <p>{lesson.summary}</p>
            {!gained && <p>{t.practice}</p>}
            {compact && gained > 0 && compactDone(progress) === COMPACT_COUNT && (
              <ShareCard
                card={{
                  time: timeOf(COMPACT_BASE + COMPACT_COUNT),
                  moonShare: 1,
                  title: t.card,
                  line: t.cardLine(COMPACT_COUNT),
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
