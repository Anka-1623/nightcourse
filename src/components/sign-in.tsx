'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { getSignIn, PROVIDERS, setName, signIn, type Provider } from '@/lib/account';
import { EmailForm } from './email-form';
import { Link, useDict } from './lang';
import { PillButton } from './motion';

/** Every way to sign in or make an account. */
export function SignIn({ title, text }: { title: string; text: string }) {
  const t = useDict().account;
  const [ways, setWays] = useState<{ providers: Provider[]; email: boolean } | null>(null);
  const [failed, setFailed] = useState(false);
  /* a cancelled sign-in or an expired link comes back with ?error */
  const [returned] = useState(() => new URLSearchParams(location.search).has('error'));
  useEffect(() => {
    getSignIn().then(setWays, () => setFailed(true));
  }, []);

  return (
    <>
      <h1>{title}</h1>
      <p>{text}</p>
      {returned && <p role="alert">{t.cancelled}</p>}
      <div className="ctas">
        {ways?.providers.map((id) => (
          <PillButton key={id} onClick={() => signIn(id).catch(() => setFailed(true))}>
            {t.continueWith(PROVIDERS[id])}
          </PillButton>
        ))}
      </div>
      {ways?.email && <EmailForm />}
      {ways && !ways.email && !ways.providers.length && <p role="status">{t.closed}</p>}
      {failed && <p role="alert">{t.notLoaded}</p>}
      <p className="src">
        {t.privacy((text) => (
          <Link href="/privacy">{text}</Link>
        ))}
      </p>
    </>
  );
}

/** `onSaved` is for places that go on once there's a name. */
export function NameForm({ current, onSaved }: { current: string | null; onSaved?: () => void }) {
  const { account: t, errors } = useDict();
  const [value, setValue] = useState(current ?? '');
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    const error = await setName(value.trim()).catch(() => 'failed' as const);
    setNote(error ? errors[error] : t.savedNote);
    setBusy(false);
    if (!error) onSaved?.();
  }
  return (
    <form className="nameform" onSubmit={submit}>
      <label htmlFor="name">{t.leagueName}</label>
      <div>
        <input
          id="name"
          value={value}
          maxLength={20}
          autoComplete="nickname"
          spellCheck={false}
          onChange={(e) => {
            setValue(e.target.value);
            setNote('');
          }}
        />
        <PillButton type="submit" disabled={busy || !value.trim() || value.trim() === current}>
          {t.save}
        </PillButton>
      </div>
      <p role="status">{note || t.nameRule}</p>
    </form>
  );
}
