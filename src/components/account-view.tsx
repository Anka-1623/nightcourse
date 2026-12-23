'use client';

import { useEffect, useState, type FormEvent } from 'react';
import {
  deleteAccount,
  getSignIn,
  PROVIDERS,
  returnToLanguage,
  setName,
  signIn,
  signOut,
  useAccount,
  type Provider,
} from '@/lib/account';
import { leagueOf } from '@/lib/league';
import { EmailForm, NewPassword } from './email-form';
import { Link, useDict } from './lang';
import { PillButton, PillLink } from './motion';

export function AccountView() {
  const { status, recovering } = useAccount();
  useEffect(() => {
    if (status === 'in' || new URLSearchParams(location.search).has('error')) returnToLanguage();
  }, [status]);
  if (status === 'loading') return <section className="panel" />;
  return (
    <section className="panel">
      {status !== 'in' ? <SignedOut /> : recovering ? <NewPassword /> : <SignedIn />}
    </section>
  );
}

function SignedOut() {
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
      <h1>{t.signIn}</h1>
      <p>{t.intro}</p>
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

function SignedIn() {
  const { account: t, league } = useDict();
  const { name, xp, unsaved } = useAccount();
  const [error, setError] = useState('');
  const [sure, setSure] = useState(false);

  return (
    <>
      <h1>{name ?? t.pickName}</h1>
      <p>{name ? t.saved(league.names[leagueOf(xp).id], xp) : t.nameNote}</p>
      {unsaved && <p role="alert">{t.unsaved}</p>}
      <NameForm current={name} />
      <div className="ctas">
        {name && <PillLink href="/league">{t.seeLeague}</PillLink>}
        <PillButton ghost onClick={() => signOut().catch(() => setError(t.stillIn))}>
          {t.signOut}
        </PillButton>
      </div>
      {error && <p role="alert">{error}</p>}
      <button
        className="reset"
        onBlur={() => setSure(false)}
        onClick={() => {
          if (!sure) return setSure(true);
          deleteAccount().catch(() => setError(t.notRemoved));
        }}
      >
        {sure ? t.removeSure : t.remove}
      </button>
    </>
  );
}

function NameForm({ current }: { current: string | null }) {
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
