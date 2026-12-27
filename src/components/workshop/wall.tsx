'use client';

import { useEffect, useState } from 'react';
import type { Stage } from '@/content/workshops/types';
import { bigTime } from '@/lib/ascii';
import { ownRpc, useAccount } from '@/lib/account';
import { review, type Idea } from '@/lib/design';
import { signArt, signName } from '@/lib/draw';
import { isQuiet, moveOn } from '@/lib/lead';
import { play } from '@/lib/sound';
import { clock, type Screen } from '@/lib/workshop';
import { useDict, useLang } from '../lang';
import { bar, Moon } from './parts';
import { byVotes, DesignPiles, sumOf } from './stages';

/* ---------- what the room says ---------- */

export function WallVote({ s, stage }: { s: Screen; stage: Extract<Stage, { kind: 'vote' }> }) {
  const t = useDict().workshop.screen;
  const vote = stage.votes[s.slide];
  const { tally } = s;
  const all = tally ? sumOf(tally) : 0;
  useEffect(() => {
    if (tally) play('reveal');
    // the numbers don't change any more once they're shown
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [!tally]);
  return (
    <section className="wallvote">
      <ul className="teambars">
        {vote.options.map((option, i) => {
          const n = tally?.[i] ?? 0;
          return (
            <li key={option} className={tally && i === vote.answer ? 'ok' : ''}>
              <b>{'ABCD'[i]}</b>
              <span>{option}</span>
              {tally && (
                <pre aria-label={`${n}`}>
                  {bar(all ? (100 * n) / all : 0, 12)} {String(n).padStart(2)}
                </pre>
              )}
            </li>
          );
        })}
      </ul>
      {tally ? <p className="why">{vote.why}</p> : <p>{t.voted(s.lit, s.here)}</p>}
    </section>
  );
}

/* ---------- teams on stage ---------- */

const TURN_S = 45;
/** After that the big screen says what it noticed. The team has had time to explain it. */
const SPY_S = 30;

export function WallShow({ s, ideas }: { s: Screen; ideas: Idea[] }) {
  const words = useDict().workshop;
  const t = words.screen;
  const designs = s.designs ?? [];
  const now = designs[s.slide];
  if (!designs.length) return <p>{words.play.noDesigns}</p>;
  if (now) return <OneTeam key={now.team} design={now} ideas={ideas} held={s.held} />;
  const { tally } = s;
  return (
    <section className="wallvote" key={tally ? 'result' : 'vote'}>
      <ul className={`teambars ${designs.length > 10 ? 'many' : ''}`}>
        {(tally ? byVotes(designs, tally) : designs).map((d, i) => (
          <li key={d.team} className={tally && i === 0 ? 'ok' : ''}>
            <b>{words.team(d.team)}</b>
            <span>{review(ideas, d).idea.name}</span>
            {tally && <span>{t.votes(tally[d.team] ?? 0)}</span>}
          </li>
        ))}
      </ul>
      {!tally && <p>{t.voted(s.lit, s.here)}</p>}
      {tally && <Fanfare />}
    </section>
  );
}
function Fanfare() {
  useEffect(() => play('win'), []);
  return null;
}

function OneTeam({
  design,
  ideas,
  held,
}: {
  design: { team: number; picks: number[] };
  ideas: Idea[];
  held: boolean;
}) {
  const t = useDict().workshop.screen;
  const [gone, setGone] = useState(0);
  useEffect(() => play('call'), []);
  useEffect(() => {
    if (held || gone >= TURN_S) return;
    const timer = setTimeout(() => setGone(gone + 1), 1000);
    return () => clearTimeout(timer);
  }, [gone, held]);
  const { leaked, unchecked } = review(ideas, design);
  return (
    <section className="wallvote">
      <DesignPiles ideas={ideas} design={design} />
      {gone >= SPY_S ? (
        <div className="spy" role="status">
          {!leaked.length && !unchecked.length && <p>{t.spyNothing}</p>}
          {leaked.map((f) => (
            <p key={f.name}>
              <b>
                {t.spyFound}: {f.name}.
              </b>{' '}
              {f.why}
            </p>
          ))}
          {unchecked.map((f) => (
            <p key={f.name}>
              <b>
                {t.spyDoubt}: {f.name}.
              </b>{' '}
              {f.why}
            </p>
          ))}
        </div>
      ) : (
        <pre className="turn" role="timer" aria-label={clock(TURN_S - gone)}>
          {bigTime(clock(TURN_S - gone))}
        </pre>
      )}
    </section>
  );
}

/* ---------- the end ---------- */

const PLACE_MS = 3600;

/** Third, second, first. Nobody has seen the ranking for a while. */
export function Ceremony({ s }: { s: Screen }) {
  const words = useDict().workshop;
  const t = words.screen;
  const lang = useLang();
  const places = s.top.length;
  /* 0: suspense. Then one place after the other, and the thanks at the end. */
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (step > places) return;
    const timer = setTimeout(() => setStep(step + 1), step === places ? PLACE_MS * 2 : PLACE_MS);
    return () => clearTimeout(timer);
  }, [step, places]);
  useEffect(() => {
    if (step > 0 && step <= places) play(step === places ? 'win' : 'drum');
  }, [step, places]);

  if (step > places || !places)
    return (
      <div className="running">
        <section>
          <h1>{t.over}</h1>
          <p>{t.overText}</p>
        </section>
        <section className="shared">
          <Moon share={1} cols={84} />
        </section>
        <footer className="top3">
          <ol>
            {s.top.map((x) => (
              <li key={x.team}>
                <b>
                  {words.team(x.team)}, {signName(x.team, lang)}
                </b>{' '}
                {words.points(x.points)}
              </li>
            ))}
          </ol>
        </footer>
      </div>
    );
  const place = places - step;
  const team = s.top[place];
  return (
    <div className="drawing">
      {step === 0 ? (
        <h1>{t.over}</h1>
      ) : (
        <section className={`nowcalled ${place === 0 ? 'winner' : ''}`} key={step} role="status">
          <pre aria-hidden="true">{signArt(team.team)}</pre>
          <div>
            <p>{[t.first, t.second, t.third][place]}</p>
            <h1>{words.team(team.team)}</h1>
            <p className="who">
              {signName(team.team, lang)}, {words.points(team.points)}
            </p>
          </div>
        </section>
      )}
    </div>
  );
}

