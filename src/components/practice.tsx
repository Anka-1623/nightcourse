'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { benchPlan, meets, PEOPLE, type Args } from '@/content/labs';
import type { Page, Play, Run, Typing } from '@/content/types';
import { compareCode } from '@/lib/compact';
import { openBench, type Bench, type Call } from '@/lib/lab';
import { chance, TOYS, type ToyState } from '@/lib/toys';
import { AsciiArt } from './ascii-art';
import { Choice, CircuitRow, Ledger, Outcome } from './bench-parts';
import { useDict, useLang } from './lang';
import { PillButton } from './motion';
import { CodeField } from './write-step';

type Props = {
  page: Page;
  /** The side of the screen that everyone can see. */
  board: HTMLElement | null;
  onDone: () => void;
};

/** Something to do in the middle of an explanation. */
export function Practice({ page, board, onDone }: Props) {
  if (page.run) return <RunIt run={page.run} board={board} onDone={onDone} />;
  if (page.toy) return <PlayIt play={page.toy} board={board} onDone={onDone} />;
  if (page.type) return <TypeIt typing={page.type} onDone={onDone} />;
  return null;
}

/** What to do, one after the other. `next` is -1 when everything is done. */
function Tasks({ tasks, next }: { tasks: { todo: string; why: string }[]; next: number }) {
  return (
    <ol className="tasks">
      {tasks.slice(0, next < 0 ? undefined : next + 1).map(({ todo, why }, i) => (
        <li key={todo} className={i === next ? 'at' : ''}>
          <span aria-hidden="true">{i === next ? '[ ]' : '[x]'}</span>
          <div>
            {todo}
            {i !== next && <small>{why}</small>}
          </div>
        </li>
      ))}
    </ol>
  );
}

/** A small thing to try. It draws its diagram on the blue side. */
function PlayIt({
  play,
  board,
  onDone,
}: {
  play: Play;
  board: HTMLElement | null;
  onDone: () => void;
}) {
  const lang = useLang();
  const { player } = useDict();
  const toy = TOYS[play.id];
  const [state, setState] = useState<ToyState | null>(null);
  /** The latest state, for typing that is faster than a hash. */
  const latest = useRef<Promise<ToyState> | null>(null);
  const [round, setRound] = useState(0);

  useEffect(() => {
    let current = true;
    const start = Promise.resolve(toy.start());
    latest.current = start;
    start.then((s) => current && setState(s));
    return () => {
      current = false;
    };
  }, [toy, round]);

  if (!state) return null;
  const isDone = (facts: string[]) => (i: number) =>
    play.tasks.slice(0, i + 1).every((task) => task.needs.every((n) => facts.includes(n)));
  const next = play.tasks.findIndex((_, i) => !isDone(state.facts)(i));

  async function act(id: string, value = '') {
    const roll = chance();
    const step = latest.current!.then((s) => toy.act(s, id, value, roll));
    latest.current = step;
    const after = await step;
    if (latest.current === step) setState(after);
    if (isDone(after.facts)(play.tasks.length - 1)) onDone();
  }

  const { controls, board: art, say } = toy.view(state, lang);
  return (
    <div className="run">
      {board && createPortal(<AsciiArt className="art ledger" art={art} />, board)}
      <Tasks tasks={play.tasks} next={next} />
      <div className="circuit" key={round}>
        {controls.map((c) =>
          c.kind === 'button' ? null : c.kind === 'choice' ? (
            <Choice
              key={c.id}
              label={c.label}
              options={c.options}
              value={c.value}
              onChange={(v) => act(c.id, String(v))}
            />
          ) : (
            <label key={c.id} className="srow">
              <span>{c.label}</span>
              <input
                defaultValue={c.value}
                inputMode={c.kind === 'number' ? 'numeric' : 'text'}
                maxLength={c.kind === 'number' ? 4 : 60}
                autoComplete="off"
                onChange={(e) => act(c.id, e.target.value)}
              />
            </label>
          ),
        )}
        <div className="btns">
          {controls.map(
            (c) =>
              c.kind === 'button' && (
                <PillButton key={c.id} disabled={!!c.off} onClick={() => act(c.id)}>
                  {c.label}
                </PillButton>
              ),
          )}
        </div>
      </div>
      <p className="said" role="status">
        {say}
      </p>
      <button className="again" onClick={() => setRound(round + 1)}>
        {player.fresh}
      </button>
    </div>
  );
}

