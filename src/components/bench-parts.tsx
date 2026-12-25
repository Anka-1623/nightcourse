'use client';

import { useState } from 'react';
import { PEOPLE, type Args, type Circuit } from '@/content/labs';
import { LATE, type Call, type Named, type Row } from '@/lib/lab';
import { useDict } from './lang';
import { PillButton } from './motion';

/* What the lab and the lessons share: a running contract, its buttons and its ledger. */

const MAX = 1_000_000;

/** Lines that changed with the last call are marked. */
export function Ledger({
  rows,
  before,
  empty,
}: {
  rows: (Row & { key?: number })[];
  before: Row[];
  empty: string;
}) {
  const width = Math.max(0, ...rows.map((r) => r.name.length)) + 2;
  return (
    <pre className="art ledger">
      {rows.map(({ key, name, values }, i) => {
        const old = before[i]?.values ?? [];
        return (
          <span key={key ?? name}>
            {name.padEnd(width)}
            {values.length
              ? values.map((v, j) => (
                  <span key={j}>
                    {j > 0 && `\n${' '.repeat(width)}`}
                    {old[j] === v ? v : <mark>{v}</mark>}
                  </span>
                ))
              : empty}
            {'\n'}
          </span>
        );
      })}
    </pre>
  );
}

type ChoiceProps = {
  label: string;
  options: readonly string[];
  value: number;
  onChange: (value: number) => void;
};
export function Choice({ label, options, value, onChange }: ChoiceProps) {
  return (
    <div className="srow">
      <span>{label}</span>
      <div role="group" aria-label={label}>
        {options.map((o, i) => (
          <button
            key={o}
            className={`tag ${i === value ? 'sel' : ''}`}
            aria-pressed={i === value}
            onClick={() => onChange(i)}
          >
            {o}
          </button>
        ))}
      </div>
    </div>
  );
}

type CircuitProps = {
  circuit: Circuit;
  people: number;
  disabled: boolean;
  /** What the button says, if not just “call”. */
  label?: string;
  onCall: (args: Args) => void;
};
export function CircuitRow({ circuit, people, disabled, label, onCall }: CircuitProps) {
  const t = useDict().lab;
  const [args, setArgs] = useState<Args>(() =>
    Object.fromEntries(circuit.fields.map((f) => [f.name, f.start])),
  );
  const [bad, setBad] = useState(false);
  const set = (name: string, value: Args[string]) => {
    setBad(false);
    setArgs((a) => ({ ...a, [name]: value }));
  };

  function send() {
    const ready: Args = { ...args };
    for (const f of circuit.fields)
      if (f.kind === 'number') {
        const typed = String(args[f.name]).trim();
        if (!/^\d{1,7}$/.test(typed) || Number(typed) > MAX) return setBad(true);
        ready[f.name] = Number(typed);
      }
    onCall(ready);
  }

  return (
    <form
      className="circuit"
      onSubmit={(e) => {
        e.preventDefault();
        if (!disabled) send();
      }}
    >
      {circuit.fields.map((f) => {
        if (f.kind === 'person')
          return (
            <Choice
              key={f.name}
              label={f.name}
              options={PEOPLE.slice(0, people)}
              value={Number(args[f.name])}
              onChange={(v) => set(f.name, v)}
            />
          );
        if (f.kind === 'boolean')
          return (
            <Choice
              key={f.name}
              label={f.name}
              options={[t.yes, t.no]}
              value={args[f.name] ? 0 : 1}
              onChange={(v) => set(f.name, v === 0)}
            />
          );
        return (
          <label key={f.name} className="srow">
            <span>{f.name}</span>
            <input
              value={String(args[f.name])}
              inputMode={f.kind === 'number' ? 'numeric' : 'text'}
              maxLength={f.kind === 'number' ? 7 : 30}
              autoComplete="off"
              onChange={(e) => set(f.name, e.target.value)}
            />
          </label>
        );
      })}
      {bad && <p role="alert">{t.number}</p>}
      <PillButton type="submit" disabled={disabled}>
        {label ?? t.call(circuit.name)}
      </PillButton>
    </form>
  );
}

export function Outcome({ call }: { call: Call }) {
  const t = useDict().lab;
  const who = PEOPLE[call.who];
  const words: Record<string, string> = { true: t.yes, false: t.no };
  return (
    <>
      <p>
        <b>
          {call.error === null
            ? t.accepted(who, call.circuit)
            : call.error === LATE
              ? t.late(who)
              : t.refused(who)}
        </b>
        {call.error !== null && call.error !== LATE && <code>{call.error}</code>}
      </p>
      {call.gave !== null && (
        <p>
          {t.gave} <b>{words[call.gave] ?? call.gave}</b>
        </p>
      )}
      {/* whether a call that came too late leaves a trace is up to the network */}
      {call.error !== LATE && (
        <div className="views">
          <Values
            title={t.sees}
            values={
              call.error === null ? [{ name: t.theCall, value: call.circuit }, ...call.seen] : []
            }
          />
          <Values title={t.keeps(who)} values={call.kept} />
        </div>
      )}
    </>
  );
}

function Values({ title, values }: { title: string; values: Named[] }) {
  const t = useDict().lab;
  const words: Record<string, string> = { true: t.yes, false: t.no };
  return (
    <div>
      <h3>{title}</h3>
      <dl>
        {values.map(({ name, value }, i) => (
          <div key={i}>
            <dt>{name}</dt>
            <dd>{words[value] ?? value}</dd>
          </div>
        ))}
      </dl>
      {!values.length && <p>{t.nothing}</p>}
    </div>
  );
}
