'use client';

import { currentStreak, MAX_DUST } from '@/lib/progress';
import { useProgress } from '@/lib/use-progress';
import { useDict } from './lang';

export function Stats() {
  const t = useDict().stats;
  const p = useProgress();
  const streak = currentStreak(p, new Date());
  return (
    <div className="stats">
      {streak > 0 && <span>{t.streak(streak)}</span>}
      {p.xp > 0 && <span className="xp">{p.xp} XP</span>}
      <span title={t.dust}>
        DUST{' '}
        <pre role="img" aria-label={t.dustOf(p.dust, MAX_DUST)}>
          [{'#'.repeat(p.dust).padEnd(MAX_DUST, '.')}]
        </pre>
      </span>
    </div>
  );
}
