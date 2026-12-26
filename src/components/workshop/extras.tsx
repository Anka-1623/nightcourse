'use client';

import { useState } from 'react';
import { openHint, sendExtra } from '@/lib/workshop';
import { useDict } from '../lang';
import { TypeIt } from '../practice';
import { SureButton } from './parts';
import { Ask, useSend, type TaskProps } from './tasks';

/** For a team that's stuck. A hint is open for everyone in the team. */
export function Hints({ stage, me, token, refresh }: TaskProps) {
  const t = useDict().workshop.play;
  const { send, note, busy } = useSend({ refresh });
  const all = stage.hints ?? [];
  const open = Math.min(me.hints ?? 0, all.length);
  return (
    <div className="hints">
      {open > 0 && (
        <ol className="tips" aria-live="polite">
          {all.slice(0, open).map((hint) => (
            <li key={hint}>{hint}</li>
          ))}
        </ol>
      )}
      {open < all.length && (
        <SureButton
          key={open}
          ghost
          disabled={busy}
          sure={t.hintSure}
          onSure={() => void send(() => openHint(token, me.stage, open + 1))}
        >
          {t.hint(open + 1, all.length)}
        </SureButton>
      )}
      {note && <p role="alert">{note}</p>}
    </div>
  );
}

/** For people who are done before the others. */
export function Extra({ stage, me, token, refresh }: TaskProps) {
  const t = useDict().workshop.play;
  const { send, note } = useSend({ refresh });
  /** After a reload only the result is left. */
  const [before] = useState(me.extra ?? null);
  const { extra } = stage;
  if (!extra) return null;
  const answer = (good: boolean) => void send(() => sendExtra(token, me.stage, good));
  return (
    <div className="extra">
      <h3>{t.extra}</h3>
      {before === null ? (
        <>
          <p>{t.extraText}</p>
          {'ask' in extra ? (
            <Ask question={extra.ask} onAnswer={answer} />
          ) : (
            <>
              <p>
                <b>{extra.line.prompt}</b>
              </p>
              <TypeIt typing={extra.line} onDone={() => answer(true)} />
            </>
          )}
        </>
      ) : (
        <p>{t.extraIn}</p>
      )}
      {note && <p role="alert">{note}</p>}
    </div>
  );
}