/** Runs a contract from the lesson. One task after the other. */
function RunIt({
  run,
  board,
  onDone,
}: {
  run: Run;
  board: HTMLElement | null;
  onDone: () => void;
}) {
  const { lab: t, player } = useDict();
  const plan = benchPlan(run.bench);
  const circuits = plan.circuits.filter((c) => run.circuits?.includes(c.name) ?? true);
  const [bench, setBench] = useState<Bench | 'failed' | null>(null);
  const [first, setFirst] = useState<Call | null>(null);
  const [log, setLog] = useState<Call[]>([]);
  /** How many of the latest calls belong to one press. */
  const [pressed, setPressed] = useState(1);
  const [who, setWho] = useState(0);
  const [cheat, setCheat] = useState(false);
  const [busy, setBusy] = useState(false);

  /** Goes up to begin again with a new contract. */
  const [round, setRound] = useState(0);

  useEffect(() => {
    let current = true;
    async function open() {
      const opened = await openBench(run.bench);
      let last: Call | null = null;
      for (const { who, circuit, args = {} } of run.before ?? [])
        last = await opened.call(who, circuit, args);
      if (!current) return;
      setFirst(last);
      setBench(opened);
    }
    open().catch(() => current && setBench('failed'));
    return () => {
      current = false;
    };
  }, [run, round]);

  if (bench === 'failed') return <p role="status">{t.failed}</p>;
  const ready = bench !== null;
  const fresh = first?.rows ?? bench?.rows ?? [];
  const rows = log.at(-1)?.rows ?? fresh;
  const before = log.at(-1 - pressed)?.rows ?? fresh;
  const isDone = (calls: Call[]) => (i: number) =>
    run.tasks.slice(0, i + 1).every((task) => task.needs.every((goal) => meets(calls, goal)));
  const next = run.tasks.findIndex((_, i) => !isDone(log)(i));

  /* a contract without a ledger: what the app has found out so far */
  const answers = log.map(({ args, gave }, i) => ({
    key: i,
    name: Object.entries(args)
      .map(([name, value]) => `${name} = ${value}`)
      .join(', '),
    values: [gave === 'true' ? t.yes : gave === 'false' ? t.no : String(gave)],
  }));

  async function press(act: (bench: Bench) => Promise<Call[]>) {
    if (!bench || bench === 'failed' || busy) return;
    setBusy(true);
    const calls = await act(bench);
    const all = [...log, ...calls];
    setPressed(calls.length);
    setLog(all);
    setBusy(false);
    if (isDone(all)(run.tasks.length - 1)) onDone();
  }
  const call = (circuit: string) => (args: Args) =>
    press(async (b) => [await b.call(who, circuit, args, cheat)]);
  const race = (circuit: string) => (args: Args) => press((b) => b.race(circuit, args));

  return (
    <div className="run">
      {board &&
        ready &&
        createPortal(
          fresh.length ? (
            <>
              <h2>{t.ledger}</h2>
              <Ledger rows={rows} before={before} empty={t.empty} />
            </>
          ) : (
            <>
              <h2>{t.answers}</h2>
              <Ledger rows={answers} before={answers.slice(0, -1)} empty={t.empty} />
            </>
          ),
          board,
        )}
      <Tasks tasks={run.tasks} next={next} />
      {plan.people > 1 && !run.race && (
        <Choice
          label={t.who}
          options={PEOPLE.slice(0, plan.people)}
          value={who}
          onChange={setWho}
        />
      )}
      {plan.cheats && (
        <Choice
          label={t.device}
          options={[t.honest, t.lying]}
          value={Number(cheat)}
          onChange={(v) => setCheat(v === 1)}
        />
      )}
      {circuits.map((c) => (
        <CircuitRow
          key={c.name}
          circuit={c}
          people={plan.people}
          disabled={!ready || busy}
          label={run.race ? t.together(PEOPLE[0], PEOPLE[1], c.name) : undefined}
          onCall={run.race ? race(c.name) : call(c.name)}
        />
      ))}
      <div className="outcome" role="status">
        {!ready ? (
          <p>{t.loading}</p>
        ) : (
          log.slice(-pressed).map((c, i) => <Outcome key={`${log.length}.${i}`} call={c} />)
        )}
      </div>
      {log.length > 0 && (
        <button
          className="again"
          disabled={busy}
          onClick={() => {
            setBench(null);
            setLog([]);
            setRound(round + 1);
          }}
        >
          {player.fresh}
        </button>
      )}
    </div>
  );
}

const TRIES_TO_SHOW = 2;

/** Types a piece of the contract. The answer appears after a few tries. */
export function TypeIt({ typing, onDone }: { typing: Typing; onDone: () => void }) {
  const t = useDict().player;
  const [text, setText] = useState('');
  const [tries, setTries] = useState(0);
  const [said, setSaid] = useState<
    'right' | 'badCode' | 'badStart' | 'unfinished' | 'shown' | null
  >(null);
  const done = said === 'right' || said === 'shown';

  function check() {
    if (!text.trim() || done) return;
    const { ok, upTo, unfinished } = compareCode(text, typing.answers);
    setSaid(ok ? 'right' : unfinished ? 'unfinished' : upTo ? 'badCode' : 'badStart');
    if (ok) onDone();
    else setTries(tries + 1);
  }
  function show() {
    setText(typing.answers[0]);
    setSaid('shown');
    onDone();
  }

  const [lead, rest] = said ? t.feedback[said] : [];
  const { upTo } = compareCode(text, typing.answers);
  return (
    <div className="typing">
      <CodeField
        code={typing.code}
        lines={typing.answers[0].split('\n').length}
        text={text}
        done={done}
        onChange={(v) => {
          setText(v);
          setSaid(null);
        }}
        onEnter={done ? undefined : check}
      />
      <p className="said" role="status">
        {said && (
          <>
            {lead && <b>{lead} </b>}
            {done ? typing.explain : rest}
            {said === 'badCode' && <code> {text.slice(0, upTo).trim().slice(-28)}</code>}
          </>
        )}
      </p>
      {!done && (
        <div className="btns">
          <PillButton disabled={!text.trim()} onClick={check}>
            {t.check}
          </PillButton>
          {tries >= TRIES_TO_SHOW && (
            <PillButton ghost onClick={show}>
              {t.show}
            </PillButton>
          )}
        </div>
      )}
    </div>
  );
}
