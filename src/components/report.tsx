'use client';

import { useState } from 'react';
import { REASONS, report, type Reason } from '@/lib/api';
import { ACCOUNTS, REPO_URL } from '@/lib/site';
import { useDict, useLang } from './lang';

/** Lets people flag a question. Without a server it leads to GitHub. */
export function Report({ question }: { question: string }) {
  const t = useDict().report;
  const lang = useLang();
  const [state, setState] = useState<'closed' | 'open' | 'sent' | 'failed'>('closed');
  const issue = `${REPO_URL}/issues/new?title=${encodeURIComponent(`Question ${question} (${lang})`)}`;

  if (state === 'sent')
    return (
      <p className="report aside" role="status">
        {t.thanks} <a href={issue}>{t.more}</a>
      </p>
    );
  if (state === 'closed')
    return (
      <p className="report aside">
        {ACCOUNTS ? (
          <button onClick={() => setState('open')}>{t.ask}</button>
        ) : (
          <a href={issue}>{t.ask}</a>
        )}
      </p>
    );
  const send = (reason: Reason) =>
    report(question, lang, reason).then(
      () => setState('sent'),
      () => setState('failed'),
    );
  return (
    <div className="report aside" role="group" aria-label={t.title}>
      <span>{t.title}</span>
      {REASONS.map((r) => (
        <button key={r} onClick={() => send(r)}>
          {t.reasons[r]}
        </button>
      ))}
      <a href={issue}>{t.more}</a>
      {state === 'failed' && <span role="alert">{t.failed}</span>}
    </div>
  );
}
