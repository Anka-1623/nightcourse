'use client';

import { dustFor } from '@/lib/dust';
import { updateProgress, useProgress } from '@/lib/use-progress';
import { useDict, useLang } from './lang';

export function DustCalculator() {
  const t = useDict().calculator;
  const lang = useLang();
  const format = (n: number, digits = 0) =>
    n.toLocaleString(lang, { minimumFractionDigits: digits, maximumFractionDigits: digits });
  const row = (label: string, value: string) => label.padEnd(15) + value.padStart(7);
  const { night } = useProgress();
  const { perDay, cap, daysToFull } = dustFor(night);
  return (
    <div className="calc">
      <label htmlFor="night">
        <span>{t.hold}</span>
        <span>{format(night)}</span>
      </label>
      <input
        type="range"
        id="night"
        min={100}
        max={2000}
        step={100}
        value={night}
        onChange={(e) => updateProgress((p) => ({ ...p, night: Number(e.target.value) }))}
      />
      <pre>
        {[
          row(t.perDay, format(perDay)),
          row(t.cap, format(cap)),
          row(t.full, format(daysToFull, 1)),
        ].join('\n')}
      </pre>
    </div>
  );
}
