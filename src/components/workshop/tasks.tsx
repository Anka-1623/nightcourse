'use client';

import { useEffect, useRef, useState, type PointerEvent } from 'react';
import type { Stage } from '@/content/workshops/types';
import type { ExamQuestion } from '@/content/types';
import {
  CODES,
  newSalt,
  openVault,
  saltText,
  shareOf,
  tryAll,
  WAYS,
  type Vault,
  type Way,
} from '@/lib/vault';
import { breakSeal, insist, mark, nameIn, sendSeal, type Me } from '@/lib/workshop';
import { useDict, useLang } from '../lang';
import { PillButton } from '../motion';
import { Practice, TypeIt } from '../practice';
import { PageView } from '../step-view';
import { Moon, SureButton } from './parts';

export type TaskProps<K extends Stage['kind'] = Stage['kind']> = {
  stage: Extract<Stage, { kind: K }>;
  me: Me;
  token: string;
  /** Asks the server for news right away, after something was sent. */
  refresh: () => Promise<void>;
  /** Where an exercise may draw. */
  board: HTMLElement | null;
};
/** Sends something, and says so if it came too late. */
export function useSend({ refresh }: { refresh: () => Promise<void> }) {
  const t = useDict().workshop;
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);
  async function send(call: () => Promise<unknown>) {
    setBusy(true);
    setNote('');
    const ok = await insist(call);
    if (!ok) setNote(t.problems.failed);
    await refresh();
    setBusy(false);
    return ok;
  }
  return { send, note, busy };
}

/** This person's place in the team. */
const rankOf = (me: Me) => Math.max(0, me.mates?.indexOf(me.number) ?? 0);
const sizeOf = (me: Me) => Math.max(1, me.mates?.length ?? 1);
/** Someone else has the keyboard in every stage. */
const handsOf = (me: Me) => me.mates?.[me.stage % sizeOf(me)] ?? me.number;

function Hands({ me }: { me: Me }) {
  const t = useDict().workshop.play;
  const lang = useLang();
  const hands = handsOf(me);
  return (
    <p className="hands">{hands === me.number ? t.yourHands : t.hands(nameIn(me, hands, lang))}</p>
  );
}

/* ---------- on your own ---------- */

export function Try({ stage, me, token, refresh, board }: TaskProps<'try'>) {
  const { send, note } = useSend({ refresh });
  return (
    <>
      <PageView page={stage.page} />
      <Practice
        page={stage.page}
        board={board}
        onDone={() => void send(() => mark(token, me.stage))}
      />
      {note && <p role="alert">{note}</p>}
    </>
  );
}

const shuffled = (n: number) => {
  const order = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
};

/** One question, one try. */
export function Ask({
  question: q,
  onAnswer,
}: {
  question: ExamQuestion;
  onAnswer: (right: boolean) => void;
}) {
  const [order] = useState(() => shuffled(q.options.length));
  const [pick, setPick] = useState<number | null>(null);
  return (
    <div className="ask">
      <h3>{q.prompt}</h3>
      {q.code && <pre className="codebox">{q.code}</pre>}
      <div>
        {order.map((option, i) => (
          <button
            key={option}
            className={`opt ${pick === null ? '' : option === 0 ? 'ok' : option === pick ? 'no' : ''}`}
            disabled={pick !== null}
            onClick={() => {
              setPick(option);
              onAnswer(option === 0);
            }}
          >
            <span>{'ABCD'[i]}</span>
            {q.options[option]}
          </button>
        ))}
      </div>
      <p role="status">{pick !== null && q.explain}</p>
    </div>
  );
}

export function Quiz({ stage, me, token, refresh }: TaskProps<'quiz'>) {
  const t = useDict().workshop.play;
  const { send, note } = useSend({ refresh });
  const [at, setAt] = useState(0);
  const [right, setRight] = useState(0);
  const [answered, setAnswered] = useState(false);
  const last = at === stage.ask.length - 1;
  return (
    <>
      <Ask
        key={at}
        question={stage.ask[at]}
        onAnswer={(ok) => {
          const now = right + (ok ? 1 : 0);
          setRight(now);
          setAnswered(true);
          if (last) void send(() => mark(token, me.stage, 0, now));
        }}
      />
      {answered && !last && (
        <PillButton
          onClick={() => {
            setAt(at + 1);
            setAnswered(false);
          }}
        >
          {t.next}
        </PillButton>
      )}
      {note && <p role="alert">{note}</p>}
    </>
  );
}

