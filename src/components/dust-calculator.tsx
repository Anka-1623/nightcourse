'use client';

import { dustFor } from '@/lib/dust';
import { updateProgress, useProgress } from '@/lib/use-progress';

const format = (n: number) => Math.round(n).toLocaleString('en-US');

export function DustCalculator() {
  const { night } = useProgress();
  const { perDay, cap, daysToFull } = dustFor(night);
  return (
    <div className="calc">
      <label htmlFor="night">
        <span>NIGHT you hold</span>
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
          `DUST per day   ${format(perDay).padStart(7)}`,
          `DUST cap       ${format(cap).padStart(7)}`,
          `Days to full   ${daysToFull.toFixed(1).padStart(7)}`,
        ].join('\n')}
      </pre>
    </div>
  );
}
