'use client';

import { useState } from 'react';
import {
  COMPACT_COUNT,
  examHref,
  hourOf,
  isCompact,
  lessonHref,
  MODULES,
  timeOf,
} from '@/content/course';
import type { Lesson } from '@/content/types';
import { compactDone, finishLesson, nextCompact, nextLesson, type Progress } from '@/lib/progress';
import { answersOf, isDone, startLesson, type Session } from '@/lib/session';
import { updateProgress, useProgress } from '@/lib/use-progress';
import { Player } from './player';
import { ShareCard } from './share-card';

/** After the last lesson of a module comes its practice exam, unless it was already taken. */
function whereNext(p: Progress, id: number) {
  if (isCompact(id)) {
    const next = nextCompact(p, id);
    return next
      ? { label: `On to ${timeOf(next)}`, href: lessonHref(next) }
      : { label: 'Back to the course', href: '/course' };
  }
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
        ...whereNext(progress, lesson.id),
        content: (
          <>
            <h2 className="score">{gained ? `+${gained} XP` : 'Done'}</h2>
            <p>{lesson.summary}</p>
            {!gained && <p>You already have the XP for this one. This run was practice.</p>}
            {compact && gained > 0 && compactDone(progress) === COMPACT_COUNT && (
              <ShareCard
                card={{
                  time: '01:00',
                  moonShare: 1,
                  title: 'I can read Compact',
                  line: `${COMPACT_COUNT} lessons on Midnight’s contract language`,
                }}
                post="I worked through the Compact lessons on Nightcourse: Midnight’s contract language, one small contract at a time."
                path="/card/compact"
              />
            )}
            <p className="src">
              {lesson.docs ? (
                <a href={lesson.docs}>Read more in Midnight’s docs</a>
              ) : (
                <a href={`https://midnightlife.net/learn/${lesson.id}`}>
                  Read the full lesson on midnightlife.net
                </a>
              )}
            </p>
          </>
        ),
      }}
    />
  );
}
