'use client';

import { useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';
import { artParts, plainArt } from '@/lib/ascii';

const NOISE = '#%*+=:.';
const FRAMES = 9;

/** A diagram. With `scramble` it resolves out of noise when it appears. */
export function AsciiArt({
  art,
  label,
  className,
  scramble = false,
  highlight = true,
}: {
  art: string;
  /** Describes the diagram to screen readers. Without it the diagram is decorative. */
  label?: string;
  className?: string;
  scramble?: boolean;
  highlight?: boolean;
}) {
  const still = useReducedMotion();
  const [noise, setNoise] = useState<string | null>(null);

  useEffect(() => {
    if (!scramble || still) return;
    const plain = [...plainArt(art)];
    let frame = 0;
    const timer = setInterval(() => {
      frame++;
      if (frame > FRAMES) {
        clearInterval(timer);
        setNoise(null);
        return;
      }
      const resolved = (ch: string) => ch === ' ' || ch === '\n' || Math.random() < frame / FRAMES;
      setNoise(
        plain
          .map((ch) => (resolved(ch) ? ch : NOISE[Math.floor(Math.random() * NOISE.length)]))
          .join(''),
      );
    }, 38);
    return () => clearInterval(timer);
  }, [art, scramble, still]);

  const a11y = label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true };
  return (
    <pre className={className} {...a11y}>
      {noise ??
        artParts(art).map((p, i) => (p.mark && highlight ? <mark key={i}>{p.text}</mark> : p.text))}
    </pre>
  );
}
