'use client';

import { useRef } from 'react';
import { changeProfile, useAccount } from '@/lib/account';
import { paintLook, PATTERNS, PHASES, readLook, TONES, writeLook, type Look } from '@/lib/avatar';
import { hasBadge, type Feats } from '@/lib/badges';
import { Avatar } from './avatar';
import { useDict } from './lang';
import { PillButton } from './motion';

const FULL = PHASES.indexOf(0);
const pick = (n: number) => Math.floor(Math.random() * n);

export function MoonEditor({ feats }: { feats: Feats }) {
  const t = useDict().profile;
  const { look: saved, name, note } = useAccount();
  const canvas = useRef<HTMLCanvasElement>(null);
  const look = readLook(saved, name);
  const set = (change: Partial<Look>) => changeProfile({ look: writeLook({ ...look, ...change }) });
  const isOpen = (i: number) => {
    const { badge } = PATTERNS[i];
    return !badge || hasBadge(feats, badge);
  };

  function shuffle() {
    const free = PATTERNS.map((_, i) => i).filter(isOpen);
    set({ pattern: free[pick(free.length)], phase: pick(PHASES.length), tone: pick(TONES.length) });
  }

  function download() {
    const c = canvas.current!;
    paintLook(c, look, getComputedStyle(c).fontFamily);
    c.toBlob((blob) => {
      if (!blob) return;
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'nightcourse-moon.png';
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 10_000);
    });
  }

  const group = (
    title: string,
    kind: keyof Look,
    count: number,
    label: (i: number) => string,
    free: (i: number) => boolean = () => true,
  ) => (
    <fieldset>
      <legend>{title}</legend>
      <div className="swatches">
        {Array.from({ length: count }, (_, i) => (
          <button
            key={i}
            aria-pressed={look[kind] === i}
            aria-label={label(i)}
            title={label(i)}
            disabled={!free(i)}
            onClick={() => set({ [kind]: i })}
          >
            {/* patterns show best on a full moon */}
            <Avatar
              look={{ ...look, ...(kind === 'pattern' && { phase: FULL }), [kind]: i }}
              cols={22}
            />
          </button>
        ))}
      </div>
    </fieldset>
  );

  const locked = PATTERNS.find((_, i) => !isOpen(i))?.badge;
  return (
    <div className="editor">
      {group(
        t.pattern,
        'pattern',
        PATTERNS.length,
        (i) => {
          const { badge } = PATTERNS[i];
          return isOpen(i) ? t.patterns[i] : `${t.patterns[i]}. ${t.badges[badge!].how}`;
        },
        isOpen,
      )}
      {locked && <p className="note">{t.unlock(t.badges[locked].how)}</p>}
      {group(t.phase, 'phase', PHASES.length, (i) => t.phaseOf(i + 1, PHASES.length))}
      {group(t.tone, 'tone', TONES.length, (i) => t.tones[i])}
      <div className="ctas">
        <PillButton ghost onClick={shuffle}>
          {t.shuffle}
        </PillButton>
        <PillButton ghost onClick={download}>
          {t.download}
        </PillButton>
      </div>
      <p className="note" role="status">
        {note ? t.notes[note] : t.downloadNote}
      </p>
      <canvas ref={canvas} className="mono" hidden />
    </div>
  );
}
