'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { bigTime } from '@/lib/ascii';
import { useDict } from './lang';
import { PillLink } from './motion';

function timeUntil(end: Date) {
  const minutes = Math.max(0, Math.ceil((end.getTime() - Date.now()) / 60_000));
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${pad(Math.floor(minutes / 60))}:${pad(minutes % 60)}`;
}

type Props = {
  title: string;
  /** When the next one is out. */
  next: () => Date;
  children: ReactNode;
  link: { label: string; href: string };
};

/** What today's page shows once it's done: the result, and how long until the next one. */
export function Played({ title, next, children, link }: Props) {
  const t = useDict().daily;
  const [left, setLeft] = useState(() => timeUntil(next()));
  useEffect(() => {
    const timer = setInterval(() => setLeft(timeUntil(next())), 5000);
    return () => clearInterval(timer);
  }, [next]);
  return (
    <div className="player">
      <section className="side countdown">
        <h1>{title}</h1>
        <pre role="img" aria-label={t.hours(left)}>
          {bigTime(left)}
        </pre>
      </section>
      <section className="work">
        <div className="stage">{children}</div>
        <div className="act btns">
          <PillLink className="go" href={link.href}>
            {link.label}
          </PillLink>
        </div>
      </section>
    </div>
  );
}
