'use client';

import { useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { hourOf } from '@/content/course';
import { moon } from '@/lib/ascii';
import { Link, useDict } from './lang';
import { Lean } from './motion';

export type DialHour = { n: number; title: string; href: string; done: boolean };

const TOUR_START = 15;
const TOUR_MS = 2000;
const COLS = 72;

/** The 24-hour clock. The moon inside waxes toward the selected hour. */
export function Dial({ hours, current }: { hours: DialHour[]; current: number | null }) {
  const { hourDone } = useDict().course;
  const still = useReducedMotion() ?? false;
  const [held, setHeld] = useState<number | null>(null);
  const [tour, setTour] = useState(TOUR_START);
  const hour = held ?? current ?? tour;

  /* first visit: walk around the clock */
  const touring = !still && current === null && held === null;
  useEffect(() => {
    if (!touring) return;
    const timer = setInterval(() => document.hidden || setTour((h) => (h % 24) + 1), TOUR_MS);
    return () => clearInterval(timer);
  }, [touring]);

  function release() {
    if (held !== null) setTour(held);
    setHeld(null);
  }

  return (
    <Lean
      className="dialwrap"
      inner="dial"
      max={9}
      after={
        <p className="now">
          <span>{hourOf(hour)}</span>
          {hours[hour - 1].title}
        </p>
      }
    >
      <DialMoon hour={hour} still={still} />
      <div className="hours" onPointerLeave={release} onBlur={release}>
        {hours.map(({ n, title, href, done }) => {
          const a = (n / 24) * 2 * Math.PI;
          return (
            <Link
              key={n}
              className={`hr ${done ? 'done' : ''} ${n === hour ? 'at' : ''}`}
              href={href}
              prefetch={false}
              aria-label={`${hourOf(n)} ${title}${done ? hourDone : ''}`}
              onPointerEnter={() => setHeld(n)}
              onFocus={() => setHeld(n)}
              style={
                {
                  '--i': n,
                  left: `${(50 + 45.5 * Math.sin(a)).toFixed(2)}%`,
                  top: `${(50 - 45.5 * Math.cos(a)).toFixed(2)}%`,
                } as React.CSSProperties
              }
            >
              {hourOf(n).slice(0, 2)}
            </Link>
          );
        })}
      </div>
    </Lean>
  );
}

/** Redrawn 12 times a second, so it writes to the DOM directly instead of re-rendering. */
function DialMoon({ hour, still }: { hour: number; still: boolean }) {
  const lit = useRef<HTMLPreElement>(null);
  const dark = useRef<HTMLPreElement>(null);
  const phase = useRef<number | null>(null);
  const rotation = useRef(0);

  useEffect(() => {
    const target = hour / 24;
    const draw = () => {
      const m = moon(COLS, phase.current!, rotation.current);
      lit.current!.textContent = m.lit;
      dark.current!.textContent = m.dark;
    };
    if (still || phase.current === null) phase.current = target;
    draw();
    if (still) return;
    const timer = setInterval(() => {
      const box = lit.current!.getBoundingClientRect();
      if (document.hidden || box.bottom < 0) return;
      phase.current! += (target - phase.current!) * 0.12;
      rotation.current += 0.012;
      draw();
    }, 80);
    return () => clearInterval(timer);
  }, [hour, still]);

  return (
    <div className="moon" aria-hidden="true" style={{ '--cols': COLS } as React.CSSProperties}>
      <pre ref={dark} className="moondark" />
      <pre ref={lit} />
    </div>
  );
}
