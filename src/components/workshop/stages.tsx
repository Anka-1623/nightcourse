'use client';

import { useEffect, useState } from 'react';
import { review, type Idea } from '@/lib/design';
import { mark, slideKey, type Design } from '@/lib/workshop';
import { useDict } from '../lang';
import { PillButton } from '../motion';
import { mineOf, shuffled, useSend, type TaskProps } from './tasks';

/* ---------- with the host ---------- */

/** What's on the big screen, for those who sit far away, and a way to say that it went too fast. */
export function Slides({ stage, me, token, refresh }: TaskProps<'talk'>) {
  const t = useDict().workshop.play;
  const { send, busy } = useSend({ refresh });
  const slide = stage.slides?.[me.slide];
  const asked = me.done?.[slideKey(me)] !== undefined;
  return (
    <>
      {slide ? (
        <div key={me.slide} className="slide">
          <h3>{slide.title}</h3>
          {slide.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      ) : (
        <p className="hands">{t.listen}</p>
      )}
      <PillButton
        ghost
        disabled={busy}
        onClick={() => void send(() => mark(token, me.stage, me.slide, asked ? 0 : 1))}
      >
        {asked ? t.againSent : t.sayAgain}
      </PillButton>
    </>
  );
}

export const sumOf = (tally: Record<string, number>) =>
  Object.values(tally).reduce((sum, n) => sum + n, 0);

export function VoteOne({ stage, me, token, refresh }: TaskProps<'vote'>) {
  const t = useDict().workshop.play;
  const { send, note } = useSend({ refresh });
  const [tapped, setTapped] = useState<number | null>(null);
  const vote = stage.votes[me.slide];
  const saved = me.done?.[slideKey(me)];
  const pick = me.shown ? saved : (tapped ?? saved);
  const { shown, tally } = me;
  return (
    <>
      <p>{t.questionOf(me.slide + 1, stage.votes.length)}</p>
      <h3>{vote.ask}</h3>
      <div role="radiogroup" aria-label={vote.ask}>
        {vote.options.map((option, i) => {
          const right = shown && i === vote.answer;
          const look = right
            ? 'ok'
            : i === pick
              ? shown && vote.answer !== undefined
                ? 'no'
                : 'was'
              : '';
          return (
            <button
              key={option}
              role="radio"
              aria-checked={i === pick}
              className={`opt ${look}`}
              disabled={shown}
              onClick={() => {
                setTapped(i);
                void send(() => mark(token, me.stage, me.slide, i));
              }}
            >
              <span>{'ABCD'[i]}</span>
              {option}
              {tally && <i>{Math.round((100 * (tally[i] ?? 0)) / Math.max(1, sumOf(tally)))}%</i>}
            </button>
          );
        })}
      </div>
      <p role="status">
        {note ||
          (!shown
            ? pick === undefined
              ? t.voteNow
              : t.yourVote
            : vote.answer !== undefined &&
              saved !== undefined && (
                <b>{saved === vote.answer ? t.youWereRight : t.youWereWrong}</b>
              ))}
      </p>
      {shown && <p>{vote.why}</p>}
    </>
  );
}

/* ---------- on your own ---------- */

export function Sort({ stage, me, token, refresh }: TaskProps<'sort'>) {
  const t = useDict().workshop.play;
  const { send, note } = useSend({ refresh });
  const n = stage.cards.length;
  const [order] = useState(() => shuffled(n));
  const [at, setAt] = useState(0);
  const [right, setRight] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const card = stage.cards[order[at]];
  const last = at === n - 1;
  return (
    <>
      <p>{t.cardOf(at + 1, n)}</p>
      <div className="clue">
        <b>{card.text}</b>
      </div>
      <div className="piles">
        {stage.piles.map((pile, i) => (
          <button
            key={pile}
            className={`opt ${pick === null ? '' : i === card.pile ? 'ok' : i === pick ? 'no' : ''}`}
            disabled={pick !== null}
            onClick={() => {
              const now = right + (i === card.pile ? 1 : 0);
              setPick(i);
              setRight(now);
              if (last) void send(() => mark(token, me.stage, 0, now));
            }}
          >
            {pile}
          </button>
        ))}
      </div>
      <p role="status">{pick !== null && card.why}</p>
      {pick !== null &&
        (last ? (
          <p>{t.sorted(right, n)}</p>
        ) : (
          <PillButton
            onClick={() => {
              setAt(at + 1);
              setPick(null);
            }}
          >
            {t.next}
          </PillButton>
        ))}
      {note && <p role="alert">{note}</p>}
    </>
  );
}

/* ---------- as a team ---------- */

const LOCK_MS = 4000;

export function Order({ stage, me, token, refresh }: TaskProps<'order'>) {
  const t = useDict().workshop.play;
  const { send, note } = useSend({ refresh });
  const n = stage.cards.length;
  const [order] = useState(() => shuffled(n));
  const [locked, setLocked] = useState(false);
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    if (!locked) return;
    const timer = setTimeout(() => setLocked(false), LOCK_MS);
    return () => clearTimeout(timer);
  }, [locked]);
  const isDone = (i: number) => me.done?.[i] !== undefined;
  const played = stage.cards.filter((_, i) => isDone(i));
  const mine = mineOf(me, n);
  const left = order.filter((i) => mine.includes(i) && !isDone(i));

  async function playCard(i: number) {
    setBusy(true);
    try {
      /* somebody else may have played the one before a moment ago, so only the server knows */
      await mark(token, me.stage, i);
      await refresh();
    } catch (e) {
      if (e instanceof Error && e.message === 'wrong') setLocked(true);
      else await send(() => mark(token, me.stage, i));
    }
    setBusy(false);
  }
  return (
    <>
      <p>{t.played(played.length, n)}</p>
      <PlayedCards stage={stage} me={me} />
      {played.length < n && (
        <>
          <h3>{left.length ? t.yourCards : t.noCards}</h3>
          <div className="cards">
            {left.map((i) => (
              <button
                key={i}
                className="opt"
                disabled={busy || locked}
                onClick={() => void playCard(i)}
              >
                {stage.cards[i].text}
              </button>
            ))}
          </div>
          <p role="status">{locked ? t.tooEarly : note}</p>
        </>
      )}
    </>
  );
}

