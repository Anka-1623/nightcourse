'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { FRESH } from '@/lib/progress';
import { stopReminder } from '@/lib/remind';
import { updateProgress } from '@/lib/use-progress';
import { localize } from '@/i18n';
import { useDict, useLang } from './lang';

export function ResetButton() {
  const t = useDict().reset;
  const lang = useLang();
  const router = useRouter();
  const [sure, setSure] = useState(false);

  useEffect(() => {
    if (!sure) return;
    const t = setTimeout(() => setSure(false), 4000);
    return () => clearTimeout(t);
  }, [sure]);

  function onClick() {
    if (!sure) return setSure(true);
    void stopReminder().catch(() => {});
    updateProgress(() => FRESH);
    router.push(localize(lang, '/'));
  }
  return (
    <button className="reset" onClick={onClick}>
      {sure ? t.sure : t.button}
    </button>
  );
}
