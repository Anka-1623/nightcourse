'use client';

import { examHref, lessonHref, timeOf } from '@/content/course';
import type { GoalId } from '@/content/paths';
import type { Dict } from '@/i18n';
import { nextLesson } from '@/lib/progress';
import { useProgress } from '@/lib/use-progress';
import { useDict } from './lang';
import { PillLink } from './motion';

/** The main button: choose a path, start it, continue it, or what follows when it's done. */
export function NextLink() {
  const { home, course, nav, start } = useDict();
  const p = useProgress();
  const next = nextLesson(p);
  if (!p.path && !p.done.length) return <PillLink href="/start">{home.start}</PillLink>;
  if (next)
    return (
      <PillLink href={lessonHref(next)}>
        {(p.done.length ? home.continueAt : course.startAt)(timeOf(next))}
      </PillLink>
    );
  const { href, label } = afterPath(p.path?.goal ?? null, { nav, start });
  return <PillLink href={href}>{label}</PillLink>;
}

/** The core lessons lead to the final exam, the other paths to a new one. */
export function afterPath(
  goal: GoalId | null,
  { nav, start }: Pick<Dict, 'nav' | 'start'>,
): { href: string; label: string } {
  return goal === 'ecosystem' || goal === 'compact' || goal === 'app'
    ? { href: '/start', label: start.chooseNext }
    : { href: examHref('e3'), label: nav.finalExam };
}