export function PlayedCards({ stage, me }: Pick<TaskProps<'order'>, 'stage' | 'me'>) {
  return (
    <ol className="tasks">
      {stage.cards.map(({ text, why }, i) =>
        me.done?.[i] === undefined ? null : (
          <li key={text}>
            <span aria-hidden="true">{i + 1}</span>
            <div>
              {text}
              <small>{why}</small>
            </div>
          </li>
        ),
      )}
    </ol>
  );
}

export function DesignIt({ stage, me, token, refresh }: TaskProps<'design'>) {
  const t = useDict().workshop.play;
  const { send, note } = useSend({ refresh });
  const [choosing, setChoosing] = useState(false);
  const done = me.done ?? {};
  const idea = done[0] === undefined ? null : stage.ideas[done[0]];
  const put = (part: number, value: number) => void send(() => mark(token, me.stage, part, value));
  if (!idea || choosing)
    return (
      <>
        <h3>{t.ideas}</h3>
        {stage.ideas.map((x, i) => (
          <button
            key={x.name}
            className={`opt big ${done[0] === i ? 'was' : ''}`}
            onClick={() => {
              setChoosing(false);
              put(0, i);
            }}
          >
            <span>{i + 1}</span>
            <span className="words">
              <b>{x.name}</b>
              <small>{x.about}</small>
            </span>
          </button>
        ))}
        {note && <p role="alert">{note}</p>}
      </>
    );
  return (
    <>
      <h3>{idea.name}</h3>
      <p>{idea.about}</p>
      <p>{t.decided(Object.keys(done).length - 1, idea.facts.length)}</p>
      <ul className="facts">
        {idea.facts.map((fact, i) => (
          <li key={fact.name}>
            <b>{fact.name}</b>
            <div role="radiogroup" aria-label={fact.name}>
              {t.places.map((place, value) => (
                <button
                  key={place}
                  role="radio"
                  aria-checked={done[i + 1] === value}
                  className={`tag ${done[i + 1] === value ? 'sel' : ''}`}
                  onClick={() => put(i + 1, value)}
                >
                  {place}
                </button>
              ))}
            </div>
          </li>
        ))}
      </ul>
      <PillButton ghost onClick={() => setChoosing(true)}>
        {t.otherIdea}
      </PillButton>
      {note && <p role="alert">{note}</p>}
    </>
  );
}

/** What everyone sees, what's proved and what stays private. */
export function DesignPiles({ ideas, design }: { ideas: Idea[]; design: Design }) {
  const t = useDict().workshop.screen;
  const { open, proved, kept } = review(ideas, design);
  return (
    <dl className="designpiles">
      {[open, proved, kept].map((facts, i) => (
        <div key={t.piles[i]}>
          <dt>{t.piles[i]}</dt>
          <dd>{facts.map((f) => f.name).join(', ') || t.nothing}</dd>
        </div>
      ))}
    </dl>
  );
}

export const byVotes = (designs: Design[], tally: Record<string, number>) =>
  designs.toSorted((a, b) => (tally[b.team] ?? 0) - (tally[a.team] ?? 0) || a.team - b.team);

export function OnStage({ ideas, me, token, refresh }: TaskProps<'show'> & { ideas: Idea[] }) {
  const words = useDict().workshop;
  const t = words.play;
  const { send, note } = useSend({ refresh });
  const [tapped, setTapped] = useState<number | null>(null);
  const designs = me.designs ?? [];
  if (!designs.length) return <p>{t.noDesigns}</p>;
  const now = designs[me.slide] as Design | undefined;
  if (now)
    return (
      <div key={now.team}>
        <h3>{now.team === me.team ? t.youreOn : t.onStage(words.team(now.team))}</h3>
        {now.team === me.team && (
          <ol className="tips">
            {t.pitch.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ol>
        )}
        <p>
          <b>{review(ideas, now).idea.name}</b>
        </p>
        <DesignPiles ideas={ideas} design={now} />
      </div>
    );
  const { tally } = me;
  if (tally)
    return (
      <>
        <h3>{t.winner(words.team(byVotes(designs, tally)[0].team))}</h3>
        {byVotes(designs, tally).map((d) => (
          <p key={d.team}>
            <b>{words.team(d.team)}</b> {words.screen.votes(tally[d.team] ?? 0)}
          </p>
        ))}
      </>
    );
  const pick = tapped ?? me.done?.[me.number];
  return (
    <>
      <h3>{t.bestVote}</h3>
      <div role="radiogroup" aria-label={t.bestVote}>
        {designs
          .filter((d) => d.team !== me.team)
          .map((d) => (
            <button
              key={d.team}
              role="radio"
              aria-checked={pick === d.team}
              className={`opt big ${pick === d.team ? 'was' : ''}`}
              onClick={() => {
                setTapped(d.team);
                void send(() => mark(token, me.stage, 0, d.team));
              }}
            >
              <span>{d.team}</span>
              <span className="words">
                <b>{review(ideas, d).idea.name}</b>
                <small>{words.team(d.team)}</small>
              </span>
            </button>
          ))}
      </div>
      <p role="status">{note || (pick === undefined ? t.voteNow : t.yourVote)}</p>
    </>
  );
}
