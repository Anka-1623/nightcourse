'use client';

import Link from 'next/link';
import { useAnimate, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { AsciiArt } from './ascii-art';
import { Lean, Reveal } from './motion';

const ART = `
 on-chain
   member  ########
   proof   verified
   time    14:02:11

 public post, 14:02
   "«thanks @sam!»"`;
const OPTIONS = [
  'The proof',
  'The hidden name on the chain',
  'The thank-you post in the same minute',
];
const RIGHT = 2;
const WRONG = ['The proof held up. It only says “a member”.', 'The chain only shows ########.'];

/** One question from the course, playable on the landing page. */
export function TryOne() {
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
        <AsciiArt
          art={ART}
          highlight={solved}
          label="A verified on-chain proof with a hidden member name at 14:02:11, next to a public post at 14:02 saying: thanks @sam!"
        />
      </Lean>
      <Reveal className="trywork">
        <h2 id="try-question">Sam’s name was hidden. What gave Sam away?</h2>
        <div ref={scope}>
          {OPTIONS.map((text, i) => (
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
            'This is how every lesson works: look at the diagram, then answer.'
          ) : solved ? (
            <>
              <b>Right.</b> The proof was perfect, the clue around it wasn’t. Spotting that is part
              of what you’ll learn. <Link href="/learn/14">Go to that lesson</Link>
            </>
          ) : (
            <>
              <b>Not that one.</b> {WRONG[picked]}
            </>
          )}
        </p>
      </Reveal>
    </section>
  );
}