/* ---------- leading from here ---------- */

const SURE_MS = 4000;
const ON = ['ArrowRight', 'PageDown', ' ', 'Enter'];
const BACK = ['ArrowLeft', 'PageUp'];
const PAUSE = ['b', 'B', '.'];

/**
 * If the host is signed in on this computer too, a clicker or the arrow keys lead the room.
 * Returns what to say when it needs a second press.
 */
export function useClicker(
  s: Screen | null,
  stage: Stage | undefined,
  refresh: () => Promise<void>,
): string {
  const t = useDict().workshop.screen;
  const { status } = useAccount();
  const [mine, setMine] = useState(false);
  const [asked, setAsked] = useState('');
  const code = s?.code;
  useEffect(() => {
    if (status !== 'in' || !code) return;
    let live = true;
    ownRpc('workshop_panel', { room_code: code }).then(
      () => live && setMine(true),
      () => {},
    );
    return () => void (live = false);
  }, [status, code]);
  useEffect(() => {
    if (!asked) return;
    const timer = setTimeout(() => setAsked(''), SURE_MS);
    return () => clearTimeout(timer);
  }, [asked]);

  useEffect(() => {
    if (!mine || !s || s.ended) return;
    const act = (action: string, value?: number, other?: number) =>
      void ownRpc('workshop_control', { room_code: s.code, action, value, other })
        .catch(() => {})
        .then(refresh);
    function press(e: KeyboardEvent) {
      if (!s || e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.target instanceof HTMLElement && e.target.closest('button, a')) return;
      const { key } = e;
      if (PAUSE.includes(key) && s.stage >= 0) act(s.held ? 'go' : 'hold');
      else if (BACK.includes(key) && s.slide > 0) act('slide', s.slide - 1, s.slide);
      else if (ON.includes(key)) {
        e.preventDefault();
        if (s.held) return act('go');
        const move = moveOn(stage, s);
        if (move.does === 'slide') return act('slide', move.to, s.slide);
        if (move.does === 'show') return act('show', undefined, s.slide);
        const undone = isQuiet(stage) || !s.left ? 0 : s.teams.filter((x) => x.done < 100).length;
        if (!asked) return setAsked(undone ? t.lead(undone) : t.leadAgain);
        setAsked('');
        act('next', s.stage);
      }
    }
    addEventListener('keydown', press);
    return () => removeEventListener('keydown', press);
  }, [mine, s, stage, refresh, asked, t]);
  return asked;
}
