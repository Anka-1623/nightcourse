'use client';

import { useRef } from 'react';
import type { WriteStep } from '@/content/types';
import { type, type Session } from '@/lib/session';
import { useDict } from './lang';

/** Hard to reach on a phone keyboard. */
const SYMBOLS = ['(', ')', '{', '}', '<', '>', ';', ':', '.', ',', '=', '!', '"', '*', '+', '&'];
const INDENT = /\n( *)$/;

type Props = { step: WriteStep; session: Session; onChange: (next: Session) => void };

/** The code around the gap can't be edited. The gap is a text field. */
export function Write({ step, session: s, onChange }: Props) {
  const t = useDict().player;
  const field = useRef<HTMLTextAreaElement>(null);
  const [before, after] = step.code.split('____');
  const indent = INDENT.exec(before)?.[1].length ?? 0;
  const lines = step.answers[0].split('\n').length;
  const rows = Math.max(lines, s.text.split('\n').length);

  function insert(symbol: string) {
    const el = field.current!;
    el.setRangeText(symbol, el.selectionStart, el.selectionEnd, 'end');
    el.focus();
    onChange(type(s, el.value));
  }

  return (
    <>
      <div className={`codebox write ${s.solved ? 'done' : ''}`}>
        {before.trim() && <pre>{before.replace(INDENT, '')}</pre>}
        <textarea
          ref={field}
          value={s.text}
          rows={rows}
          data-lines={lines}
          readOnly={s.solved}
          aria-label={t.yourCode}
          style={{ marginLeft: `${indent}ch`, width: `calc(100% - ${indent}ch)` }}
          spellCheck={false}
          autoCapitalize="off"
          autoCorrect="off"
          autoComplete="off"
          onChange={(e) => onChange(type(s, e.target.value))}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && lines === 1) e.preventDefault();
          }}
        />
        {after.trim() && <pre>{after.replace(/^\n/, '')}</pre>}
      </div>
      {!s.solved && (
        <div className="symbols aside" role="group" aria-label={t.symbols}>
          {SYMBOLS.map((c) => (
            /* the field keeps its focus, so the phone keyboard stays open */
            <button key={c} onPointerDown={(e) => e.preventDefault()} onClick={() => insert(c)}>
              {c}
            </button>
          ))}
        </div>
      )}
    </>
  );
}
