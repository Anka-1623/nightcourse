'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { calledAt, calledBy, drawEnds, signArt, signName, SPIN_MS, stepMs } from '@/lib/draw';
import { play } from '@/lib/sound';
import { nameIn, type Me, type Screen, type View } from '@/lib/workshop';
import { useDict, useLang } from '../lang';

const TICK_MS = 90;

/** Milliseconds since the draw, on every screen the same. `null` when nothing is being drawn. */
export function useDraw(view: View | null, at: number): number | null {
  const drawn = view?.drawn ?? null;
  const [now, setNow] = useState(0);
  const ms = drawn === null ? null : drawn + Math.max(0, now - at);
  const running = ms !== null && ms < drawEnds(view!.tables);
  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => setNow(Date.now()), TICK_MS);
    return () => clearInterval(timer);
  }, [running]);
  return ms;
}

/** Before a team is called, nobody knows who's in it. Not even the people in it. */
export const isCalled = (me: Me, ms: number | null) =>
  me.team !== null && (ms === null || ms >= calledAt(me.team, me.tables));

/** The blue side of someone's screen. It turns white when their team is called. */
export function OwnDraw({ me, ms }: { me: Me; ms: number | null }) {
  const t = useDict().workshop;
  const lang = useLang();
  const called = isCalled(me, ms);
  const waited = useRef(false);
  useEffect(() => {
    if (!called) waited.current = true;
    /* only phones can do this, and not all of them */
    else if (waited.current) navigator.vibrate?.([120, 60, 240]);
  }, [called]);
  if (!called)
    return (
      <p className="teamnumber spinning" aria-label={t.play.drawing}>
        {1 + (Math.floor((ms ?? 0) / TICK_MS) % Math.max(1, me.tables))}
      </p>
    );
  const share = ms === null ? 1 : Math.min(1, (ms - calledAt(me.team!, me.tables)) / 1200);
  return (
    <div className="called">
      <pre aria-hidden="true">{signArt(me.team!, share)}</pre>
      <p>{signName(me.team!, lang)}</p>
      <p className="teamnumber">{me.team}</p>
    </div>
  );
}

/** The big screen: names tumble, then one team after the other is called. */
export function WallDraw({ s, ms }: { s: Screen; ms: number }) {
  const words = useDict().workshop;
  const lang = useLang();
  const teams = useMemo(
    () =>
      s.teams.map(({ team }) => ({
        team,
        names: (s.seated ?? [])
          .filter((p) => p.team === team)
          .map((p) => nameIn(s, p.number, lang)),
      })),
    [s, lang],
  );
  const all = useMemo(() => teams.flatMap((x) => x.names), [teams]);
  const called = calledBy(ms, s.tables);
  const beat = ms < SPIN_MS ? Math.floor(ms / 280) : -1;
  useEffect(() => {
    if (beat >= 0) play('tick');
  }, [beat]);
  const before = useRef<number | null>(null);
  useEffect(() => {
    if (before.current !== null && called > before.current) play('call');
    before.current = called;
  }, [called]);

  const over = ms >= drawEnds(s.tables);
  if (!called)
    return (
      <div className="drawing">
        <h1>{words.screen.drawing}</h1>
        <p className="tumble" aria-hidden="true">
          {all.length > 0 && all[(Math.floor(ms / TICK_MS) * 7) % all.length]}
        </p>
      </div>
    );
  const now = teams[called - 1];
  const share = Math.min(1, (ms - calledAt(called, s.tables)) / (stepMs(s.tables) * 0.6));
  return (
    <div className={`drawing ${over ? 'over' : ''}`}>
      {!over && now && (
        <section className="nowcalled" key={now.team} role="status">
          <pre aria-hidden="true">{signArt(now.team, share)}</pre>
          <div>
            <h1>{words.team(now.team)}</h1>
            <p>{signName(now.team, lang)}</p>
            <p className="who">{now.names.join(', ')}</p>
          </div>
        </section>
      )}
      <ol className={`seating ${teams.length > 12 ? 'many' : teams.length < 7 ? 'few' : ''}`}>
        {teams.slice(0, over ? called : called - 1).map((x) => (
          <li key={x.team}>
            <b>{x.team}</b>
            <span>
              {signName(x.team, lang)}
              <small>{x.names.join(', ')}</small>
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
