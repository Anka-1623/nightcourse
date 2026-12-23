'use client';

import { useEffect, useState } from 'react';
import { getBoard, useAccount, type BoardRow } from '@/lib/account';
import { flatMoon } from '@/lib/ascii';
import { leagueOf, LEAGUES, nextLeague, weekEnds } from '@/lib/league';
import { useMounted } from '@/lib/use-progress';
import { PillLink } from './motion';

export function LeagueView() {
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
  const next = nextLeague(xp);
  const ends = mounted
    ? weekEnds(new Date()).toLocaleString('en', {
        weekday: 'long',
        hour: 'numeric',
        minute: '2-digit',
      })
    : '';

  return (
    <>
      <section className="chead lhead">
        <div className="say rise">
          <h1>{status === 'in' ? league.name : 'The league'}</h1>
          <p>
            {status !== 'in'
              ? 'Lessons and the Daily Five earn XP. The table starts over every week, your moon keeps growing.'
              : next
                ? `${next.from - xp} XP to ${next.name}.`
                : 'The whole moon is lit. There is nothing above this.'}
          </p>
          <div>
            {status === 'out' && <PillLink href="/account">Sign in to join</PillLink>}
            {status === 'in' && !name && <PillLink href="/account">Pick a name to join</PillLink>}
            {status === 'in' && name && <PillLink href="/daily">Play the Daily Five</PillLink>}
          </div>
        </div>
        <pre className="leaguemoon" aria-hidden="true">
          {flatMoon(56, status === 'in' ? league.share : 0.5)}
        </pre>
      </section>
      <section className="course">
        <div className="mod">
          <div>
            <h2>This week</h2>
            <p>{ends && `Ends ${ends}, your time.`}</p>
          </div>
          <div className="rows">
            {board === null && <p className="note">Loading the table.</p>}
            {board === 'failed' && (
              <p className="note">The table didn’t load. Refresh the page to try again.</p>
            )}
            {Array.isArray(board) && !board.length && (
              <p className="note">Nobody has earned XP this week yet. You could be first.</p>
            )}
            {Array.isArray(board) &&
              board.map((r) => (
                <div key={r.name} className={`row flat ${r.me ? 'at' : ''}`}>
                  <time>{r.place}</time>
                  <span>
                    {r.name} <small>{leagueOf(r.total_xp).name}</small>
                  </span>
                  <i>{r.week_xp} XP</i>
                </div>
              ))}
          </div>
        </div>
        <div className="mod">
          <h2>The moons</h2>
          <div className="rows">
            {LEAGUES.map((l) => (
              <div key={l.name} className="row flat">
                <time>{l.from}</time>
                <span>{l.name}</span>
                <i>{status === 'in' && l.name === league.name ? 'You are here' : ''}</i>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
