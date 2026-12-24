'use client';

import { useEffect, useState } from 'react';
import { useDict } from './lang';
import { PillButton } from './motion';

export function CopyButton({ text, label }: { text: () => string; label: string }) {
  const t = useDict().share;
  const [state, setState] = useState<'copied' | 'failed' | null>(null);
  useEffect(() => {
    if (!state) return;
    const timer = setTimeout(() => setState(null), 2500);
    return () => clearTimeout(timer);
  }, [state]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text());
      setState('copied');
    } catch {
      setState('failed');
    }
  }
  return (
    <PillButton ghost onClick={copy}>
      <span aria-live="polite">{state ? t[state] : label}</span>
    </PillButton>
  );
}
