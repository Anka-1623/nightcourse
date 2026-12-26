'use client';

import { useCallback, useEffect, useState } from 'react';
import type { Stage, WorkshopTheme } from '@/content/workshops/types';
import { openVault } from '@/lib/vault';
import {
  askHelp,
  clock,
  codeInAddress,
  getMe,
  getWeek,
  insist,
  keepSeat,
  keepTicket,
  loadSeat,
  nameOf,
  useAwake,
  useLeft,
  useLive,
  type Me,
  type Seat,
  type Week,
} from '@/lib/workshop';
import { useMounted } from '@/lib/use-progress';
import { AsciiArt } from '../ascii-art';
import { useDict, useLang } from '../lang';
import { PillButton, PillLink } from '../motion';
import { ShareCard } from '../share-card';
import { SureButton, useJoin } from './parts';
import {
  Crack,
  Pieces,
  Quiz,
  Raid,
  RoomMoon,
  Seal,
  SealShown,
  Together,
  Try,
  WriteLines,
  type OwnSeal,
  type TaskProps,
} from './tasks';

const EVERY_MS = 2500;

/** The phone of someone who takes part. */
export function WorkshopPlay({ themes }: { themes: WorkshopTheme[] }) {
  const mounted = useMounted();
  return mounted ? <Seated themes={themes} /> : <div className="player" />;
}

function Seated({ themes }: { themes: WorkshopTheme[] }) {
  const [seat, setSeat] = useState<Seat | null>(() => {
    const saved = loadSeat();
    const code = codeInAddress();
    /* a new code on the wall means a new room */
    return saved && (!code || code === saved.code) ? saved : null;
  });
  function take(next: Seat | null) {
    keepSeat(next);
    setSeat(next);
  }
  return seat ? (
    <Room key={seat.token} seat={seat} themes={themes} onLeave={() => take(null)} />
  ) : (
    <Door onSeat={take} />
  );
}

/** A tap, and not just opening the link: apps that preview links would take seats otherwise. */
function Door({ onSeat }: { onSeat: (seat: Seat) => void }) {
  const t = useDict().workshop;
  const [code] = useState(codeInAddress);
  const { busy, problem, enter } = useJoin(onSeat);
  if (!code)
    return (
      <section className="panel">
        <h1>{t.title}</h1>
        <p>{t.problems.no_room}</p>
        <PillLink href="/workshop">{t.haveCode}</PillLink>
      </section>
    );
  return (
    <section className="panel">
      <h1>{t.play.ready(code)}</h1>
      <p>{t.play.readyText}</p>
      <PillButton disabled={busy} onClick={() => void enter(code)}>
        {busy ? t.joining : t.join}
      </PillButton>
      {problem && <p role="alert">{problem}</p>}
    </section>
  );
}

function Room({
  seat,
  themes,
  onLeave,
}: {
  seat: Seat;
  themes: WorkshopTheme[];
  onLeave: () => void;
}) {
  const t = useDict().workshop;
  const lang = useLang();
  const live = useLive(
    useCallback(() => getMe(seat.token), [seat.token]),
    EVERY_MS,
  );
  const left = useLeft(live);
  const me = live.data;
  const stage = me ? themes.find((x) => x.id === me.theme)?.stages[me.stage] : undefined;
  const [board, setBoard] = useState<HTMLElement | null>(null);
  const [own, setOwn] = useState<OwnSeal | null>(null);
  useAwake(!!me && !me.ended);

  /* the contracts are the largest download, so get them while people are still sitting down */
  useEffect(() => void openVault().catch(() => {}), []);
  const ticket = me?.ticket;
  useEffect(() => {
    if (ticket) keepTicket(ticket);
  }, [ticket]);
  const index = me?.stage;
  useEffect(() => {
    scrollTo(0, 0); // braces, because new browsers return a promise here
  }, [index]);

  if (live.problem === 'no_room' || (live.problem && !me))
    return (
      <section className="panel">
        <h1>{t.title}</h1>
        <p role="alert">{t.problems[live.problem]}</p>
        <PillButton onClick={onLeave}>{t.haveCode}</PillButton>
      </section>
    );
  if (!me) return <div className="player" />;

  const name = nameOf(me.number, lang);
  if (me.ended) return <Over me={me} name={name} onLeave={onLeave} />;
  const live_ = stage?.kind === 'try' && !!(stage.page.run || stage.page.toy);
  return (
    <div className="player workshop">
      <section className={`side ${live_ || stage?.kind === 'seats' ? '' : 'slim'}`}>
        <div className="seat">
          <span>
            {t.you} <b>{name}</b>
          </span>
          {me.team !== null && <span>{t.team(me.team)}</span>}
          {left !== null && me.stage >= 0 && (
            <span className="left">{left ? clock(left) : t.timeUp}</span>
          )}
        </div>
        {live.lost && (
          <p className="lost" role="status">
            {t.lost}
          </p>
        )}
        {me.team !== null && stage?.kind === 'seats' ? (
          <p className="teamnumber">{me.team}</p>
        ) : live_ ? (
          <div key={me.stage} ref={setBoard} />
        ) : (
          stage?.art && <AsciiArt className="art" art={stage.art} />
        )}
      </section>
      <section className="work">
        {me.held && (
          <div className="heldup" role="status">
            <h2>{t.play.held}</h2>
            <p>{t.play.heldText}</p>
          </div>
        )}
        {/* what somebody has typed stays while everyone looks up */}
        <div className="stage" key={me.stage} hidden={me.held}>
          {me.team === null || !stage ? (
            <>
              <h2>{t.play.lobby}</h2>
              <p>{t.play.lobbyText}</p>
            </>
          ) : (
            <StageView
              stage={stage}
              me={me}
              token={seat.token}
              refresh={live.refresh}
              board={board}
              own={own}
              onSealed={setOwn}
            />
          )}
        </div>
        <div className="act btns" hidden={me.held}>
          {me.team !== null && stage && !['seats', 'talk'].includes(stage.kind) ? (
            <PillButton
              ghost
              onClick={() =>
                void insist(() => askHelp(seat.token, !me.help)).then(() => live.refresh())
              }
            >
              {me.help ? t.play.helpComing : t.play.help}
            </PillButton>
          ) : (
            <SureButton ghost sure={t.play.leaveSure} onSure={onLeave}>
              {t.play.leave}
            </SureButton>
          )}
        </div>
      </section>
    </div>
  );
}

