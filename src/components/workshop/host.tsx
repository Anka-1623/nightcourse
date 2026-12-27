'use client';

import { useCallback, useEffect, useState } from 'react';
import { planOf } from '@/content/workshops/plan';
import type { WorkshopTheme } from '@/content/workshops/types';
import { localize } from '@/i18n';
import { ownRpc, useAccount } from '@/lib/account';
import { ideasOf } from '@/lib/design';
import { isQuiet, moveOn, slidesOf } from '@/lib/lead';
import { allSeals } from '@/lib/vault';
import {
  clock,
  nameIn,
  playLink,
  useAwake,
  useLeft,
  useLive,
  useRoomCode,
  type Mine,
  type Panel,
  type WorkshopReport,
} from '@/lib/workshop';
import { useMounted } from '@/lib/use-progress';
import { CopyButton } from '../copy-button';
import { Link, useDict, useLang } from '../lang';
import { PillButton, PillLink } from '../motion';
import { SignIn } from '../sign-in';
import { bar, SureButton } from './parts';
import { Asked, Presenting, Script } from './script';

const EVERY_MS = 2500;
const BOTS_MS = 3000;
const SIZES = [2, 3, 4, 5, 6];
type Props = { themes: WorkshopTheme[] };

/** Everything for the person who leads. Without a code in the address: rooms and reports. */
export function WorkshopHost(props: Props) {
  return useMounted() ? <Host {...props} /> : <section className="panel" />;
}

function Host({ themes }: Props) {
  const t = useDict().workshop;
  const room = useRoomCode();
  const { status } = useAccount();
  const [code, setCode] = useState<string | null>(null);
  const at = code ?? room;
  if (status === 'loading') return <section className="panel" />;
  if (status === 'out')
    return (
      <section className="panel">
        <SignIn title={t.host.signIn} text={t.host.signInText} />
      </section>
    );
  function go(next: string) {
    const url = new URL(location.href);
    url.search = next ? `?room=${next}` : '';
    history.replaceState(null, '', url);
    setCode(next);
    scrollTo(0, 0);
  }
  return at ? (
    <Lead key={at} code={at} themes={themes} onLeave={() => go('')} />
  ) : (
    <Rooms themes={themes} onOpen={go} />
  );
}

/* ---------- rooms and reports ---------- */

