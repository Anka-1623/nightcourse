'use client';

import type { Stage, WorkshopTheme } from '@/content/workshops/types';
import type { ExamQuestion } from '@/content/types';
import { review, type Idea } from '@/lib/design';
import type { Design } from '@/lib/workshop';
import { useDict } from '../lang';
import { DesignPiles } from './stages';

/** Questions that people like to ask, with an answer the host can give. */
export function Asked({ asked }: { asked: Stage['asked'] }) {
  const t = useDict().workshop.host;
  if (!asked?.length) return null;
  return (
    <>
      <h2>{t.asked}</h2>
      {asked.map(({ q, a }) => (
        <details key={q}>
          <summary>{q}</summary>
          <p>{a}</p>
        </details>
      ))}
    </>
  );
}

/** The design on stage, and what the big screen will say about it in a moment. */
export function Presenting({ design, ideas }: { design: Design; ideas: Idea[] }) {
  const t = useDict().workshop.screen;
  const { idea, leaked, unchecked } = review(ideas, design);
  return (
    <>
      <h2>{idea.name}</h2>
      <DesignPiles ideas={ideas} design={design} />
      {!leaked.length && !unchecked.length && <p>{t.spyNothing}</p>}
      {[...leaked, ...unchecked].map((f) => (
        <p key={f.name}>
          <b>
            {leaked.includes(f) ? t.spyFound : t.spyDoubt}: {f.name}.
          </b>{' '}
          {f.why}
        </p>
      ))}
    </>
  );
}

const Say = ({ lines }: { lines: string[] }) => (
  <ul className="tips">
    {lines.map((x) => (
      <li key={x}>{x}</li>
    ))}
  </ul>
);

/** The whole evening to read at home: what to say, every question and every answer. */
export function Script({ theme }: { theme: WorkshopTheme }) {
  const t = useDict().workshop;
  return (
    <details className="script">
      <summary>{t.host.script}</summary>
      <p>{t.host.scriptNote}</p>
      {theme.stages.map((s, i) => (
        <section key={s.title}>
          <h3>
            {i + 1}. {s.title}
          </h3>
          <p>{t.host.minutes(s.minutes)}</p>
          {s.body.map((x) => (
            <p key={x}>{x}</p>
          ))}
          <Say lines={s.say} />
          <Inside stage={s} />
          {s.after && <p>{s.after}</p>}
          {s.asked?.map(({ q, a }) => (
            <p key={q}>
              <b>{q}</b> {a}
            </p>
          ))}
        </section>
      ))}
    </details>
  );
}

function Inside({ stage: s }: { stage: Stage }) {
  const t = useDict().workshop;
  const answer = (q: string, a: string, why?: string) => (
    <p key={q}>
      <b>{q}</b> {t.host.answer} {a}
      {why && ` ${why}`}
    </p>
  );
  const ask = (q: ExamQuestion) => answer(q.prompt, q.options[0], q.explain);
  switch (s.kind) {
    case 'talk':
      return s.slides?.map((x) => (
        <div key={x.title}>
          <h4>{x.title}</h4>
          {x.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <Say lines={x.say} />
        </div>
      ));
    case 'vote':
      return s.votes.map((v) =>
        v.answer === undefined ? (
          <p key={v.ask}>
            <b>{v.ask}</b> {v.why} {v.say}
          </p>
        ) : (
          answer(v.ask, v.options[v.answer], `${v.why} ${v.say}`)
        ),
      );
    case 'quiz':
    case 'together':
      return s.ask.map(ask);
    case 'sort':
      return s.cards.map((c) => answer(c.text, s.piles[c.pile], c.why));
    case 'order':
      return (
        <ol className="tips">
          {s.cards.map((c) => (
            <li key={c.text}>
              {c.text}. {c.why}
            </li>
          ))}
        </ol>
      );
    case 'pieces':
      return answer(s.question, s.answers[0]);
    case 'write':
      return s.lines.map((l) => answer(l.prompt, l.answers[0], l.explain));
    case 'design':
      return s.ideas.map((x) => (
        <p key={x.name}>
          <b>{x.name}.</b> {x.facts.map((f) => `${f.name}: ${t.play.places[f.best]}`).join('. ')}.
        </p>
      ));
    default:
      return null;
  }
}
