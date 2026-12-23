'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { FRESH } from '@/lib/progress';
import { updateProgress } from '@/lib/use-progress';

export function ResetButton() {
  const router = useRouter();
  const [sure, setSure] = useState(false);

  useEffect(() => {
    if (!sure) return;
    const t = setTimeout(() => setSure(false), 4000);
    return () => clearTimeout(t);
  }, [sure]);

  function onClick() {
    if (!sure) return setSure(true);
    updateProgress(() => FRESH);
    router.push('/');
  }
  return (
    <button className="reset" onClick={onClick}>
      {sure ? 'Tap again to erase lessons, exams and XP' : 'Reset my progress'}
    </button>
  );
}
