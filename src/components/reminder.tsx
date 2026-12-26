'use client';

import { useEffect, useState } from 'react';
import {
  canRemind,
  isReminded,
  startReminder,
  stopReminder,
  updateReminder,
  type Outcome,
} from '@/lib/remind';
import { getProgress, useMounted, useProgress } from '@/lib/use-progress';
import { useDict, useLang } from './lang';

export function ReminderUpdater() {
  const lang = useLang();
  const mounted = useMounted();
  const { lastDay } = useProgress();
  useEffect(() => {
    if (mounted) void updateReminder(lang, lastDay);
  }, [mounted, lang, lastDay]);
  return null;
}

/** With `always`, it also shows up where the browser can't do it, and says so. */
export function ReminderSwitch({ always = false }: { always?: boolean }) {
  const t = useDict().reminder;
  const lang = useLang();
  const mounted = useMounted();
  const [state, setState] = useState<Outcome | 'off' | 'busy' | null>(null);
  if (!mounted) return null;
  const able = canRemind();
  if (!able && !always) return null;
  const now = state ?? (isReminded() ? 'on' : 'off');

  async function change(on: boolean) {
    setState('busy');
    if (on) return setState(await startReminder(lang, getProgress().lastDay));
    await stopReminder().catch(() => {});
    setState('off');
  }
  const note = !able
    ? t.unable
    : now === 'denied' || now === 'failed' || now === 'on'
      ? t[now]
      : t.note;
  return (
    <label className="switch">
      <input
        type="checkbox"
        role="switch"
        disabled={!able || now === 'busy'}
        checked={now === 'on'}
        onChange={(e) => change(e.target.checked)}
      />
      <span>
        <b>{t.title}</b>
        <small aria-live="polite">{note}</small>
      </span>
    </label>
  );
}