/** One question each. A wrong answer brings another one, until the light is on. */
export function Together({ stage, me, token, refresh }: TaskProps<'together'>) {
  const t = useDict().workshop.play;
  const { send, note } = useSend({ refresh });
  const [turn, setTurn] = useState(0);
  const [missed, setMissed] = useState(false);
  return (
    <>
      <Ask
        key={turn}
        question={stage.ask[(me.number + turn) % stage.ask.length]}
        onAnswer={(ok) => (ok ? void send(() => mark(token, me.stage)) : setMissed(true))}
      />
      {missed && (
        <PillButton
          onClick={() => {
            setTurn(turn + 1);
            setMissed(false);
          }}
        >
          {t.next}
        </PillButton>
      )}
      {note && <p role="alert">{note}</p>}
    </>
  );
}

export function RoomMoon({ me }: { me: Me }) {
  const t = useDict().workshop.play;
  const all = Math.max(me.here, me.lit ?? 0, 1);
  return (
    <>
      <Moon share={(me.lit ?? 0) / all} cols={44} />
      <p>{t.lit(me.lit ?? 0, all)}</p>
    </>
  );
}

/* ---------- as a team ---------- */

const plain = (text: string) => text.trim().toLowerCase().replace(/\s+/g, ' ');

export function Pieces({ stage, me, token, refresh }: TaskProps<'pieces'>) {
  const t = useDict().workshop.play;
  const { send, note, busy } = useSend({ refresh });
  const [text, setText] = useState('');
  const [wrong, setWrong] = useState(false);
  /* everybody has at least one, and every clue is on some phone */
  const n = stage.clues.length;
  const size = sizeOf(me);
  const mine = stage.clues.filter((_, i) =>
    size > n ? i === rankOf(me) % n : i % size === rankOf(me),
  );
  const typing = handsOf(me) === me.number;
  return (
    <>
      <div className="clue">
        <small>{t.yourClues}</small>
        {mine.map((clue) => (
          <b key={clue}>{clue}</b>
        ))}
      </div>
      <h3>{stage.question}</h3>
      <Hands me={me} />
      {typing && (
        <form
          className="codeform"
          onSubmit={(e) => {
            e.preventDefault();
            const ok = stage.answers.some((a) => plain(a) === plain(text));
            setWrong(!ok);
            if (ok) void send(() => mark(token, me.stage));
          }}
        >
          <input
            value={text}
            aria-label={t.answer}
            placeholder={t.answer}
            maxLength={40}
            autoComplete="off"
            onChange={(e) => {
              setText(e.target.value);
              setWrong(false);
            }}
          />
          <PillButton type="submit" disabled={busy || !text.trim()}>
            {t.check}
          </PillButton>
        </form>
      )}
      <p role="status">{wrong ? t.notIt : note}</p>
    </>
  );
}

function useVault(): Vault | null {
  const [vault, setVault] = useState<Vault | null>(null);
  useEffect(() => {
    let live = true;
    let timer: ReturnType<typeof setTimeout>;
    const open = () =>
      openVault().then(
        (v) => live && setVault(v),
        () => live && (timer = setTimeout(open, 2000)),
      );
    void open();
    return () => {
      live = false;
      clearTimeout(timer);
    };
  }, []);
  return vault;
}

export const roundsOf = (me: Me) => me.rounds ?? 1;

/** One code after the other. With a new one, everybody starts over. */
export function Crack(props: TaskProps<'crack'>) {
  const round = props.me.done?.[0] === undefined ? 0 : 1;
  return <CrackOne key={round} round={round} {...props} />;
}

