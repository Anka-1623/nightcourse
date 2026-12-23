'use client';

import { useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';
import { bigTime } from '@/lib/ascii';
import { hourOf } from '@/content/course';

/** A clock that runs through the hours of the course. */
export function Ticker() {
  const still = useReducedMotion();
  const [hour, setHour] = useState(24);
  useEffect(() => {
    if (still) return;
    const timer = setInterval(() => document.hidden || setHour((h) => (h % 24) + 1), 1400);
    return () => clearInterval(timer);
  }, [still]);
  return (
    <div className="ticker" aria-hidden="true">
      {[...hourOf(hour)].map((c, i) => (
        <pre key={`${i}${c}`}>{bigTime(c)}</pre>
      ))}
    </div>
  );
}
