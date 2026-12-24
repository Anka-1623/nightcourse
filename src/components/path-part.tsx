'use client';

import { lessonHref, timeOf } from '@/content/course';
import { nextLesson, pathDone, pathOf } from '@/lib/progress';
import { useProgress } from '@/lib/use-progress';
import { Link, useDict } from './lang';

const BAR = 24;
const AHEAD = 3;

/** Where someone is on their path and the next few lessons. Before that, the way to choose one. */
export function PathPart({ titles }: { titles: Record<number, string> }) {
  const { start: t, course, player } = useDict();
  const p = useProgress();
  if (!p.path)
    return (
      <div className="mod">
        <h2>{t.title}</h2>
        <div className="rows">
          <Link className="row wide" href="/start">
            <span>{t.invite}</span>
            <i>{t.questions}</i>
          </Link>
        </div>
      </div>
    );

  const path = pathOf(p);
  const done = pathDone(p);
  const next = nextLesson(p);
  const ahead = path.filter((n) => !p.done.includes(n)).slice(0, AHEAD);
  const filled = Math.floor((done / path.length) * BAR);
  return (
    <div className="mod">
      <div>
        <h2>{t.goals[p.path.goal].name}</h2>
        <p>{done ? course.progress(done, path.length) : t.ready(path.length, 0)}</p>
        <pre className="bar" aria-hidden="true">
          [{'#'.repeat(filled).padEnd(BAR, '.')}]
        </pre>
        <p>
          <Link href="/start">{t.change}</Link>
        </p>
      </div>
      <div className="rows">
        {ahead.map((n) => (
          <Link key={n} className={`row ${n === next ? 'at' : ''}`} href={lessonHref(n)}>
            <time>{timeOf(n)}</time>
            <span>{titles[n]}</span>
            <i>{n === next ? (done ? player.continue : course.startHere) : ''}</i>
          </Link>
        ))}
        {!next && (
          <Link className="row wide" href="/start">
            <span>{t.finished}</span>
            <i>{t.chooseNext}</i>
          </Link>
        )}
      </div>
    </div>
  );
}
