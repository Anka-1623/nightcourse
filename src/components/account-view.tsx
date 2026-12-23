'use client';

import Link from 'next/link';
import { useEffect, useState, type FormEvent } from 'react';
import {
  deleteAccount,
  getProviders,
  PROVIDERS,
  setName,
  signIn,
  signOut,
  useAccount,
  type Provider,
} from '@/lib/account';
import { leagueOf } from '@/lib/league';
import { EMAIL_LOGIN } from '@/lib/site';
import { EmailForm, NewPassword } from './email-form';
import { PillButton, PillLink } from './motion';

export function AccountView() {
  const { status, recovering } = useAccount();
  if (status === 'loading') return <section className="panel" />;
  return (
    <section className="panel">
      {status !== 'in' ? <SignedOut /> : recovering ? <NewPassword /> : <SignedIn />}
    </section>
  );
}

function SignedOut() {
  const [providers, setProviders] = useState<Provider[] | null>(null);
  const [failed, setFailed] = useState(false);
  /* a cancelled sign-in or an expired link comes back with ?error */
  const [returned] = useState(() => new URLSearchParams(location.search).has('error'));
  useEffect(() => {
    getProviders().then(setProviders, () => setFailed(true));
  }, []);

  return (
    <>
      <h1>Sign in</h1>
      <p>
        Keep your progress on every device and join the weekly league. You don’t need an account to
        learn here.
      </p>
      {returned && (
        <p role="alert">That sign-in was cancelled or the link has expired. Try again.</p>
      )}
      <div className="ctas">
        {providers?.map((id) => (
          <PillButton key={id} onClick={() => signIn(id).catch(() => setFailed(true))}>
            Continue with {PROVIDERS[id]}
          </PillButton>
        ))}
      </div>
      {EMAIL_LOGIN && <EmailForm />}
      {!EMAIL_LOGIN && providers?.length === 0 && (
        <p role="status">Sign-in isn’t open yet. Check back soon.</p>
      )}
      {failed && <p role="alert">Sign-in didn’t load. Refresh the page to try again.</p>}
      <p className="src">
        What we store and how to delete it: <Link href="/privacy">Privacy</Link>
      </p>
    </>
  );
}

function SignedIn() {
  const { name, xp, unsaved } = useAccount();
  const [error, setError] = useState('');
  const [sure, setSure] = useState(false);

  return (
    <>
      <h1>{name ?? 'Pick a name'}</h1>
      <p>
        {name
          ? `${leagueOf(xp).name}, ${xp} XP saved.`
          : 'The league shows this name to everyone. It doesn’t have to be your real one.'}
      </p>
      {unsaved && <p role="alert">Your last change isn’t saved yet. We’ll try again.</p>}
      <NameForm current={name} />
      <div className="ctas">
        {name && <PillLink href="/league">See the league</PillLink>}
        <PillButton
          ghost
          onClick={() =>
            signOut().catch(() =>
              setError('Your progress couldn’t be saved, so you’re still signed in. Try again.'),
            )
          }
        >
          Sign out
        </PillButton>
      </div>
      {error && <p role="alert">{error}</p>}
      <button
        className="reset"
        onBlur={() => setSure(false)}
        onClick={() => {
          if (!sure) return setSure(true);
          deleteAccount().catch(() => setError('The account wasn’t deleted. Try again.'));
        }}
      >
        {sure ? 'Tap again to delete your account and progress for good' : 'Delete my account'}
      </button>
    </>
  );
}

function NameForm({ current }: { current: string | null }) {
  const [value, setValue] = useState(current ?? '');
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    const error = await setName(value.trim()).catch(() => 'That didn’t work. Try again.');
    setNote(error ?? 'Saved.');
    setBusy(false);
  }
  return (
    <form className="nameform" onSubmit={submit}>
      <label htmlFor="name">League name</label>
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
          Save
        </PillButton>
      </div>
      <p role="status">{note || '3 to 20 letters, numbers or underscores.'}</p>
    </form>
  );
}
