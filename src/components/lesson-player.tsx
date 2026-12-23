'use client';

import { useState } from 'react';
import { examHref, hourOf, lessonHref, MODULES } from '@/content/course';
import type { Lesson } from '@/content/types';
import { finishLesson, nextLesson, type Progress } from '@/lib/progress';
import { isDone, startLesson, type Session } from '@/lib/session';
import { updateProgress, useProgress } from '@/lib/use-progress';
import { Player } from './player';

/** After the last lesson of a module comes its practice exam, unless it was already taken. */
function whereNext(p: Progress, id: number) {
  const mod = MODULES.find((m) => m.lessons.includes(id))!;
  if (mod.exam && mod.lessons.at(-1) === id && p.exams[mod.exam] === undefined)
    return { label: 'Take the practice exam', href: examHref(mod.exam) };
  const next = nextLesson(p, id);
  return next
    ? { label: `On to ${hourOf(next)}`, href: lessonHref(next) }
    : { label: 'Take the final exam', href: examHref('e3') };
}

export function LessonPlayer({ lesson }: { lesson: Lesson }) {
  const progress = useProgress();
  const [session, setSession] = useState(() => startLesson(lesson.steps));

  function change(next: Session) {
    if (isDone(next) && !isDone(session))
      updateProgress((p) => finishLesson(p, lesson.id, next.earned, new Date()));
    setSession(next);
  }

  return (
    <Player
      title={lesson.title}
      time={hourOf(lesson.id)}
      moonShare={lesson.id / 24}
      session={session}
      onChange={change}
      end={{
        ...whereNext(progress, lesson.id),
        content: (
          <>
            <h2 className="score">+{session.earned} XP</h2>
            <p>{lesson.summary}</p>
            <p className="src">
              <a href={`https://midnightlife.net/learn/${lesson.id}`}>
                Read the full lesson on midnightlife.net
              </a>
            </p>
          </>
        ),
      }}
    />
  );
}
