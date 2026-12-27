'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { WorkshopTheme } from '@/content/workshops/types';
import { localize } from '@/i18n';
import { bigTime } from '@/lib/ascii';
import { useMounted } from '@/lib/use-progress';
import {
  clock,
  getScreen,
  nameIn,
  playLink,
  useAwake,
  useLeft,
  useLive,
  useRoomCode,
  type Screen,
} from '@/lib/workshop';
import { AsciiArt } from '../ascii-art';
import { useDict, useLang } from '../lang';
import { NightCity, type Wish } from './city';
import { bar, Moon, Qr } from './parts';
import { Prompts } from './waiting';

const EVERY_MS = 2000;

/** For the projector. It only shows what the whole room may see. */
export function WorkshopScreen({ themes }: { themes: WorkshopTheme[] }) {
  return useMounted() ? <Big themes={themes} /> : <main className="wall" />;
}

function Big({ themes }: { themes: WorkshopTheme[] }) {
  const t = useDict().workshop;
  const code = useRoomCode();
  const live = useLive(
    useCallback(() => getScreen(code), [code]),
    EVERY_MS,
  );
  const s = live.data;
  const stage = s ? themes.find((x) => x.id === s.theme)?.stages[s.stage] : undefined;
  const [wide, setWide] = useState(false);
  useAwake(true);
  useEffect(() => {
    const change = () => setWide(document.fullscreenElement !== null);
    document.addEventListener('fullscreenchange', change);
    return () => document.removeEventListener('fullscreenchange', change);
  }, []);

  return (
    <main className="wall">
      <header>
        <b>Nightcourse</b>
        {s?.rehearsal && <span>{t.screen.rehearsal}</span>}
        {s && s.stage >= 0 && !s.ended && <span className="roomcode">{s.code}</span>}
        {live.lost && <span role="status">{t.lost}</span>}
        {!wide && document.fullscreenEnabled && (
          <button onClick={() => void document.documentElement.requestFullscreen().catch(() => {})}>
            {t.screen.full}
          </button>
        )}
      </header>
      {!s ? (
        <h1>{live.problem ? t.problems[live.problem] : ''}</h1>
      ) : s.ended ? (
        <Thanks s={s} />
      ) : s.held ? (
        <h1 className="lookup">{t.screen.held}</h1>
      ) : s.stage < 0 || !stage ? (
        <Lobby s={s} />
      ) : (
        <Running s={s} at={live.at} stage={stage} />
      )}
    </main>
  );
}

function Lobby({ s }: { s: Screen }) {
  const t = useDict().workshop.screen;
  const lang = useLang();
  const words = useRef<HTMLDivElement>(null);
  const code = useRef<HTMLDivElement>(null);
  const here = s.arrived ?? [];
  const known = useRef<Set<number> | null>(null);
  const [wishes, setWishes] = useState<Wish[]>([]);
  /* a star for everyone who came in since the last look, and for everyone who sent one */
  useEffect(() => {
    const before = known.current;
    const now = s.arrived ?? [];
    known.current = new Set([...(before ?? []), ...now]);
    const fresh = [
      ...(before ? now.filter((n) => !before.has(n)).map((n) => [`in-${n}`, n] as const) : []),
      ...(s.waves ?? []).map((w) => [`${w.number}-${w.at}`, w.number] as const),
    ].map(([key, n]) => ({ key, text: nameIn(s, n, lang) }));
    if (fresh.length)
      setWishes((all) => {
        const old = new Set(all.map((w) => w.key));
        return [...all, ...fresh.filter((w) => !old.has(w.key))].slice(-120);
      });
  }, [s, lang]);
  return (
    <>
      <NightCity
        lit={here}
        wishes={wishes}
        names={here.map((n) => nameIn(s, n, lang)).join('   ')}
        front={words}
        code={code}
      />
      <div className="lobby">
        <div ref={code}>
          <Qr text={playLink(lang, s.code)} label={s.code} />
        </div>
        <div className="joinhere" ref={words}>
          <p>
            {t.joinAt} <b>{location.host + localize(lang, '/workshop')}</b>
            <br />
            {t.andType}
          </p>
          <p className="hugecode">{s.code}</p>
          <p role="status">{t.here(s.here)}</p>
          <Prompts />
        </div>
      </div>
    </>
  );
}

