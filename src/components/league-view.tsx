'use client';

import { useEffect, useState } from 'react';
import { getBoard, useAccount, type BoardRow } from '@/lib/account';
import { flatMoon } from '@/lib/ascii';
import { leagueOf, LEAGUES, nextLeague, weekEnds } from '@/lib/league';
import { useMounted } from '@/lib/use-progress';
import { readLook } from '@/lib/avatar';
import { Avatar } from './avatar';
import { Link, useDict, useLang } from './lang';
import { PillLink } from './motion';
import { ShareCard } from './share-card';

export function LeagueView() {
  const t = useDict().league;
  const lang = useLang();
  const { status, name, xp } = useAccount();
  const mounted = useMounted();
  const [board, setBoard] = useState<BoardRow[] | 'failed' | null>(null);

  /* load again once the account has saved, so your own row is up to date */
  useEffect(() => {
    if (status === 'loading') return;
    let live = true;
    getBoard().then(
      (rows) => live && setBoard(rows),
      () => live && setBoard('failed'),
    );
    return () => void (live = false);
  }, [status, name, xp]);

  const league = leagueOf(xp);
  const mine = Array.isArray(board) ? board.find((r) => r.me) : undefined;
  const next = nextLeague(xp);
  const ends = mounted
    ? weekEnds(new Date()).toLocaleString(lang, {
        weekday: 'long',
        hour: 'numeric',
        minute: '2-digit',
      })
    : '';

  return (
    <>
      <section className="chead lhead">
        <div className="say rise">
          <h1>{status === 'in' ? t.names[league.id] : t.title}</h1>
          <p>
            {status !== 'in' ? t.intro : next ? t.toNext(next.from - xp, t.names[next.id]) : t.top}
          </p>
          <div>
            {status === 'out' && <PillLink href="/account">{t.join}</PillLink>}
            {status === 'in' && !name && <PillLink href="/account">{t.pickName}</PillLink>}
            {status === 'in' && name && <PillLink href="/daily">{t.play}</PillLink>}
          </div>
        </div>
        <pre className="leaguemoon" aria-hidden="true">
          {flatMoon(56, status === 'in' ? league.share : 0.5)}
        </pre>
      </section>
      <section className="course">
        <div className="mod">
          <div>
            <h2>{t.week}</h2>
            <p>{ends && t.ends(ends)}</p>
          </div>
          <div className="rows">
            {board === null && <p className="note">{t.loading}</p>}
            {board === 'failed' && <p className="note">{t.failed}</p>}
            {Array.isArray(board) && !board.length && <p className="note">{t.empty}</p>}
            {Array.isArray(board) &&
              board.map((r) => (
                <div key={r.name} className={`row flat ${r.me ? 'at' : ''}`}>
                  <time>{r.place}</time>
                  <span>
                    <Avatar look={readLook(r.look, r.name)} cols={14} />
                    {r.me || r.open ? (
                      <Link href={r.me ? '/account' : `/profile?name=${r.name}`}>{r.name}</Link>
                    ) : (
                      r.name
                    )}{' '}
                    <small>{t.names[leagueOf(r.total_xp).id]}</small>
                  </span>
                  <i>{r.week_xp} XP</i>
                </div>
              ))}
          </div>
        </div>
        {mine && (
          <div className="mod">
            <div>
              <h2>{t.yours}</h2>
              <p>{t.yoursText}</p>
            </div>
            <ShareCard
              card={{
                time: String(mine.place),
                moonShare: Math.max(0.16, league.share),
                title: t.cardTitle(mine.place),
                line: t.cardLine(mine.week_xp, t.names[league.id]),
              }}
              post={t.post(mine.place, mine.week_xp)}
              path="/league"
            />
          </div>
        )}
        <div className="mod">
          <h2>{t.moons}</h2>
          <div className="rows">
            {LEAGUES.map((l) => (
              <div key={l.id} className="row flat">
                <time>{l.from}</time>
                <span>{t.names[l.id]}</span>
                <i>{status === 'in' && l.id === league.id ? t.here : ''}</i>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
