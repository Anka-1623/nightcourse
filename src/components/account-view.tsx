'use client';

import { useEffect, useState } from 'react';
import { localize } from '@/i18n';
import { changeProfile, deleteAccount, returnToLanguage, signOut, useAccount } from '@/lib/account';
import { readLook } from '@/lib/avatar';
import { BADGES, earnedBadges, featsOf, MAX_PINS, pinned, togglePin } from '@/lib/badges';
import { leagueOf } from '@/lib/league';
import type { Progress } from '@/lib/progress';
import { useProgress } from '@/lib/use-progress';
import { Avatar } from './avatar';
import { NewPassword } from './email-form';
import { useDict, useLang } from './lang';
import { MoonEditor } from './moon-editor';
import { PillButton, PillLink } from './motion';
import { NextLink } from './next-link';
import { PathPart } from './path-part';
import { PathPicker } from './path-picker';
import { Activity, BadgeWall, FeatRows } from './profile-parts';
import { Pins } from './public-profile';
import { NameForm, SignIn } from './sign-in';

type Titles = Record<number, string>;

export function AccountView({ titles }: { titles: Titles }) {
  const t = useDict().account;
  const { status, recovering } = useAccount();
  const p = useProgress();
  useEffect(() => {
    if (status === 'in' || new URLSearchParams(location.search).has('error')) returnToLanguage();
  }, [status]);
  if (status === 'loading') return <section className="panel" />;
  if (status === 'in' && !recovering) return <SignedIn titles={titles} />;
  return (
    <>
      <section className="panel">
        {recovering ? <NewPassword /> : <SignIn title={t.signIn} text={t.intro} />}
      </section>
      {!recovering && p.done.length > 0 && (
        <section className="course">
          <Record p={p} />
        </section>
      )}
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