type ViewProps = TaskProps & { own: OwnSeal | null; onSealed: (own: OwnSeal) => void };

const ALONE = ['try', 'quiz', 'raid', 'together'];

function StageView({ own, onSealed, ...props }: ViewProps) {
  const t = useDict().workshop.play;
  const lang = useLang();
  const { stage, me } = props;
  const done = me.done ?? {};
  const alone = ALONE.includes(stage.kind);
  const finished = alone
    ? done[me.number] !== undefined
    : stage.kind === 'write'
      ? stage.lines.every((_, i) => done[i] !== undefined)
      : done[0] !== undefined;
  /** After a reload there's nothing left to do. Otherwise the answer stays, with its explanation. */
  const [wasDone] = useState(finished);
  const show = <K extends Stage['kind']>(kind: K) =>
    stage.kind === kind ? (props as unknown as TaskProps<K>) : null;

  const trying = show('try');
  const quiz = show('quiz');
  const pieces = show('pieces');
  const crack = show('crack');
  const write = show('write');
  const seal = show('seal');
  const raid = show('raid');
  const together = show('together');
  const mates = (me.mates ?? []).filter((n) => n !== me.number);
  const quiet = stage.kind === 'seats' || stage.kind === 'talk';

  return (
    <>
      <h2>{stage.title}</h2>
      {(!finished || !wasDone) && stage.body.map((p) => <p key={p}>{p}</p>)}
      {stage.kind === 'seats' && (
        <p>
          {mates.length ? (
            <>
              {t.with} <b>{mates.map((n) => nameOf(n, lang)).join(', ')}</b>
            </>
          ) : (
            t.alone
          )}
        </p>
      )}
      {stage.kind === 'talk' && <p className="hands">{t.listen}</p>}
      {trying && !wasDone && <Try {...trying} />}
      {quiz && !wasDone && <Quiz {...quiz} />}
      {pieces && !finished && <Pieces {...pieces} />}
      {crack && !finished && <Crack {...crack} />}
      {write && !wasDone && <WriteLines {...write} />}
      {seal && !finished && <Seal {...seal} onSealed={onSealed} />}
      {raid && <Raid {...raid} />}
      {together && !wasDone && <Together {...together} />}
      {together && <RoomMoon me={me} />}

      {finished && !quiet && (
        <div className="finished" role="status">
          <h3>{alone ? t.done : t.teamDone}</h3>
          {crack && (
            <p>
              <b>{t.found(done[0])}</b> {t.foundBy}
            </p>
          )}
          {seal && own && <SealShown own={own} />}
          {stage.after && <p>{stage.after}</p>}
          {!together && !raid && <p>{t.wait}</p>}
        </div>
      )}
    </>
  );
}

function Over({ me, name, onLeave }: { me: Me; name: string; onLeave: () => void }) {
  const t = useDict().workshop;
  const [week, setWeek] = useState<Week | null>(null);
  const { ticket } = me;
  useEffect(() => {
    if (!ticket) return;
    let live = true;
    keepTicket(ticket);
    getWeek().then(
      (w) => live && setWeek(w),
      () => {},
    );
    return () => void (live = false);
  }, [ticket]);
  const held = !!me.sealed && !me.open;
  const points = me.points ?? 0;
  return (
    <section className="panel over">
      <h1>{t.play.over}</h1>
      <p>
        {name}. {me.team !== null && t.play.overText(points)}
      </p>
      {me.team !== null && (
        <ShareCard
          card={{
            time: String(points),
            moonShare: held ? 1 : 0.7,
            title: held ? t.play.cardHeld : t.play.cardDone,
            line: t.play.cardLine(t.team(me.team), points),
          }}
          post={t.play.post(held)}
          path="/workshop"
        />
      )}
      {week && (
        <>
          <h2>{t.play.weekTitle}</h2>
          <p>{t.play.week(week.lessons, week.goal)}</p>
        </>
      )}
      <div className="ctas">
        <PillLink href="/start">{t.play.more}</PillLink>
        <PillButton ghost onClick={onLeave}>
          {t.play.leave}
        </PillButton>
      </div>
    </section>
  );
}