function CrackOne({ me, token, refresh, round }: TaskProps<'crack'> & { round: number }) {
  const t = useDict().workshop.play;
  const { lab } = useDict();
  const vault = useVault();
  const { send, note } = useSend({ refresh });
  const [tried, setTried] = useState<ReadonlySet<number>>(new Set());
  const [last, setLast] = useState<{ code: number; hash: string } | null>(null);
  /** The ref is for a finger that is faster than a render. */
  const sent = useRef(false);
  const [hit, setHit] = useState(false);
  /* other numbers than last time, so that someone else can be the one */
  const mine = shareOf((rankOf(me) + round) % sizeOf(me), sizeOf(me));

  function attempt(code: number) {
    if (!vault || tried.has(code) || sent.current) return;
    const hash = vault.seal('plain', code);
    setTried((before) => new Set(before).add(code));
    setLast({ code, hash });
    if (hash !== me.hash) return;
    sent.current = true;
    setHit(true);
    void send(() => mark(token, me.stage, round, code)).then((ok) => {
      if (ok) return;
      /* it didn't get through, so the number can be tried again */
      sent.current = false;
      setHit(false);
      setTried((before) => new Set([...before].filter((c) => c !== code)));
    });
  }
  /* a finger keeps its first button captured, so look at what is under it */
  function slide(e: PointerEvent) {
    if (e.pointerType === 'mouse' && !e.buttons) return;
    const code = (document.elementFromPoint(e.clientX, e.clientY) as HTMLElement | null)?.dataset
      .code;
    if (code) attempt(Number(code));
  }
  return (
    <>
      {roundsOf(me) > 1 && <h3>{t.round(round + 1, roundsOf(me))}</h3>}
      {round > 0 && <p role="status">{t.race(String(me.done![0]))}</p>}
      <p className="seals">
        {t.hash}
        <code>{me.hash}</code>
      </p>
      <p>
        <b>{t.yours(mine[0], mine[mine.length - 1])}</b> {vault ? t.slide : lab.loading}
      </p>
      <div className="codes" onPointerMove={slide} onPointerDown={slide}>
        {mine.map((code) => (
          <button
            key={code}
            data-code={code}
            className={last?.code === code ? 'at' : tried.has(code) ? 'no' : ''}
            disabled={!vault}
            onClick={() => attempt(code)}
          >
            {code}
          </button>
        ))}
      </div>
      <p role="status" className="seals">
        {note ||
          (mine.every((code) => tried.has(code)) && !hit
            ? t.noneHere
            : last && t.tried(last.code, last.hash.slice(0, 8)))}
      </p>
    </>
  );
}

export function WriteLines({ stage, me, token, refresh }: TaskProps<'write'>) {
  const t = useDict().workshop.play;
  const { send, note } = useSend({ refresh });
  const n = stage.lines.length;
  const isDone = (part: number) => me.done?.[part] !== undefined;
  const size = sizeOf(me);
  /* if there are more people than lines, some of them share one */
  const mine = stage.lines
    .map((_, i) => i)
    .filter((i) => (size > n ? i === rankOf(me) % n : i % size === rankOf(me)));
  /** Stays on the line just written, so there's time to read why it's right. */
  const [at, setAt] = useState<number | null>(null);
  /** The lines are shared out again when a phone comes or goes. Nobody loses what they've begun. */
  const [begun, setBegun] = useState<number | null>(null);
  const part = at ?? (begun !== null && !isDone(begun) ? begun : mine.find((i) => !isDone(i)));
  const line = part === undefined ? null : stage.lines[part];
  return (
    <>
      <p>{t.linesLeft(Object.keys(me.done ?? {}).length, n)}</p>
      {line && part !== undefined ? (
        <>
          <h3>{line.prompt}</h3>
          <div onInput={() => setBegun(part)} onClick={() => setBegun(part)}>
            <TypeIt
              key={part}
              typing={line}
              onDone={() => {
                setAt(part);
                void send(() => mark(token, me.stage, part));
              }}
            />
          </div>
          {at !== null && (
            <PillButton onClick={() => setAt(null)} disabled={!isDone(part)}>
              {t.next}
            </PillButton>
          )}
        </>
      ) : (
        <p>{t.yourLines}</p>
      )}
      {note && <p role="alert">{note}</p>}
    </>
  );
}

/** What the phone that made the seal keeps to itself. */
export type OwnSeal = { code: number; way: Way; salt: string; seal: string };

export function Seal({
  me,
  token,
  refresh,
  onSealed,
}: TaskProps<'seal'> & { onSealed: (own: OwnSeal) => void }) {
  const t = useDict().workshop.play;
  const vault = useVault();
  const { send, note, busy } = useSend({ refresh });
  const [text, setText] = useState('');
  const [way, setWay] = useState<Way | null>(null);
  const code = /^\d{1,3}$/.test(text) && Number(text) < CODES ? Number(text) : null;
  const typing = handsOf(me) === me.number;

  async function sealIt() {
    if (!vault || code === null || !way) return;
    const salt = newSalt();
    const seal = way === 'secret' ? vault.seal(way, code, salt) : vault.seal(way, code);
    if (await send(() => sendSeal(token, me.stage, way, seal)))
      onSealed({ code, way, salt: way === 'secret' ? saltText(salt) : '', seal });
  }
  return (
    <>
      <Hands me={me} />
      <label className="codefield">
        {t.pick}
        <input
          inputMode="numeric"
          value={text}
          maxLength={3}
          disabled={!typing}
          autoComplete="off"
          onChange={(e) => setText(e.target.value.replace(/\D/g, ''))}
        />
      </label>
      <h3>{t.how}</h3>
      <div role="radiogroup" aria-label={t.how}>
        {WAYS.map((w, i) => (
          <button
            key={w}
            role="radio"
            aria-checked={way === w}
            className={`opt big ${way === w ? 'was' : ''}`}
            disabled={!typing}
            onClick={() => setWay(w)}
          >
            <span>{'ABC'[i]}</span>
            <span className="words">
              <b>{t.ways[w].name}</b>
              <small>{t.ways[w].text}</small>
            </span>
          </button>
        ))}
      </div>
      {typing && (
        <div className="btns">
          <SureButton
            sure={t.sealSure}
            disabled={busy || !vault || code === null || !way}
            onSure={() => void sealIt()}
          >
            {t.sealIt}
          </SureButton>
        </div>
      )}
      {note && <p role="alert">{note}</p>}
    </>
  );
}

