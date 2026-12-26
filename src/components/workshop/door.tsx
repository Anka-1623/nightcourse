'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { localize } from '@/i18n';
import { useMounted } from '@/lib/use-progress';
import { cleanCode, keepSeat, loadSeat, playPath } from '@/lib/workshop';
import { useDict, useLang } from '../lang';
import { PillButton, PillLink } from '../motion';
import { useJoin } from './parts';

/** Where people type the code from the big screen. */
export function CodeDoor() {
  const t = useDict().workshop;
  const lang = useLang();
  const router = useRouter();
  const [code, setCode] = useState('');
  const go = (to: string) => router.push(localize(lang, playPath(to)));
  const { busy, problem, enter } = useJoin((seat) => {
    keepSeat(seat);
    go(seat.code);
  });
  const seat = useMounted() ? loadSeat() : null;
  return (
    <>
      <form
        className="codeform"
        onSubmit={(e) => {
          e.preventDefault();
          if (code.length !== 5 || busy) return;
          /* somebody who's in already shouldn't take a second seat */
          if (code === seat?.code) go(code);
          else void enter(code);
        }}
      >
        <input
          value={code}
          aria-label={t.code}
          placeholder="ABCDE"
          autoComplete="off"
          autoCapitalize="characters"
          spellCheck={false}
          onChange={(e) => setCode(cleanCode(e.target.value))}
        />
        <PillButton type="submit" disabled={busy || code.length !== 5}>
          {busy ? t.joining : t.join}
        </PillButton>
      </form>
      {problem && <p role="alert">{problem}</p>}
      <p>{t.codeNote}</p>
      {seat && !busy && (
        <PillLink ghost href={playPath(seat.code)}>
          {t.goBack}
        </PillLink>
      )}
    </>
  );
}
