'use client';

import { useEffect, useState } from 'react';
import { countVisit, isCounted, setCounted } from '@/lib/api';
import { useMounted } from '@/lib/use-progress';
import { useDict } from './lang';

export function VisitCounter() {
  useEffect(countVisit, []);
  return null;
}

/** The switch on the privacy page. */
export function CountSwitch() {
  const t = useDict().privacy;
  const mounted = useMounted();
  const [on, setOn] = useState<boolean | null>(null);
  return (
    <label className="switch">
      <input
        type="checkbox"
        role="switch"
        checked={mounted && (on ?? isCounted())}
        onChange={(e) => {
          setCounted(e.target.checked);
          setOn(isCounted());
        }}
      />
      <span>
        <b>{t.counted}</b>
        <small>{t.countedNote}</small>
      </span>
    </label>
  );
}
