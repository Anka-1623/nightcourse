'use client';

import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { encode } from 'uqr';
import { moon } from '@/lib/ascii';
import { isAnswer, join, type Seat } from '@/lib/workshop';
import { useDict } from '../lang';
import { PillButton } from '../motion';

/** A button that asks for a second tap when the first one could be a slip. */
export function SureButton({
  children,
  sure,
  onSure,
  ...props
}: {
  children: ReactNode;
  /** What the button says before the second tap. Without it one tap is enough. */
  sure: string | null;
  onSure: () => void;
  ghost?: boolean;
  className?: string;
  disabled?: boolean;
}) {
  const [asked, setAsked] = useState(false);
  useEffect(() => {
    if (!asked) return;
    const timer = setTimeout(() => setAsked(false), 4000);
    return () => clearTimeout(timer);
  }, [asked]);
  return (
    <PillButton
      {...props}
      onClick={() => {
        if (sure && !asked) return setAsked(true);
        setAsked(false);
        onSure();
      }}
    >
      <span aria-live="polite">{asked && sure ? sure : children}</span>
    </PillButton>
  );
}

/** Dark on white with a quiet edge, as cameras expect it. */
export function Qr({ text, label }: { text: string; label: string }) {
  const { path, size } = useMemo(() => {
    const { data, size } = encode(text, { border: 3 });
    const path = data
      .flatMap((row, y) => row.map((on, x) => (on ? `M${x} ${y}h1v1h-1z` : '')))
      .join('');
    return { path, size };
  }, [text]);
  return (
    <svg className="qr" viewBox={`0 0 ${size} ${size}`} role="img" aria-label={label}>
      <rect width={size} height={size} fill="#fff" />
      <path d={path} fill="#0a0a0a" shapeRendering="crispEdges" />
    </svg>
  );
}

/** The moon everyone lights together. */
export function Moon({ share, cols }: { share: number; cols: number }) {
  const { lit, dark } = moon(cols, share, 1);
  return (
    <div className="roommoon" aria-hidden="true">
      <pre className="moondark">{dark}</pre>
      <pre>{lit}</pre>
    </div>
  );
}

const BAR = 20;
export const bar = (percent: number, width = BAR) =>
  '#'.repeat(Math.round((Math.min(100, percent) / 100) * width)).padEnd(width, '.');

/** Takes a seat in a room, and says why if that didn't work. */
export function useJoin(onSeat: (seat: Seat) => void) {
  const t = useDict().workshop.problems;
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState('');
  async function enter(code: string) {
    setBusy(true);
    setProblem('');
    try {
      onSeat(await join(code));
    } catch (e) {
      const said = e instanceof Error ? e.message : '';
      setProblem(isAnswer(said) ? t[said] : t.failed);
      setBusy(false);
    }
  }
  return { busy, problem, enter };
}
