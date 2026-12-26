'use client';

import { useReducedMotion } from 'motion/react';
import { useEffect, useRef, type RefObject } from 'react';
import { buildCity, drawCity, STREAK_S, type City, type Clear } from '@/lib/city';

const FRAME_MS = 110;
/** Between two names, when many people arrive at once. */
const GAP_MS = 550;

export type Wish = { key: string; text: string };

/**
 * The city people wait in. It writes straight into the page, because a frame every 110 ms is a lot
 * for React.
 */
export function NightCity({
  lit,
  mine,
  wishes,
  names,
  front,
  code,
}: {
  /** Numbers of the people who are here. */
  lit: number[];
  mine?: number;
  /** A shooting star for every new one. Old ones may stay in the list. */
  wishes: Wish[];
  names?: string;
  /** The words in front of the sky. Houses and names stay clear of them. */
  front?: RefObject<HTMLElement | null>;
  /** What stands to the left of the words. */
  code?: RefObject<HTMLElement | null>;
}) {
  const still = useReducedMotion();
  const box = useRef<HTMLDivElement>(null);
  const bright = useRef<HTMLPreElement>(null);
  const dim = useRef<HTMLPreElement>(null);
  const latest = useRef({ lit, mine, names });
  const since = useRef<Map<number, number> | null>(null);
  const seen = useRef(new Set<string>());
  const streaks = useRef<{ text: string; n: number; born: number }[]>([]);
  const count = useRef(0);

  useEffect(() => {
    latest.current = { lit, mine, names };
    /* whoever was here before the page opened doesn't flicker */
    const now = since.current ? performance.now() : -1e6;
    const before = since.current;
    since.current = new Map(lit.map((n) => [n, before?.get(n) ?? now]));
  }, [lit, mine, names]);
  useEffect(() => {
    for (const { key, text } of wishes) {
      if (seen.current.has(key)) continue;
      seen.current.add(key);
      const last = streaks.current.at(-1)?.born ?? -Infinity;
      const born = Math.max(performance.now(), last + GAP_MS);
      streaks.current = [...streaks.current.slice(-40), { text, n: count.current++, born }];
    }
  }, [wishes]);

  useEffect(() => {
    const el = box.current!;
    let city: City | null = null;
    function measure() {
      const { width, height, left, top } = el.getBoundingClientRect();
      if (!width || !height) return;
      const cols = width > 900 ? 150 : Math.max(34, Math.round(width / 9.5));
      /* find out how wide a character is, instead of trusting a number */
      const size = (100 * width) / cols / charWidth(el);
      const line = size * 1.1;
      el.style.fontSize = `${size}px`;
      const rows = Math.max(16, Math.floor(height / line));
      const words = front?.current?.getBoundingClientRect();
      const clear: Clear | undefined = words && {
        left: Math.floor(((words.left - left) / width) * cols),
        right: Math.ceil(((words.right - left) / width) * cols),
        bottom: Math.ceil((words.bottom - top) / line),
        code: Math.ceil(((code?.current?.getBoundingClientRect().bottom ?? 0) - top) / line),
      };
      city = buildCity(cols, rows, clear);
    }
    function draw() {
      if (!city || !bright.current || !dim.current) return;
      const now = performance.now();
      const { lit, mine, names } = latest.current;
      const born = since.current;
      const scene = drawCity(city, {
        t: still ? 1 : now / 1000,
        lit: lit.map((n) => [n, still ? 9 : (now - (born?.get(n) ?? 0)) / 1000] as const),
        mine,
        names,
        share: Math.min(1, 0.12 + lit.length / 34),
        streaks: streaks.current
          .map((s) => ({ ...s, age: (now - s.born) / 1000 }))
          .map((s) => (still && s.age >= 0 && s.age < STREAK_S ? { ...s, age: 2 } : s)),
      });
      bright.current.textContent = scene.bright;
      dim.current.textContent = scene.dim;
    }
    const again = () => {
      measure();
      draw();
    };
    const watcher = new ResizeObserver(again);
    watcher.observe(el);
    if (front?.current) watcher.observe(front.current);
    void document.fonts.ready.then(again);
    const timer = setInterval(() => !document.hidden && draw(), still ? 1000 : FRAME_MS);
    return () => {
      watcher.disconnect();
      clearInterval(timer);
    };
  }, [front, code, still]);

  return (
    <div className="nightcity" ref={box} aria-hidden="true">
      <pre className="faint" ref={dim} />
      <pre ref={bright} />
    </div>
  );
}

/** Width of a character at 100px in the font of this element. */
function charWidth(el: HTMLElement): number {
  const probe = document.createElement('pre');
  probe.style.cssText = 'position:absolute;visibility:hidden;font-size:100px';
  probe.textContent = '0'.repeat(20);
  el.append(probe);
  const width = probe.getBoundingClientRect().width / 20;
  probe.remove();
  return width;
}
