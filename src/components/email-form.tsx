'use client';

import { useState, type FormEvent, type InputHTMLAttributes } from 'react';
import { sendReset, setPassword, signInWithEmail, signUpWithEmail } from '@/lib/account';
import { EMAIL_SENDING } from '@/lib/site';
import { PillButton } from './motion';

const MIN_PASSWORD = 8;
const FAILED = 'That didn’t work. Try again.';

const MODES = {
  in: { button: 'Sign in', sent: '' },
  up: {
    button: 'Create account',
    sent: 'Check your email and open the link in this browser. Already have an account? Sign in instead.',
  },
  forgot: {
    button: 'Email me a reset link',
    sent: 'If that address has an account, a link is on its way. Open it in this browser.',
  },
};
type Mode = keyof typeof MODES;

function Field({ label, ...input }: { label: string } & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="field">
      {label}
      <input required {...input} />
    </label>
  );
}

export function EmailForm() {
  const [mode, setMode] = useState<Mode>('in');
  const [email, setEmail] = useState('');
  const [password, setPass] = useState('');
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    const send = { in: signInWithEmail, up: signUpWithEmail, forgot: sendReset }[mode];
    const error = await send(email.trim(), password).catch(() => FAILED);
    setNote(error ?? (EMAIL_SENDING ? MODES[mode].sent : ''));
    setBusy(false);
  }
  const link = (to: Mode, text: string) =>
    mode !== to && (
      <button
        type="button"
        className="reset"
        onClick={() => {
          setMode(to);
          setNote('');
        }}
      >
        {text}
      </button>
    );

  return (
    <form className="nameform" onSubmit={submit}>
      <Field
        label="Email"
        type="email"
        autoComplete="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      {mode !== 'forgot' && (
        <Field
          label={mode === 'up' ? `Password, at least ${MIN_PASSWORD} characters` : 'Password'}
          type="password"
          minLength={mode === 'up' ? MIN_PASSWORD : undefined}
          maxLength={72}
          autoComplete={mode === 'up' ? 'new-password' : 'current-password'}
          value={password}
          onChange={(e) => setPass(e.target.value)}
        />
      )}
      {mode === 'up' && !EMAIL_SENDING && (
        <p>We can’t reset a forgotten password, so keep it somewhere safe.</p>
      )}
      <PillButton type="submit" disabled={busy}>
        {MODES[mode].button}
      </PillButton>
      <p role="status">{note}</p>
      <div className="links">
        {link('in', 'Sign in')}
        {link('up', 'Create an account')}
        {EMAIL_SENDING && link('forgot', 'Forgot your password?')}
      </div>
    </form>
  );
}

/** Shown after opening a reset link. */
export function NewPassword() {
  const [password, setPass] = useState('');
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setNote((await setPassword(password).catch(() => FAILED)) ?? '');
    setBusy(false);
  }
  return (
    <>
      <h1>New password</h1>
      <form className="nameform" onSubmit={submit}>
        <Field
          label={`At least ${MIN_PASSWORD} characters`}
          type="password"
          minLength={MIN_PASSWORD}
          maxLength={72}
          autoComplete="new-password"
          value={password}
          onChange={(e) => setPass(e.target.value)}
        />
        <PillButton type="submit" disabled={busy}>
          Save password
        </PillButton>
        <p role="status">{note}</p>
      </form>
    </>
  );
}
