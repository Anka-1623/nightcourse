'use client';

import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { getProfile, type PublicProfile } from '@/lib/account';
import { readLook } from '@/lib/avatar';
import { BADGES, earnedBadges, pinned } from '@/lib/badges';
import { leagueOf } from '@/lib/league';
import { Avatar } from './avatar';
import { useDict, useLang } from './lang';
import { PillLink } from './motion';
import { BadgeWall, Face, FeatRows } from './profile-parts';

export function PublicProfileView() {
  const { profile: t, league, nav } = useDict();
  const lang = useLang();
  const name = useSearchParams().get('name') ?? '';
  const [found, setFound] = useState<{ name: string; is: PublicProfile | null | 'failed' }>();

  useEffect(() => {
    let live = true;
    getProfile(name).then(
      (is) => live && setFound({ name, is }),
      () => live && setFound({ name, is: 'failed' }),
    );
    return () => void (live = false);
  }, [name]);

  if (found?.name !== name) return <section className="panel" />;
  const who = found.is;
  if (!who || who === 'failed')
    return (
      <section className="panel">
        <h1>{who ? t.failedTitle : t.closedTitle}</h1>
        <p>{who ? t.failedText : t.closedText}</p>
        <PillLink href="/league">{nav.league}</PillLink>
      </section>
    );

  const [year, month] = who.since.split('-').map(Number);
  const since = new Date(year, month - 1).toLocaleDateString(lang, {
    month: 'long',
    year: 'numeric',
  });
  return (
    <>
      <section className="me">
        <Avatar look={readLook(who.look, who.name)} cols={48} />
        <div className="rise">
          <h1>{who.name}</h1>
          <p>{t.line(league.names[leagueOf(who.xp).id], who.xp)}</p>
          <p className="note">{t.since(since)}</p>
          <Pins badges={pinned(who, who.pins)} />
        </div>
      </section>
      <section className="course">
        <div className="mod">
          <div>
            <h2>{t.badgesTitle}</h2>
            <p>{t.badgeCount(earnedBadges(who).length, BADGES.length)}</p>
          </div>
          <BadgeWall feats={who} />
        </div>
        <div className="mod">
          <h2>{t.numbers}</h2>
          <FeatRows feats={who} />
        </div>
      </section>
    </>
  );
}

export function Pins({ badges }: { badges: ReturnType<typeof pinned> }) {
  const t = useDict().profile;
  if (!badges.length) return null;
  return (
    <ul className="pins">
      {badges.map((b) => (
        <li key={b.id}>
          <Face face={b.face} />
          {t.badges[b.id].name}
        </li>
      ))}
    </ul>
  );
}
