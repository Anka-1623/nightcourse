'use client';

import { animate, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { createScene } from '@/lib/scene';
import { moon } from '@/lib/ascii';
import { hourOf, lessonHref, examHref } from '@/content/course';
import { nextLesson } from '@/lib/progress';
import { useProgress } from '@/lib/use-progress';
import { AsciiArt } from './ascii-art';
import { PillLink, Reveal } from './motion';

const TITLE = 'Learn the Midnight ecosystem.';
const FOLLOW = { stiffness: 60, damping: 16 };

type Topic = { tone: 'white' | '' | 'blue'; title: string; text: string; art: string };

/** The sections carry the colour; one sticky canvas floats over all of them. */
export function Story({ topics }: { topics: Topic[] }) {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const still = useReducedMotion() ?? false;
  const [gl, setGl] = useState(true);
  const [grabbing, setGrabbing] = useState(false);
  const drag = useRef<{ x: number; yaw: number } | null>(null);

  const tiltX = useSpring(0, FOLLOW);
  const tiltY = useSpring(0, FOLLOW);
  const yaw = useMotionValue(0);
  const grow = useMotionValue(1);

  useEffect(() => {
    const stop = createScene({
      story: root.current!,
      canvas: canvas.current!,
      still,
      view: {
        tiltX: () => tiltX.get(),
        tiltY: () => tiltY.get(),
        yaw: () => yaw.get(),
        grow: () => grow.get(),
      },
      onLost: () => setGl(false),
      onRestored: () => setGl(true),
    });
    if (!stop) {
      // WebGL support is only known in the browser, after the first render.
      setGl(false);
      return;
    }
    if (still) return stop;
    grow.set(0.55);
    const entrance = animate(grow, 1, { type: 'spring', stiffness: 38, damping: 11 });
    return () => {
      entrance.stop();
      stop();
    };
  }, [still, tiltX, tiltY, yaw, grow]);

  /* drag to turn the shape, let go and it springs back */
  useEffect(() => {
    if (!grabbing) return;
    const drop = () => {
      drag.current = null;
      setGrabbing(false);
      animate(yaw, 0, { type: 'spring', stiffness: 26, damping: 7 });
    };
    addEventListener('pointerup', drop);
    addEventListener('pointercancel', drop);
    return () => {
      removeEventListener('pointerup', drop);
      removeEventListener('pointercancel', drop);
    };
  }, [grabbing, yaw]);

  function onPointerDown(e: PointerEvent) {
    if (!gl || still || e.button || (e.target as Element).closest('.say')) return;
    yaw.stop();
    drag.current = { x: e.clientX, yaw: yaw.get() };
    setGrabbing(true);
  }
  function onPointerMove(e: PointerEvent) {
    if (still) return;
    if (drag.current) {
      yaw.set(drag.current.yaw + (e.clientX - drag.current.x) * 0.009);
    } else if (e.pointerType === 'mouse') {
      tiltY.set((e.clientX / innerWidth - 0.5) * 0.5);
      tiltX.set((e.clientY / innerHeight - 0.5) * 0.4);
    }
  }
  function onPointerLeave() {
    tiltX.set(0);
    tiltY.set(0);
  }

  return (
    <div
      ref={root}
      className={`story ${gl ? 'gl' : ''} ${grabbing ? 'grab' : ''}`}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <div className="glwrap" aria-hidden="true">
        <canvas ref={canvas} />
      </div>
      <section className="step hero">
        <div className="say">
          <h1>
            {TITLE.split(' ').map((word, i) => [
              i > 0 && ' ',
              <span key={word} className="w" style={{ '--i': i } as React.CSSProperties}>
                {word}
              </span>,
            ])}
          </h1>
          <p>
            Midnight is a blockchain where apps can prove something is true without showing the data
            behind it. Find out how it works, one short lesson at a time.
          </p>
          <div className="ctas">
            <StartLink />
            <PillLink ghost href="/course">
              See the course
            </PillLink>
          </div>
        </div>
        {!gl && <FlatMoon still={still} />}
      </section>
      {topics.map((t) => (
        <section key={t.title} className={`step topic ${t.tone}`}>
          <Reveal className="say">
            <h2>{t.title}</h2>
            <p>{t.text}</p>
          </Reveal>
          <AsciiArt className="flat" art={t.art} />
        </section>
      ))}
    </div>
  );
}

function StartLink() {
  const p = useProgress();
  const next = nextLesson(p);
  return (
    <PillLink href={next ? lessonHref(next) : examHref('e3')}>
      {!p.done.length
        ? 'Start learning'
        : next
          ? `Continue at ${hourOf(next)}`
          : 'Take the final exam'}
    </PillLink>
  );
}

/** Stands in for the 3D scene when WebGL2 is missing. */
function FlatMoon({ still }: { still: boolean }) {
  const [t, setT] = useState(0);
  useEffect(() => {
    if (still) return;
    const timer = setInterval(() => document.hidden || setT((v) => v + 1), 80);
    return () => clearInterval(timer);
  }, [still]);
  const cols = 72;
  const { lit, dark } = moon(cols, 0.66 + 0.24 * Math.sin(t * 0.008), 1 + t * 0.01);
  return (
    <div
      className="flat moon heromoon"
      aria-hidden="true"
      style={{ '--cols': cols } as React.CSSProperties}
    >
      <pre className="moondark">{dark}</pre>
      <pre>{lit}</pre>
    </div>
  );
}
