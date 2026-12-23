'use client';

import { currentStreak, MAX_DUST } from '@/lib/progress';
import { useProgress } from '@/lib/use-progress';

export function Stats() {
  const p = useProgress();
  const streak = currentStreak(p, new Date());
  return (
    <div className="stats">
      {streak > 0 && (
        <span>
          {streak} day{streak > 1 && 's'}
        </span>
      )}
      {p.xp > 0 && <span>{p.xp} XP</span>}
      <span title="Hints cost 1 DUST. One comes back every minute.">
        DUST{' '}
        <pre role="img" aria-label={`${p.dust} of ${MAX_DUST}`}>
          [{'#'.repeat(p.dust).padEnd(MAX_DUST, '.')}]
        </pre>
      </span>
    </div>
  );
}
