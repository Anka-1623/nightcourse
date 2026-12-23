'use client';

import { useAnimate, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { AsciiArt } from './ascii-art';
import { Link, useDict } from './lang';
import { Lean, Reveal } from './motion';

const RIGHT = 2;

/** One question from the course, playable on the landing page. */
export function TryOne() {
  const { tryOne: t, player } = useDict();
  const [picked, setPicked] = useState<number | null>(null);
  const [scope, animate] = useAnimate<HTMLDivElement>();
  const still = useReducedMotion();
  const solved = picked === RIGHT;

  function choose(i: number) {
    setPicked(i);
    if (still) return;
    const el = scope.current.children[i];
    if (i === RIGHT)
      animate(el, { scale: [0.96, 1] }, { type: 'spring', stiffness: 480, damping: 12 });
    else animate(el, { x: [0, -9, 8, -5, 3, 0] }, { duration: 0.36 });
  }

  return (
    <section className="try" aria-labelledby="try-question">
      <Lean className="tryart" max={16}>
        <AsciiArt art={t.art} highlight={solved} label={t.artLabel} />
      </Lean>
      <Reveal className="trywork">
        <h2 id="try-question">{t.question}</h2>
        <div ref={scope}>
          {t.options.map((text, i) => (
            <button
              key={text}
              className={`opt ${picked === i ? (solved ? 'ok' : 'no') : ''}`}
              disabled={solved}
              onClick={() => choose(i)}
            >
              <span>{'ABC'[i]}</span>
              {text}
            </button>
          ))}
        </div>
        <p className="fb" role="status">
          {picked === null ? (
            t.how
          ) : solved ? (
            <>
              <b>{player.feedback.right[0]}</b> {t.solved} <Link href="/learn/14">{t.link}</Link>
            </>
          ) : (
            <>
              <b>{player.feedback.wrong[0]}</b> {t.wrong[picked]}
            </>
          )}
        </p>
      </Reveal>
    </section>
  );
}
