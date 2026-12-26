'use client';

import { useEffect, useState } from 'react';
import { lessonHref, timeOf } from '@/content/course';
import { rpc, type Numbers } from '@/lib/api';
import { Link, useDict, useLang } from './lang';

const BAR = 24;

export function NumbersView({ titles }: { titles: Record<number, string> }) {
  const { numbers: t, report } = useDict();
  const lang = useLang();
  const [got, setGot] = useState<Numbers | 'failed' | null>(null);
  useEffect(() => {
    let live = true;
    Promise.all([
      rpc<Numbers>('public_numbers'),
      rpc<Pick<Numbers, 'workshops' | 'people'>>('workshop_numbers'),
    ]).then(
      ([n, w]) => live && setGot({ ...n, ...w }),
      () => live && setGot('failed'),
    );
    return () => void (live = false);
  }, []);

  if (got === null || got === 'failed')
    return (
      <div className="mod">
        <h1>{t.title}</h1>
        <p role="status">{got ? t.failed : t.loading}</p>
      </div>
    );

  const top = Math.max(1, ...got.days.map((d) => d.n));
  const totals: [string, number][] = [
    [t.visits, got.visits],
    [t.learners, got.learners],
    [t.done, got.lessons.reduce((sum, l) => sum + l.done, 0)],
    [t.answers, got.answers],
    [t.workshops, got.workshops],
    [t.people, got.people],
  ];
  const places = Object.entries(got.from).sort((a, b) => b[1] - a[1]);
  const none = <p className="note">{t.none}</p>;
  return (
    <>
      <div className="mod">
        <div>
          <h1>{t.title}</h1>
          <p>{t.intro}</p>
        </div>
        <div className="rows">
          {totals.map(([name, n]) => (
            <div key={name} className="row flat feat">
              <span>{name}</span>
              <i>{n.toLocaleString(lang)}</i>
            </div>
          ))}
        </div>
      </div>
      <div className="mod">
        <h2>{t.perDay}</h2>
        <div>
          {got.days.length ? (
            <pre className="bars">
              {got.days
                .map(
                  (d) =>
                    `${d.day.slice(8)}.${d.day.slice(5, 7)}  ${'#'.repeat(Math.max(1, Math.round((d.n / top) * BAR)))} ${d.n}`,
                )
                .join('\n')}
            </pre>
          ) : (
            none
          )}
        </div>
      </div>
      <div className="mod">
        <h2>{t.from}</h2>
        <div className="rows">
          {places.map(([place, n]) => (
            <div key={place} className="row flat feat">
              <span>{place}</span>
              <i>{n}</i>
            </div>
          ))}
          {!places.length && none}
        </div>
      </div>
      <div className="mod">
        <h2>{t.lessons}</h2>
        <div className="rows">
          {got.lessons.map((l) => (
            <Link key={l.id} className="row" href={lessonHref(l.id)}>
              <time>{timeOf(l.id)}</time>
              <span>{titles[l.id]}</span>
              <i>{t.startedDone(l.started, l.done)}</i>
            </Link>
          ))}
          {!got.lessons.length && none}
        </div>
      </div>
      <div className="mod">
        <h2>{t.reports}</h2>
        <div className="rows">
          {got.reports.map((r) => {
            const [id, step] = r.question.split(':').map(Number);
            return (
              <Link key={`${r.question}${r.lang}${r.reason}`} className="row" href={lessonHref(id)}>
                <time>{r.lang.toUpperCase()}</time>
                <span>
                  {titles[id]}, {step + 1}
                </span>
                <i>
                  {report.reasons[r.reason]}: {r.n}
                </i>
              </Link>
            );
          })}
          {!got.reports.length && none}
        </div>
      </div>
    </>
  );
}