/** Seals and vaults that were opened since the last look, shown one after the other. */
function useFallen(s: Screen): number | null {
  const known = useRef<Set<number> | null>(null);
  const [queue, setQueue] = useState<number[]>([]);
  useEffect(() => {
    const open = [
      ...s.teams.filter((x) => x.open),
      ...(s.vaults ?? []).filter((x) => x.by !== null),
    ].map((x) => x.team);
    const before = known.current;
    known.current = new Set(open);
    if (!before) return;
    const fresh = open.filter((team) => !before.has(team));
    if (fresh.length) setQueue((q) => [...q, ...fresh]);
  }, [s]);
  const first = queue[0] ?? null;
  useEffect(() => {
    if (first === null) return;
    const timer = setTimeout(() => setQueue((q) => q.slice(1)), 3000);
    return () => clearTimeout(timer);
  }, [first]);
  return first;
}

function Running({
  s,
  at,
  stage,
}: {
  s: Screen;
  at: number;
  stage: WorkshopTheme['stages'][number];
}) {
  const words = useDict().workshop;
  const t = words.screen;
  const left = useLeft({ data: s, at });
  const fallen = useFallen(s);
  const first = s.vaults?.find((x) => x.team === fallen)?.by;
  const talk = stage.kind === 'talk' || stage.kind === 'seats';
  const raid = stage.kind === 'raid';
  const together = stage.kind === 'together';
  const all = Math.max(s.here, s.lit, 1);
  const finished = s.teams.filter((x) => x.done >= 100).length;
  return (
    <div className={`running ${talk ? 'talk' : ''}`}>
      <section>
        <h1>{stage.title}</h1>
        {stage.body.map((p) => (
          <p key={p}>{p}</p>
        ))}
        {left !== null && (
          <pre className="countdown-big" role="timer" aria-label={clock(left)}>
            {bigTime(clock(left))}
          </pre>
        )}
      </section>
      <section>
        {together ? (
          <div className="shared">
            <Moon share={s.lit / all} cols={84} />
            <p>{s.lit >= all ? t.moonFull : t.lit(s.lit, all)}</p>
          </div>
        ) : talk ? (
          stage.kind === 'seats' ? (
            <ol className="tablenumbers">
              {s.teams.map((x) => (
                <li key={x.team}>{x.team}</li>
              ))}
            </ol>
          ) : (
            stage.art && <AsciiArt className="art" art={stage.art} scramble />
          )
        ) : (
          <>
            <ul className={`teambars ${s.teams.length > 10 ? 'many' : ''}`}>
              {s.teams.map((x) => (
                <li key={x.team} className={!raid && x.done >= 100 ? 'ok' : ''}>
                  <b>{words.team(x.team)}</b>
                  {raid ? (
                    <span className={x.open ? 'fallen' : ''}>
                      {x.sealed ? (x.open ? t.open : t.holds) : '-'}
                    </span>
                  ) : (
                    <pre aria-label={`${x.done}%`}>{bar(x.done, 16)}</pre>
                  )}
                </li>
              ))}
            </ul>
            {raid && !!s.vaults?.length && (
              <ul className="vaults">
                {s.vaults.map((x) => (
                  <li key={x.team}>
                    <b>{words.team(x.team)}</b>{' '}
                    <span className={x.by === null ? '' : 'fallen'}>
                      {x.by === null ? t.holds : words.team(x.by)}
                    </span>
                  </li>
                ))}
              </ul>
            )}
            {!raid && <p>{t.teamsDone(finished, s.teams.length)}</p>}
            {stage.kind === 'quiz' && s.lit > 0 && s.right !== null && (
              <p>{t.right(Math.round((100 * s.right) / (s.lit * stage.ask.length)))}</p>
            )}
          </>
        )}
      </section>
      {!talk && !together && s.top.length > 0 && <Top s={s} />}
      {raid && fallen !== null && (
        <p key={fallen} className="fell" role="status">
          {t.fell(words.team(fallen))}
          {first && <small>{t.firstIn(words.team(first))}</small>}
        </p>
      )}
    </div>
  );
}

function Top({ s }: { s: Screen }) {
  const t = useDict().workshop;
  return (
    <footer className="top3">
      <span>{t.screen.top}</span>
      <ol>
        {s.top.map((x) => (
          <li key={x.team}>
            <b>{t.team(x.team)}</b> {t.points(x.points)}
          </li>
        ))}
      </ol>
    </footer>
  );
}

function Thanks({ s }: { s: Screen }) {
  const t = useDict().workshop.screen;
  return (
    <div className="running">
      <section>
        <h1>{t.over}</h1>
        <p>{t.overText}</p>
      </section>
      <section className="shared">
        <Moon share={1} cols={84} />
      </section>
      <Top s={s} />
    </div>
  );
}
