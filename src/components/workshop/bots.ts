'use client';

import { useEffect } from 'react';
import { ownRpc } from '@/lib/account';
import { isAnswer, type View } from '@/lib/workshop';

const BOTS_MS = 2500;

/**
 * Keeps the made-up people of a rehearsal busy. Every page does it that the host may have in front of
 * them, because a browser puts the other tabs to sleep.
 */
export function useBots(view: View | null) {
  const code = view?.rehearsal && view.stage >= 0 && !view.held && !view.ended ? view.code : null;
  useEffect(() => {
    if (!code) return;
    const timer = setInterval(
      () =>
        void ownRpc('workshop_control', { room_code: code, action: 'bots' }).catch((e: unknown) => {
          /* somebody else's room */
          if (e instanceof Error && isAnswer(e.message)) clearInterval(timer);
        }),
      BOTS_MS,
    );
    return () => clearInterval(timer);
  }, [code]);
}
