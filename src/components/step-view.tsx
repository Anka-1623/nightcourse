import type { OrderStep, Page, PickStep, SortStep, Step } from '@/content/types';
import { artParts } from '@/lib/ascii';
import { isPick, pick, place, tapLine, type Session } from '@/lib/session';
import { DustCalculator } from './dust-calculator';
import { useDict } from './lang';
import { Write } from './write-step';

type Props<S> = { step: S; session: Session; onChange: (next: Session) => void };

/** An explanation. The code it is about stands out from the rest. */
export function PageView({ page }: { page: Page }) {
  return (
    <>
      {page.body.map((p) => (
        <p key={p}>{p}</p>
      ))}
      {page.code && (
        <pre className={`codebox ${page.code.includes('«') ? 'walk' : ''}`}>
          {artParts(page.code).map((part, i) =>
            part.mark ? <mark key={i}>{part.text}</mark> : part.text,
          )}
        </pre>
      )}
      {page.notes && (
        <dl className="notes">
          {page.notes.map(([code, text]) => (
            <div key={code}>
              <dt>{code}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
      )}
    </>
  );
}

export function StepView({ step, ...rest }: Props<Step>) {
  if (step.kind === 'read')
    return (
      <>
        {step.body.map((p) => (
          <p key={p}>{p}</p>
        ))}
        {step.code && <pre className="codebox">{step.code}</pre>}
      </>
    );
  if (isPick(step)) return <Pick step={step} {...rest} />;
  if (step.kind === 'sort') return <Sort step={step} {...rest} />;
  if (step.kind === 'write') return <Write step={step} {...rest} />;
  return <Order step={step} {...rest} />;
}

function Pick({ step, session: s, onChange }: Props<PickStep>) {
  return (
    <>
      {step.kind === 'fill' && (
        <Code code={step.code} value={s.pick !== null && step.options[s.pick]} />
      )}
      {step.kind === 'choice' && step.code && <pre className="codebox">{step.code}</pre>}
      {step.kind === 'calc' && <DustCalculator />}
      <div>
        {s.view.map((option, slot) => {
          const out = s.wrong.includes(option);
          const state = out
            ? 'no'
            : s.solved && option === 0
              ? 'ok'
              : s.pick === option
                ? 'sel'
                : '';
          return (
            <button
              key={option}
              className={`opt ${state}`}
              disabled={s.solved || out}
              aria-pressed={s.pick === option}
              onClick={() => onChange(pick(s, option))}
            >
              <span>{'ABCD'[slot]}</span>
              {step.options[option]}
            </button>
          );
        })}
      </div>
    </>
  );
}

function Code({ code, value }: { code: string; value: string | false }) {
  const [before, after] = code.split('____');
  return (
    <pre className="codebox">
      {before}
      <mark>{value || '        '}</mark>
      {after}
    </pre>
  );
}

function Sort({ step, session: s, onChange }: Props<SortStep>) {
  return (
    <div className={s.solved ? 'done' : ''}>
      {step.items.map(([text, answer], i) => {
        const bad = s.showBad && s.sorted[i] !== undefined && s.sorted[i] !== answer;
        return (
          <div key={text} className={`srow ${bad ? 'bad' : ''}`}>
            <span>{text}</span>
            <div role="group" aria-label={text}>
              {step.labels.map((label, l) => (
                <button
                  key={label}
                  className={`tag ${s.sorted[i] === l ? 'sel' : ''}`}
                  aria-pressed={s.sorted[i] === l}
                  disabled={s.solved}
                  onClick={() => onChange(place(s, i, l))}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function Order({ step, session: s, onChange }: Props<OrderStep>) {
  const t = useDict().player;
  return (
    <>
      <p>{t.order}</p>
      <div>
        {s.view.map((line) => {
          const at = s.order.indexOf(line);
          return (
            <button
              key={line}
              className={`opt ${at < 0 ? '' : s.solved ? 'ok' : 'sel'}`}
              disabled={s.solved}
              onClick={() => onChange(tapLine(s, line))}
            >
              <span>{at < 0 ? '-' : at + 1}</span>
              {step.mono ? <code>{step.lines[line]}</code> : step.lines[line]}
            </button>
          );
        })}
      </div>
    </>
  );
}