function Rooms({ themes, onOpen }: Props & { onOpen: (code: string) => void }) {
  const t = useDict().workshop;
  const [mine, setMine] = useState<Mine | 'failed' | null>(null);
  const [theme, setTheme] = useState(themes[0].id);
  const [size, setSize] = useState(4);
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState('');
  useEffect(() => {
    let live = true;
    ownRpc<Mine>('workshop_mine').then(
      (m) => live && setMine(m),
      () => live && setMine('failed'),
    );
    return () => void (live = false);
  }, []);

  async function open(rehearsal: boolean) {
    setBusy(true);
    setProblem('');
    try {
      const chosen = themes.find((x) => x.id === theme)!;
      onOpen(
        await ownRpc<string>('workshop_open', {
          theme,
          plan: planOf(chosen),
          books: await allSeals(),
          team_size: size,
          rehearsal,
        }),
      );
    } catch (e) {
      const full = e instanceof Error && e.message === 'too_many_rooms';
      setProblem(full ? t.host.tooMany : t.host.failed);
      setBusy(false);
    }
  }
  const rooms = mine && mine !== 'failed' ? mine.rooms : [];
  const reports = mine && mine !== 'failed' ? mine.reports : [];
  return (
    <section className="course hosting">
      <div className="mod">
        <div>
          <h1>{t.host.title}</h1>
          <p>{t.hostText}</p>
        </div>
        <div>
          <h3>{t.host.theme}</h3>
          <div role="radiogroup" aria-label={t.host.theme}>
            {themes.map((x, i) => (
              <button
                key={x.id}
                role="radio"
                aria-checked={x.id === theme}
                className={`opt big ${x.id === theme ? 'was' : ''}`}
                onClick={() => setTheme(x.id)}
              >
                <span>{i + 1}</span>
                <span className="words">
                  <b>{x.name}</b>
                  <small>
                    {x.about} {t.host.minutes(x.stages.reduce((sum, s) => sum + s.minutes, 0))}.
                  </small>
                </span>
              </button>
            ))}
          </div>
          <div className="srow">
            <span>{t.host.size}</span>
            <div role="radiogroup" aria-label={t.host.size}>
              {SIZES.map((n) => (
                <button
                  key={n}
                  role="radio"
                  aria-checked={n === size}
                  className={`tag ${n === size ? 'sel' : ''}`}
                  onClick={() => setSize(n)}
                >
                  {t.host.sizes(n)}
                </button>
              ))}
            </div>
          </div>
          <div className="ctas">
            <PillButton disabled={busy} onClick={() => void open(false)}>
              {busy ? t.host.opening : t.host.open}
            </PillButton>
            <PillButton ghost disabled={busy} onClick={() => void open(true)}>
              {t.host.rehearse}
            </PillButton>
          </div>
          {problem && <p role="alert">{problem}</p>}
          <p>{t.host.rehearseNote}</p>
          <Script key={theme} theme={themes.find((x) => x.id === theme)!} />
        </div>
      </div>
      {rooms.length > 0 && (
        <div className="mod">
          <h2>{t.host.running}</h2>
          <div className="rows">
            {rooms.map((r) => {
              const x = themes.find((y) => y.id === r.theme);
              return (
                <button key={r.code} className="row" onClick={() => onOpen(r.code)}>
                  <time>{r.code}</time>
                  <span>
                    {x?.name ?? r.theme}
                    {r.rehearsal && <small>{t.screen.rehearsal}</small>}
                  </span>
                  <i>{x?.stages[r.stage]?.title ?? t.host.lobby}</i>
                </button>
              );
            })}
          </div>
        </div>
      )}
      <div className="mod">
        <h2>{t.host.past}</h2>
        <div>
          {mine === 'failed' && <p role="alert">{t.host.notLoaded}</p>}
          {mine && mine !== 'failed' && !reports.length && <p>{t.host.none}</p>}
          {reports.map((r) => (
            <Report
              key={r.id}
              report={r}
              theme={themes.find((x) => x.id === r.theme)}
              onGone={() =>
                setMine((m) =>
                  m && m !== 'failed'
                    ? { ...m, reports: m.reports.filter((x) => x.id !== r.id) }
                    : m,
                )
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function Report({
  report: r,
  theme,
  onGone,
}: {
  report: WorkshopReport;
  theme: WorkshopTheme | undefined;
  onGone: () => void;
}) {
  const t = useDict().workshop;
  const lang = useLang();
  /* a theme may have changed since then */
  const same = theme?.stages.length === r.stages.length;
  const stages = r.stages.flatMap(({ kind, done }, i) =>
    done === null || kind === 'seats' || kind === 'talk'
      ? []
      : [{ title: same ? theme!.stages[i].title : kind, done }],
  );
  const hardest = stages.toSorted((a, b) => a.done - b.done)[0];
  const date = new Date(`${r.held_on}T12:00:00Z`).toLocaleDateString(lang, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
  const line = t.report.line(r.people, r.teams, r.minutes);
  const name = theme?.name ?? r.theme;
  return (
    <article className="report-card">
      <h3>{date}</h3>
      <p>
        {name}. {line}
        {r.lessons > 0 && `, ${t.report.lessons(r.lessons)}`}.
      </p>
      <pre className="bars">
        {stages
          .map((s) => `${bar(s.done, 10)} ${String(s.done).padStart(3)}%  ${s.title}`)
          .join('\n')}
      </pre>
      {hardest && hardest.done < 100 && <p>{t.report.hardest(hardest.title, hardest.done)}</p>}
      <div className="ctas">
        <CopyButton
          label={t.report.copy}
          text={() =>
            t.report.text(date, name, line, stages.map((s) => `${s.title}: ${s.done}%`).join('\n'))
          }
        />
        <SureButton
          ghost
          sure={t.report.removeSure}
          onSure={() => void ownRpc('workshop_forget', { report: r.id }).then(onGone, () => {})}
        >
          {t.report.remove}
        </SureButton>
      </div>
    </article>
  );
}

/* ---------- leading ---------- */

function Lead({ code, themes, onLeave }: Props & { code: string; onLeave: () => void }) {
  const t = useDict().workshop;
  const lang = useLang();
  const live = useLive(
    useCallback(() => ownRpc<Panel>('workshop_panel', { room_code: code }), [code]),
    EVERY_MS,
  );
  const left = useLeft(live);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState('');
  const s = live.data;
  const { refresh } = live;
  useAwake(!!s && !s.ended);

  const act = useCallback(
    (action: string, value?: number, other?: number) =>
      ownRpc('workshop_control', { room_code: code, action, value, other }),
    [code],
  );
  /* made-up people only move while somebody leads them */
  const bots = !!s?.rehearsal && s.stage >= 0 && !s.held && !s.ended;
  useEffect(() => {
    if (!bots) return;
    const timer = setInterval(() => void act('bots').catch(() => {}), BOTS_MS);
    return () => clearInterval(timer);
  }, [bots, act]);

  async function run(action: string, value?: number, other?: number) {
    setBusy(true);
    setNote('');
    try {
      await act(action, value, other);
      if (action === 'end' && s?.stage === -1) return onLeave();
    } catch (e) {
      setNote(e instanceof Error && e.message === 'nobody' ? t.host.nobody : t.problems.failed);
    }
    await refresh();
    setBusy(false);
  }

  if (!s)
    return (
      <section className="panel">
        {live.problem && (
          <>
            <h1>{t.host.room(code)}</h1>
            <p role="alert">{t.problems[live.problem]}</p>
            <PillButton onClick={onLeave}>{t.host.title}</PillButton>
          </>
        )}
      </section>
    );

  if (s.ended)
    return (
      <section className="panel">
        <h1>{t.host.over}</h1>
        {s.rehearsal && <p>{t.host.overRehearsal}</p>}
        <PillButton onClick={onLeave}>{s.report ? t.host.toReports : t.host.title}</PillButton>
      </section>
    );

  const stages = themes.find((x) => x.id === s.theme)?.stages ?? [];
  const stage = stages[s.stage];
  const next = stages[s.stage + 1];
  const quiet = isQuiet(stage);
  const move = moveOn(stage, s);
  const slides = stage ? slidesOf(stage, s.designs?.length) : 1;
  const slide = stage?.kind === 'talk' ? stage.slides?.[s.slide] : undefined;
  const vote = stage?.kind === 'vote' ? stage.votes[s.slide] : undefined;
  const say = [
    ...(s.slide === 0 && !(vote && s.shown) ? (stage?.say ?? []) : []),
    ...(slide?.say ?? []),
    ...(vote && s.shown ? [vote.say] : []),
    ...(stage?.kind === 'show' && s.slide > 0 ? stage.say : []),
  ];
  const onStage = stage?.kind === 'show' ? s.designs?.[s.slide] : undefined;
  const ideas = ideasOf(stages, s.stage);
  const nextDesign = move.does === 'slide' ? s.designs?.[move.to] : undefined;
  const goOn = () => {
    if (move.does === 'slide') void run('slide', move.to, s.slide);
    else if (move.does === 'show') void run('show', undefined, s.slide);
    else void run('next', s.stage);
  };
  const undone = quiet ? 0 : s.teams.filter((x) => x.done < 100).length;
  const screen = `/workshop/screen?room=${s.code}`;
  const lobby = s.stage < 0;
  return (
    <section className="lead">
      <div className="leadhead">
        <p>
          {t.host.room(s.code)}
          {s.rehearsal && `, ${t.screen.rehearsal}`}
          {!lobby && `, ${t.stageOf(s.stage + 1, stages.length)}`}
        </p>
        <h1>
          {lobby
            ? t.screen.here(s.here)
            : (slide?.title ?? vote?.ask ?? (onStage ? t.team(onStage.team) : stage?.title))}
        </h1>
        {slides > 1 && <p>{t.screen.slideOf(s.slide + 1, slides)}</p>}
        {(vote || (stage?.kind === 'show' && slides > 1 && s.slide === slides - 1)) && (
          <p>{t.host.answered(s.lit ?? 0, s.here)}</p>
        )}
        {stage?.kind === 'talk' && !!s.lit && <p role="status">{t.host.again(s.lit)}</p>}
        {left !== null && !lobby && (
          <p className="left">{s.held ? t.play.held : left ? clock(left) : t.timeUp}</p>
        )}
        {live.lost && <p role="alert">{t.lost}</p>}
      </div>

      <div className="steer">
        <SureButton
          key={`${s.stage}.${s.slide}.${s.shown}`}
          disabled={busy || (lobby && s.here === 0)}
          sure={
            move.does !== 'next'
              ? null
              : !next
                ? t.host.sureFinish
                : undone > 0 && left !== 0
                  ? t.host.sure(undone)
                  : null
          }
          onSure={goOn}
        >
          {move.does === 'show'
            ? vote?.answer === undefined
              ? t.host.result
              : t.host.reveal
            : move.does === 'slide'
              ? vote
                ? t.host.nextVote
                : stage?.kind === 'show'
                  ? nextDesign
                    ? t.host.nextTeam(t.team(nextDesign.team))
                    : t.host.toVote
                  : t.host.nextSlide
              : lobby
                ? t.host.start
                : next
                  ? t.host.nextStage(next.title)
                  : t.host.finish}
        </SureButton>
        {!lobby && (
          <>
            <PillButton ghost disabled={busy} onClick={() => void run(s.held ? 'go' : 'hold')}>
              {s.held ? t.host.go : t.host.hold}
            </PillButton>
            <PillButton ghost disabled={busy} onClick={() => void run('more')}>
              {t.host.more}
            </PillButton>
            {s.slide > 0 && (
              <PillButton
                ghost
                disabled={busy}
                onClick={() => void run('slide', s.slide - 1, s.slide)}
              >
                {t.host.backSlide}
              </PillButton>
            )}
            {stage?.kind === 'show' && s.slide < slides - 1 && nextDesign && (
              <PillButton
                ghost
                disabled={busy}
                onClick={() => void run('slide', slides - 1, s.slide)}
              >
                {t.host.toVote}
              </PillButton>
            )}
            {move.does !== 'next' && next && stage?.kind !== 'show' && (
              <SureButton
                ghost
                disabled={busy}
                sure={t.host.skipSure}
                onSure={() => void run('next', s.stage)}
              >
                {t.host.skipStage(next.title)}
              </SureButton>
            )}
            {stage?.kind === 'seats' && (
              <SureButton
                ghost
                disabled={busy}
                sure={t.host.redrawSure}
                onSure={() => void run('redraw')}
              >
                {t.host.redraw}
              </SureButton>
            )}
          </>
        )}
      </div>
      {note && <p role="alert">{note}</p>}

      {lobby && (
        <>
          <div className="ctas">
            <PillLink ghost href={screen}>
              {t.host.showScreen}
            </PillLink>
            <CopyButton label={t.host.copyLink} text={() => playLink(lang, s.code)} />
          </div>
          <p>
            {t.host.screenHint} <b>{location.host + localize(lang, screen)}</b>
          </p>
          <p>{t.host.clicker}</p>
          <h2>{t.host.kit}</h2>
          <ol className="tips">
            {t.host.kitSteps.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ol>
        </>
      )}
      {stage && (
        <>
          <h2>{t.host.say}</h2>
          <ul className="tips">
            {say.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
          {slide && slide.body.map((x) => <p key={x}>{x}</p>)}
          {vote && s.shown && <p>{vote.why}</p>}
          {vote && !s.shown && vote.answer !== undefined && (
            <details>
              <summary>{t.host.answer}</summary>
              <p>{vote.options[vote.answer]}</p>
            </details>
          )}
          {onStage && <Presenting design={onStage} ideas={ideas} />}
          <Asked asked={stage.asked} />
        </>
      )}

      {s.teams.length > 0 && (
        <>
          <h2>{t.host.tables}</h2>
          <ul className="tables">
            {/* whoever asked for help comes first */}
            {s.teams
              .toSorted((a, b) => Number(b.help) - Number(a.help) || a.team - b.team)
              .map((x) => (
                <li key={x.team} className={x.help ? 'at' : ''}>
                  <b>{t.team(x.team)}</b>
                  <span>{x.help ? t.host.needHelp : t.points(x.points)}</span>
                  {!quiet && <pre aria-label={`${x.done}%`}>{bar(x.done, 10)}</pre>}
                  {x.help ? (
                    <button className="tag" onClick={() => void run('helped', x.team)}>
                      {t.host.going}
                    </button>
                  ) : (
                    <button className="tag" onClick={() => void run('thank', x.team)}>
                      {t.host.thank}
                    </button>
                  )}
                </li>
              ))}
          </ul>
        </>
      )}

      <details>
        <summary>{t.host.people(s.people.length)}</summary>
        <p>{t.host.peopleNote}</p>
        <ul className="tables">
          {s.people.map((p) => {
            const name = nameIn(s, p.number, lang);
            return (
              <li key={p.number}>
                <b>{name}</b>
                <span>{!p.here ? t.host.away : p.desk ? t.host.desk : ''}</span>
                {s.teams.length > 0 && (
                  <select
                    value={p.team ?? ''}
                    aria-label={t.host.moveTo(name)}
                    onChange={(e) => void run('move', p.number, Number(e.target.value))}
                  >
                    {p.team === null && <option value="" />}
                    {s.teams.map((x) => (
                      <option key={x.team} value={x.team}>
                        {t.team(x.team)}
                      </option>
                    ))}
                  </select>
                )}
                <button className="tag" onClick={() => void run('drop', p.number)}>
                  {t.host.remove}
                </button>
              </li>
            );
          })}
        </ul>
      </details>

      <div className="ctas">
        {s.stage > 0 && (
          <SureButton
            ghost
            disabled={busy}
            sure={t.host.backSure}
            onSure={() => void run('back', s.stage)}
          >
            {t.host.back}
          </SureButton>
        )}
        {!lobby && (
          <PillLink ghost href={screen}>
            {t.host.showScreen}
          </PillLink>
        )}
        <SureButton ghost disabled={busy} sure={t.host.endSure} onSure={() => void run('end')}>
          {lobby ? t.host.close : t.host.end}
        </SureButton>
      </div>
      <p className="src">
        <Link href="/workshop/host" onClick={onLeave}>
          {t.host.title}
        </Link>
      </p>
    </section>
  );
}
