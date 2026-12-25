'use client';

import { useRef } from 'react';
import type { WriteStep } from '@/content/types';
import { type, type Session } from '@/lib/session';
import { useDict } from './lang';

/** Hard to reach on a phone keyboard. */
const SYMBOLS = ['(', ')', '{', '}', '<', '>', ';', ':', '.', ',', '=', '!', '"', '*', '+', '&'];
const INDENT = /\n( *)$/;

type Props = { step: WriteStep; session: Session; onChange: (next: Session) => void };

export const Write = ({ step, session: s, onChange }: Props) => (
  <CodeField
    code={step.code}
    lines={step.answers[0].split('\n').length}
    text={s.text}
    done={s.solved}
    onChange={(text) => onChange(type(s, text))}
  />
);

type FieldProps = {
  code: string;
  /** How many lines the answer has. */
  lines: number;
  text: string;
  done: boolean;
  onChange: (text: string) => void;
  onEnter?: () => void;
};

/** The code around the gap can't be edited. The gap is a text field. */
export function CodeField({ code, lines, text, done, onChange, onEnter }: FieldProps) {
  const t = useDict().player;
  const field = useRef<HTMLTextAreaElement>(null);
  const [before, after] = code.split('____');
  const indent = INDENT.exec(before)?.[1].length ?? 0;
  const rows = Math.max(lines, text.split('\n').length);

  function insert(symbol: string) {
    const el = field.current!;
    el.setRangeText(symbol, el.selectionStart, el.selectionEnd, 'end');
    el.focus();
    onChange(el.value);
  }

  return (
    <>
      <div className={`codebox write ${done ? 'done' : ''}`}>
        {before.trim() && <pre>{before.replace(INDENT, '')}</pre>}
        <textarea
          ref={field}
          value={text}
          rows={rows}
          data-lines={lines}
          readOnly={done}
          aria-label={t.yourCode}
          style={{ marginLeft: `${indent}ch`, width: `calc(100% - ${indent}ch)` }}
          spellCheck={false}
          autoCapitalize="off"
          autoCorrect="off"
          autoComplete="off"
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key !== 'Enter' || lines > 1) return;
            e.preventDefault();
            if (!onEnter) return;
            /* this Enter checks the code, it shouldn't turn the page as well */
            e.stopPropagation();
            onEnter();
          }}
        />
        {after.trim() && <pre>{after.replace(/^\n/, '')}</pre>}
      </div>
      {!done && (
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