export function SealShown({ own }: { own: OwnSeal }) {
  const t = useDict().workshop.play;
  return (
    <div className="views">
      <div>
        <h3>{t.sent}</h3>
        <dl>
          <div>
            <dt>{t.seal}</dt>
            <dd>{own.seal}</dd>
          </div>
        </dl>
      </div>
      <div>
        <h3>{t.kept}</h3>
        <dl>
          <div>
            <dt>{t.number}</dt>
            <dd>{own.code}</dd>
          </div>
          <div>
            <dt>{t.salt}</dt>
            <dd>
              {own.way === 'secret' ? own.salt : own.way === 'fixed' ? t.publicSalt : t.noSalt}
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}

const TRY_MS = 2600;
type Attack = { team: number; shown: number; code?: number | null; ms?: number };

export function Raid({ me, token, refresh }: TaskProps<'raid'>) {
  const words = useDict().workshop;
  const t = words.play;
  const lang = useLang();
  const vault = useVault();
  const { send, note } = useSend({ refresh });
  const [chosen, setChosen] = useState<number | null>(null);
  const [attack, setAttack] = useState<Attack | null>(null);
  const targets = me.targets ?? [];
  const target = targets.find((x) => x.team === chosen);
  const running = attack !== null && attack.code === undefined;

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(
      () => setAttack((a) => a && { ...a, shown: Math.floor(Math.random() * CODES) }),
      60,
    );
    return () => clearInterval(timer);
  }, [running]);

  async function strike() {
    if (!vault || !target || running) return;
    const { team, way, seal } = target;
    const { code: hit, ms } = tryAll(vault, way, seal);
    setAttack({ team, shown: 0 });
    /* that was too quick to see */
    await new Promise((r) => setTimeout(r, TRY_MS));
    setAttack({ team, shown: 0, code: hit, ms });
    if (hit !== null) await send(() => breakSeal(token, me.stage, team, hit));
    if (me.done?.[me.number] === undefined) await send(() => mark(token, me.stage));
  }
  const spent = (ms: number) =>
    `${ms.toLocaleString(lang, { maximumFractionDigits: ms < 10 ? 1 : 0 })} ms`;

  return (
    <>
      <p>{!me.sealed ? t.ours.none : me.open ? t.ours.open : t.ours.safe}</p>
      {!targets.length ? (
        <p>{t.noTargets}</p>
      ) : (
        <>
          <h3>{t.targets}</h3>
          <div className="targets" role="radiogroup" aria-label={t.targets}>
            {targets.map((x) => (
              <button
                key={x.team}
                role="radio"
                aria-checked={x.team === chosen}
                className={`tag ${x.team === chosen ? 'sel' : ''}`}
                disabled={running}
                onClick={() => {
                  setChosen(x.team);
                  setAttack(null);
                }}
              >
                {words.team(x.team)}
                {x.open && <small> {t.openedAlready}</small>}
              </button>
            ))}
          </div>
        </>
      )}
      {target && (
        <>
          <p className="seals">
            {t.waysShort[target.way]}
            <code>{target.seal}</code>
          </p>
          {attack?.team === target.team ? (
            <p className="attack" role="status">
              {attack.code === undefined ? (
                <>
                  {t.trying} <code>{String(attack.shown).padStart(3, '0')}</code>
                </>
              ) : attack.code === null ? (
                t.heldOut(words.team(target.team))
              ) : (
                t.opened(words.team(target.team), attack.code, spent(attack.ms!))
              )}
            </p>
          ) : (
            <div className="btns">
              <PillButton disabled={!vault} onClick={() => void strike()}>
                {t.tryAll}
              </PillButton>
            </div>
          )}
        </>
      )}
      {note && <p role="alert">{note}</p>}
    </>
  );
}
