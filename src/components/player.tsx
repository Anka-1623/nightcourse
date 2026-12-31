'use client';

import { useRouter } from 'next/navigation';
import { useAnimate, useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import type { Page, Step } from '@/content/types';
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
import { Practice } from './practice';
import { PageView, StepView } from './step-view';

const BAR = 20;
/** The end of the line that was right, so people see where to look. */
const lastPart = (code: string) => code.split('\n').at(-1)!.trim().slice(-28);
const headingOf = (step: Step | Page) => ('heading' in step ? step.heading : step.prompt);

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
  const page = quiz.pageOf(s);
  const reading = !!page || step?.kind === 'read';
  const now = page ?? step;
  const seen = quiz.seen(s);
  const total = quiz.screens(s);
  const filled = Math.round((step ? (seen.length - 1) / total : 1) * BAR);
  /** Where an exercise shows its ledger. */
  const [board, setBoard] = useState<HTMLElement | null>(null);
  const screen = `${s.index}.${s.page}`;

  /* lessons keep the last diagram on screen; exams and the end fall back to the moon */
  const shown = s.exam || !step ? step : seen.findLast((x) => x.art);

  function advance() {
    if (!step) return end.onClick ? end.onClick() : router.push(localize(lang, end.href!));
    onChange(reading || s.solved ? quiz.next(s) : quiz.check(s));
  }
  function takeHint() {
    if (!dust) return;
    const next = quiz.hint(s);
    if (next === s) return;
    updateProgress((p) => spendDust(p, Date.now()));
    onChange(next);
  }

  const [lead, text] = s.feedback ? t.feedback[s.feedback] : [];
  /** The page draws on the blue side itself. */
  const live = !!(page?.run || page?.toy);
  const canAdvance = !step || s.solved || quiz.isReady(s);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.altKey || e.repeat) return;
      const command = e.ctrlKey || e.metaKey;
      const target = e.target as HTMLElement;
      if (e.key === 'Enter') {
        if (!canAdvance || target.closest('a, .btns, .aside, .run')) return;
        /* code with several lines needs the key for itself */
        const long = target.matches('textarea') && target.dataset.lines !== '1';
        if (long && !s.solved && !command) return;
        e.preventDefault();
        advance();
        return;
      }
      if (command || e.key.length !== 1 || target.matches('input, textarea')) return;
      if (!step || page || !quiz.isPick(step)) return;
      const slot = Math.max('1234'.indexOf(e.key), 'abcd'.indexOf(e.key.toLowerCase()));
      if (slot >= 0 && slot < s.view.length) onChange(quiz.pick(s, s.view[slot]));
    }
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  });

  /* a new step starts at the top, with focus on it */
  const root = useRef<HTMLDivElement>(null);
  const work = useRef<HTMLElement>(null);
  const [stage, animate] = useAnimate<HTMLDivElement>();
  const lastScreen = useRef(screen);
  useEffect(() => {
    if (lastScreen.current === screen) return;
    lastScreen.current = screen;
    stage.current.focus({ preventScroll: true });
    work.current!.scrollTop = 0;
    /* once the header has scrolled away on a phone, it stays away */
    scrollTo(0, Math.min(scrollY, root.current!.offsetTop));
  }, [screen, stage]);

  /* right answers pop, wrong ones shake */
  const still = useReducedMotion();
  const last = useRef(s);
  useEffect(() => {
    const before = last.current;
    last.current = s;
    if (before.index !== s.index || before.page !== s.page) return;
    /* the explanation takes room at the bottom, so it could cover the answer it is about */
    if (s.solved && !before.solved)
      stage.current.querySelector('.opt.ok')?.scrollIntoView({ block: 'nearest' });
    if (still) return;
    if (s.solved && !before.solved) {
      const good = stage.current.querySelectorAll('.opt.ok, .done .tag.sel');
      if (good.length)
        animate(good, { scale: [0.96, 1] }, { type: 'spring', stiffness: 480, damping: 12 });
    } else if (s.tries > before.tries && lead) {
      animate(stage.current, { x: [0, -9, 8, -5, 3, 0] }, { duration: 0.36 });
    }
  }, [s, still, animate, stage, lead]);

  return (
    <div className="player" ref={root}>
      <section className={`side ${live ? 'live' : now && !now.art ? 'slim' : ''}`}>
        <pre className="clock" aria-hidden="true">
          {bigTime(time)}
        </pre>
        <h1>{title}</h1>
        {live ? (
          <div key={screen} ref={setBoard} />
        ) : shown?.art ? (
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
          <span>{step && t.of(seen.length, total)}</span>
        </div>
        <div className="stage" key={screen} ref={stage} tabIndex={-1}>
          {page ? (
            <>
              <h2>{page.heading}</h2>
              <PageView page={page} />
              <Practice page={page} board={board} onDone={() => onChange(quiz.practised(s))} />
            </>
          ) : step ? (
            <>
              <h2>{headingOf(step)}</h2>
              <StepView step={step} session={s} onChange={onChange} />
              {step.kind !== 'read' && (s.solved || s.exam || s.tries > 0) && (
                <Report question={keyOf(step, s.index)} />
              )}
              {quiz.canGoBack(s) && !s.solved && (
                <button className="again" onClick={() => onChange(quiz.back(s))}>
                  {t.again}
                </button>
              )}
            </>
          ) : (
            end.content
          )}
        </div>
        <div className="act">
          <p className="fb" role="status">
            {s.feedback && !page && (
              <>
                {lead && <b>{lead} </b>}
                {s.solved && step && 'explain' in step ? step.explain : text}
                {s.feedback === 'badCode' && <code> {lastPart(s.text.slice(0, s.upTo))}</code>}
              </>
            )}
          </p>
          <div className="btns">
            {page && quiz.canGoBack(s) && (
              <PillButton ghost onClick={() => onChange(quiz.back(s))}>
                {t.back}
              </PillButton>
            )}
            {page && !canAdvance && (
              <PillButton ghost onClick={() => onChange(quiz.next(s))}>
                {t.skip}
              </PillButton>
            )}
            {step &&
              !reading &&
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
              {!step ? end.label : reading || s.solved ? t.continue : s.exam ? t.answer : t.check}
            </PillButton>
          </div>
        </div>
      </section>
    </div>
  );
}
