'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { localize } from '@/i18n';
import { useMounted } from '@/lib/use-progress';
import { cleanCode, loadSeat, playPath } from '@/lib/workshop';
import { useDict, useLang } from '../lang';
import { PillButton, PillLink } from '../motion';

/** Where people type the code from the big screen. */
export function CodeDoor() {
  const t = useDict().workshop;
  const lang = useLang();
  const router = useRouter();
  const [code, setCode] = useState('');
  const seat = useMounted() ? loadSeat() : null;
  return (
    <>
      <form
        className="codeform"
        onSubmit={(e) => {
          e.preventDefault();
          if (code.length === 5) router.push(localize(lang, playPath(code)));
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
        <PillButton type="submit" disabled={code.length !== 5}>
          {t.join}
        </PillButton>
      </form>
      <p>{t.codeNote}</p>
      {seat && (
        <PillLink ghost href={playPath(seat.code)}>
          {t.goBack}
        </PillLink>
      )}
    </>
  );
}
