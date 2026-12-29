'use client';

import { useState, type FormEvent } from 'react';
import { codeSentTo, enterCode, forgetCode, sendCode } from '@/lib/account';
import { useDict } from './lang';
import { PillButton } from './motion';

const failed = () => 'failed' as const;

/** Signs in with a code from an email. There is no password, and a new address makes an account. */
export function EmailForm() {
  const { account: t, errors } = useDict();
  /* phones often reload the page when somebody comes back from their mail */
  const [sentTo, setSentTo] = useState(codeSentTo);
  const [email, setEmail] = useState(sentTo ?? '');
  const [code, setCode] = useState('');
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);

  async function send(address: string) {
    setBusy(true);
    setNote('');
    const error = await sendCode(address).catch(failed);
    setNote(error ? errors[error] : sentTo ? t.codeAgain : '');
    if (!error) setSentTo(address);
    setBusy(false);
  }
  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!sentTo) return send(email.trim());
    setBusy(true);
    setNote('');
    const error = await enterCode(sentTo, code.replace(/\D/g, '')).catch(failed);
    /* without an error the page moves on by itself */
    setNote(error ? errors[error] : '');
    setBusy(false);
  }
  function change() {
    forgetCode();
    setSentTo(null);
    setCode('');
    setNote('');
  }

  return (
    <form className="nameform" onSubmit={submit}>
      {sentTo ? (
        <label className="field" key="code">
          {t.code}
          <input
            required
            autoFocus
            inputMode="numeric"
            autoComplete="one-time-code"
            pattern="[0-9 ]{6,14}"
            maxLength={14}
            value={code}
            onChange={(e) => setCode(e.target.value)}
          />
        </label>
      ) : (
        <label className="field" key="email">
          {t.email}
          <input
            required
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>
      )}
      <p>{sentTo ? t.codeSent(sentTo) : t.codeNote}</p>
      <PillButton type="submit" disabled={busy}>
        {sentTo ? t.signIn : t.sendCode}
      </PillButton>
      <p role="status">{note}</p>
      {sentTo && (
        <div className="links">
          <button type="button" className="reset" disabled={busy} onClick={() => send(sentTo)}>
            {t.newCode}
          </button>
          <button type="button" className="reset" disabled={busy} onClick={change}>
            {t.otherEmail}
          </button>
        </div>
      )}
    </form>
  );
}
