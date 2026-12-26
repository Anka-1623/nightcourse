'use client';

import { useState, type FormEvent, type InputHTMLAttributes } from 'react';
import { sendReset, setPassword, signInWithEmail, signUpWithEmail } from '@/lib/account';
import { EMAIL_SENDING } from '@/lib/site';
import { useDict } from './lang';
import { PillButton } from './motion';

const MIN_PASSWORD = 8;
const failed = () => 'failed' as const;
type Mode = 'in' | 'up' | 'forgot';

function Field({ label, ...input }: { label: string } & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="field">
      {label}
      <input required {...input} />
    </label>
  );
}

export function EmailForm() {
  const { account: t, errors } = useDict();
  const modes = {
    in: { button: t.signIn, sent: '' },
    up: { button: t.createButton, sent: t.created },
    forgot: { button: t.forgotButton, sent: t.forgotSent },
  };
  const [mode, setMode] = useState<Mode>('in');
  const [email, setEmail] = useState('');
  const [password, setPass] = useState('');
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    const send = { in: signInWithEmail, up: signUpWithEmail, forgot: sendReset }[mode];
    const error = await send(email.trim(), password).catch(failed);
    setNote(error ? errors[error] : EMAIL_SENDING ? modes[mode].sent : '');
    /* the address has to be confirmed first, and after that it's an ordinary sign-in */
    if (!error && mode === 'up' && EMAIL_SENDING) setMode('in');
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
        label={t.email}
        type="email"
        autoComplete="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      {mode !== 'forgot' && (
        <Field
          label={mode === 'up' ? t.newPassword(MIN_PASSWORD) : t.password}
          type="password"
          minLength={mode === 'up' ? MIN_PASSWORD : undefined}
          maxLength={72}
          autoComplete={mode === 'up' ? 'new-password' : 'current-password'}
          value={password}
          onChange={(e) => setPass(e.target.value)}
        />
      )}
      {mode === 'up' && !EMAIL_SENDING && <p>{t.noReset}</p>}
      <PillButton type="submit" disabled={busy}>
        {modes[mode].button}
      </PillButton>
      <p role="status">{note}</p>
      <div className="links">
        {link('in', t.signIn)}
        {link('up', t.create)}
        {EMAIL_SENDING && link('forgot', t.forgot)}
      </div>
    </form>
  );
}

/** Shown after opening a reset link. */
export function NewPassword() {
  const { account: t, errors } = useDict();
  const [password, setPass] = useState('');
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    const error = await setPassword(password).catch(failed);
    setNote(error ? errors[error] : '');
    setBusy(false);
  }
  return (
    <>
      <h1>{t.resetTitle}</h1>
      <form className="nameform" onSubmit={submit}>
        <Field
          label={t.resetLabel(MIN_PASSWORD)}
          type="password"
          minLength={MIN_PASSWORD}
          maxLength={72}
          autoComplete="new-password"
          value={password}
          onChange={(e) => setPass(e.target.value)}
        />
        <PillButton type="submit" disabled={busy}>
          {t.resetButton}
        </PillButton>
        <p role="status">{note}</p>
      </form>
    </>
  );
}
