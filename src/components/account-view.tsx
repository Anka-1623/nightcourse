'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { localize } from '@/i18n';
import {
  changeProfile,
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
import { readLook } from '@/lib/avatar';
import { BADGES, earnedBadges, featsOf, MAX_PINS, pinned, togglePin } from '@/lib/badges';
import { leagueOf } from '@/lib/league';
import type { Progress } from '@/lib/progress';
import { useProgress } from '@/lib/use-progress';
import { Avatar } from './avatar';
import { EmailForm, NewPassword } from './email-form';
import { Link, useDict, useLang } from './lang';
import { MoonEditor } from './moon-editor';
import { PillButton, PillLink } from './motion';
import { NextLink } from './next-link';
import { PathPart } from './path-part';
import { PathPicker } from './path-picker';
import { Activity, BadgeWall, FeatRows } from './profile-parts';
import { Pins } from './public-profile';

type Titles = Record<number, string>;

export function AccountView({ titles }: { titles: Titles }) {
  const { status, recovering } = useAccount();
  const p = useProgress();
  useEffect(() => {
    if (status === 'in' || new URLSearchParams(location.search).has('error')) returnToLanguage();
  }, [status]);
  if (status === 'loading') return <section className="panel" />;
  if (status === 'in' && !recovering) return <SignedIn titles={titles} />;
  return (
    <>
      <section className="panel">{recovering ? <NewPassword /> : <SignedOut />}</section>
      {!recovering && p.done.length > 0 && (
        <section className="course">
          <Record p={p} />
        </section>
      )}
    </>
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

/** Badges, days and numbers. Works without an account too. */
function Record({ p }: { p: Progress }) {
  const t = useDict().profile;
  const { status, pins } = useAccount();
  const feats = featsOf(p);
  return (
    <>
      <div className="mod">
        <div>
          <h2>{t.badgesTitle}</h2>
          <p>{t.badgeCount(earnedBadges(feats).length, BADGES.length)}</p>
          {status === 'in' && <p>{t.pinHelp(MAX_PINS)}</p>}
        </div>
        <BadgeWall
          feats={feats}
          pins={pins}
          onPin={status === 'in' ? (id) => changeProfile({ pins: togglePin(pins, id) }) : undefined}
        />
      </div>
      <div className="mod">
        <h2>{t.activity}</h2>
        <div>
          <Activity days={p.days} />
        </div>
      </div>
      <div className="mod">
        <h2>{t.numbers}</h2>
        <FeatRows feats={feats} />
      </div>
    </>
  );
}

function SignedIn({ titles }: { titles: Titles }) {
  const { account: t, league, profile } = useDict();
  const { name, xp, unsaved, look, pins } = useAccount();
  const p = useProgress();
  const feats = featsOf(p);
  /* a new account starts here. If the account didn't load, it may already have a path */
  if (!p.path && !unsaved) return <PathPicker />;

  return (
    <>
      <section className="me">
        <Avatar look={readLook(look, name)} cols={48} />
        <div>
          <h1>{name ?? t.pickName}</h1>
          <p>{name ? profile.line(league.names[leagueOf(xp).id], xp) : t.nameNote}</p>
          {unsaved && <p role="alert">{t.unsaved}</p>}
          <Pins badges={pinned(feats, pins)} />
          {name ? (
            <div className="ctas">
              <NextLink />
              <PillLink ghost href="/league">
                {t.seeLeague}
              </PillLink>
            </div>
          ) : (
            <NameForm current={name} />
          )}
        </div>
      </section>
      <section className="course">
        <PathPart titles={titles} />
        <div className="mod">
          <div>
            <h2>{profile.moon}</h2>
            <p>{profile.moonText}</p>
          </div>
          <MoonEditor feats={feats} />
        </div>
        <Record p={p} />
        <Settings />
      </section>
    </>
  );
}

function Settings() {
  const { account: t, profile } = useDict();
  const lang = useLang();
  const { name, open } = useAccount();
  const [error, setError] = useState('');
  const [sure, setSure] = useState(false);
  const [copied, setCopied] = useState(false);
  const path = `/profile?name=${name}`;

  function copy() {
    navigator.clipboard.writeText(location.origin + localize(lang, path)).then(
      () => setCopied(true),
      () => setError(profile.notCopied),
    );
  }
  return (
    <div className="mod" id="settings">
      <h2>{profile.settings}</h2>
      <div className="settings">
        {name && (
          <>
            <label className="switch">
              <input
                type="checkbox"
                role="switch"
                checked={open}
                onChange={(e) => {
                  setCopied(false);
                  changeProfile({ open: e.target.checked });
                }}
              />
              <span>
                <b>{profile.open}</b>
                <small>{profile.openText}</small>
              </span>
            </label>
            {open && (
              <div className="ctas">
                <PillLink ghost href={path}>
                  {profile.view}
                </PillLink>
                <PillButton ghost onClick={copy}>
                  {copied ? profile.copied : profile.copy}
                </PillButton>
              </div>
            )}
            <NameForm current={name} />
          </>
        )}
        <div className="ctas">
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
      </div>
    </div>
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
