'use client';

import { useRouter } from 'next/navigation';
import { useAnimate, useReducedMotion } from 'motion/react';
import { useEffect, useRef, type ReactNode } from 'react';
import type { Step } from '@/content/types';
import { localize } from '@/i18n';
import { bigTime, flatMoon } from '@/lib/ascii';
import { spendDust } from '@/lib/progress';
import * as quiz from '@/lib/session';
import type { Session } from '@/lib/session';
import { updateProgress, useProgress } from '@/lib/use-progress';
import { AsciiArt } from './ascii-art';
import { Link, useDict, useLang } from './lang';
import { PillButton } from './motion';
import { Report } from './report';
import { StepView } from './step-view';

const BAR = 20;
/** The end of the line that was right, so people see where to look. */
const lastPart = (code: string) => code.split('\n').at(-1)!.trim().slice(-28);
const headingOf = (step: Step) => (step.kind === 'read' ? step.heading : step.prompt);

type Props = {
  /** Names a question, so that people can report it. */
  keyOf: (step: Step, index: number) => string;
  title: string;
  /** Shown as large digits. */
  time: string;
  /** Lit share of the moon that fills in when a step has no diagram. */
  moonShare: number;
  session: Session;
  onChange: (next: Session) => void;
  /** What the last screen shows and where it leads. */
  end: { content: ReactNode; label: string; href?: string; onClick?: () => void };
};

export function Player({ keyOf, title, time, moonShare, session: s, onChange, end }: Props) {
  const t = useDict().player;
  const lang = useLang();
  const router = useRouter();
  const { dust } = useProgress();
  const step = quiz.stepOf(s);
  const total = s.steps.length;
  const filled = Math.round((s.index / total) * BAR);

  /* lessons keep the last diagram on screen; exams and the end fall back to the moon */
  const shown = s.exam || !step ? step : s.steps.slice(0, s.index + 1).findLast((x) => x.art);

  function advance() {
    if (!step) return end.onClick ? end.onClick() : router.push(localize(lang, end.href!));
    onChange(step.kind === 'read' || s.solved ? quiz.next(s) : quiz.check(s));
  }
  function takeHint() {
    if (!dust) return;
    const next = quiz.hint(s);
    if (next === s) return;
    updateProgress((p) => spendDust(p, Date.now()));
    onChange(next);
  }

  const [lead, text] = s.feedback ? t.feedback[s.feedback] : [];
  const canAdvance = !step || s.solved || quiz.isReady(s);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.altKey || e.repeat) return;
      const command = e.ctrlKey || e.metaKey;
      const target = e.target as HTMLElement;
      if (e.key === 'Enter') {
        if (!canAdvance || target.closest('a, .btns, .aside')) return;
        /* code with several lines needs the key for itself */
        const long = target.matches('textarea') && target.dataset.lines !== '1';
        if (long && !s.solved && !command) return;
        e.preventDefault();
        advance();
        return;
      }
      if (command || e.key.length !== 1 || target.matches('input, textarea')) return;
      if (!step || !quiz.isPick(step)) return;
      const slot = Math.max('1234'.indexOf(e.key), 'abcd'.indexOf(e.key.toLowerCase()));
      if (slot >= 0 && slot < s.view.length) onChange(quiz.pick(s, s.view[slot]));
    }
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  });

  /* a new step starts at the top, with focus on it */
  const work = useRef<HTMLElement>(null);
  const [stage, animate] = useAnimate<HTMLDivElement>();
  const lastIndex = useRef(s.index);
  useEffect(() => {
    if (lastIndex.current === s.index) return;
    lastIndex.current = s.index;
    stage.current.focus({ preventScroll: true });
    work.current!.scrollTop = 0;
    scrollTo(0, 0);
  }, [s.index, stage]);

  /* right answers pop, wrong ones shake */
  const still = useReducedMotion();
  const last = useRef(s);
  useEffect(() => {
    const before = last.current;
    last.current = s;
    if (still || before.index !== s.index) return;
    if (s.solved && !before.solved) {
      const good = stage.current.querySelectorAll('.opt.ok, .done .tag.sel');
      if (good.length)
        animate(good, { scale: [0.96, 1] }, { type: 'spring', stiffness: 480, damping: 12 });
    } else if (s.tries > before.tries && lead) {
      animate(stage.current, { x: [0, -9, 8, -5, 3, 0] }, { duration: 0.36 });
    }
  }, [s, still, animate, stage, lead]);

  return (
    <div className="player">
      <section className={`side ${step && !step.art ? 'slim' : ''}`}>
        <pre className="clock" aria-hidden="true">
          {bigTime(time)}
        </pre>
        <h1>{title}</h1>
        {shown?.art ? (
          <AsciiArt
            key={shown.art}
            className="art"
            art={shown.art}
            scramble
            label={t.diagram(headingOf(shown))}
          />
        ) : (
          <pre key="moon" className="art moonart" aria-hidden="true">
            {flatMoon(50, moonShare)}
          </pre>
        )}
      </section>
      <section className="work" ref={work}>
        <div className="prog">
          <Link href="/course" className="leave">
            {t.leave}
          </Link>
          <pre aria-hidden="true">
            [{'='.repeat(filled)}
            {step ? '>' : '='}
            {'.'.repeat(BAR - filled)}]
          </pre>
          <span>{step && t.of(s.index + 1, total)}</span>
        </div>
        <div className="stage" key={s.index} ref={stage} tabIndex={-1}>
          {step ? (
            <>
              <h2>{headingOf(step)}</h2>
              <StepView step={step} session={s} onChange={onChange} />
              {step.kind !== 'read' && (s.solved || s.exam || s.tries > 0) && (
                <Report question={keyOf(step, s.index)} />
              )}
            </>
          ) : (
            end.content
          )}
        </div>
        <div className="act">
          <p className="fb" role="status">
            {s.feedback && (
              <>
                {lead && <b>{lead} </b>}
                {s.solved && step && 'explain' in step ? step.explain : text}
                {s.feedback === 'badCode' && <code> {lastPart(s.text.slice(0, s.upTo))}</code>}
              </>
            )}
          </p>
          <div className="btns">
            {step &&
              step.kind !== 'read' &&
              !s.exam &&
              !s.solved &&
              (quiz.canShow(s) ? (
                <PillButton ghost onClick={() => onChange(quiz.show(s))}>
                  {t.show}
                </PillButton>
              ) : (
                <PillButton ghost disabled={!dust} onClick={takeHint}>
                  {dust ? t.hint : t.refilling}
                </PillButton>
              ))}
            <PillButton className="go" disabled={!canAdvance} onClick={advance}>
              {!step
                ? end.label
                : step.kind === 'read' || s.solved
                  ? t.continue
                  : s.exam
                    ? t.answer
                    : t.check}
            </PillButton>
          </div>
        </div>
      </section>
    </div>
  );
}
