'use client';

import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';
import type { Stage, WorkshopTheme } from '@/content/workshops/types';
import { localize } from '@/i18n';
import { getAccount, ownRpc, useAccount } from '@/lib/account';
import { openVault } from '@/lib/vault';
import {
  askHelp,
  clock,
  getMe,
  getScreen,
  getWeek,
  insist,
  isAnswer,
  keepSeat,
  keepTicket,
  loadSeat,
  nameIn,
  useAwake,
  useLeft,
  useLive,
  useRoomCode,
  type Answer,
  type Me,
  type Seat,
  type Week,
} from '@/lib/workshop';
import { useMounted } from '@/lib/use-progress';
import { AsciiArt } from '../ascii-art';
import { useDict, useLang } from '../lang';
import { PillButton, PillLink } from '../motion';
import { ShareCard } from '../share-card';
import { NameForm, SignIn } from '../sign-in';
import { Extra, Hints } from './extras';
import { SureButton } from './parts';
import {
  Crack,
  Pieces,
  Quiz,
  Raid,
  RoomMoon,
  Seal,
  SealShown,
  roundsOf,
  Together,
  Try,
  WriteLines,
  type OwnSeal,
  type TaskProps,
} from './tasks';
import { Waiting, WaitingCity } from './waiting';

const EVERY_MS = 2500;

/** The phone of someone who takes part. */
export function WorkshopPlay({ themes }: { themes: WorkshopTheme[] }) {
  const mounted = useMounted();
  return mounted ? <Seated themes={themes} /> : <div className="player" />;
}

function Seated({ themes }: { themes: WorkshopTheme[] }) {
  const code = useRoomCode();
  const [seat, setSeat] = useState<Seat | null>(() => {
    const saved = loadSeat();
    /* a new code on the wall means a new room */
    return saved && (!code || code === saved.code) ? saved : null;
  });
  const account = useAccount();
  function take(next: Seat | null) {
    keepSeat(next);
    setSeat(next);
  }
  /* when the account can't be loaded, the seat is still good */
  const mine =
    account.status !== 'out' && (account.name === null || account.name === seat?.name) && seat;
  return mine ? (
    <Room key={mine.token} seat={mine} themes={themes} />
  ) : (
    <Door code={code} onSeat={take} />
  );
}

/** Sign in or make an account, choose a name if there's none yet, and take a seat. */
function Door({ code, onSeat }: { code: string; onSeat: (seat: Seat) => void }) {
  const t = useDict().workshop;
  const { status, name, unsaved } = useAccount();
  const [renaming, setRenaming] = useState(false);
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState<Answer | 'failed' | null>(code ? null : 'no_room');

  /* nobody should make an account for a room that doesn't exist */
  useEffect(() => {
    if (!code) return;
    getScreen(code).catch((e: Error) => {
      if (isAnswer(e.message)) setProblem(e.message);
    });
  }, [code]);

  async function enter() {
    setBusy(true);
    setProblem(null);
    try {
      const { token } = await ownRpc<{ token: string }>('workshop_join', { room_code: code });
      const { name: mine } = getAccount();
      onSeat({ code, token, name: mine ?? '' });
    } catch (e) {
      const said = e instanceof Error ? e.message : '';
      setProblem(isAnswer(said) ? said : 'failed');
      setBusy(false);
    }
  }
  if (problem === 'no_room')
    return (
      <section className="panel">
        <h1>{t.title}</h1>
        <p role="alert">{t.problems.no_room}</p>
        <PillLink href="/workshop">{t.haveCode}</PillLink>
      </section>
    );
  if (status === 'loading') return <section className="panel" />;
  if (status === 'out')
    return (
      <section className="panel">
        <SignIn title={t.play.signIn} text={t.play.signInText(code)} />
      </section>
    );
  return (
    <section className="panel">
      <h1>{t.play.ready(code)}</h1>
      {!name && unsaved ? (
        <>
          <p role="alert">{t.problems.failed}</p>
          <PillButton onClick={() => location.reload()}>{t.play.again}</PillButton>
        </>
      ) : !name || renaming ? (
        <>
          <p>{t.play.nameText}</p>
          <NameForm
            current={name}
            onSaved={() => {
              setRenaming(false);
              void enter();
            }}
          />
        </>
      ) : (
        <>
          <p>{t.play.nameShown}</p>
          <div className="ctas">
            <PillButton disabled={busy} onClick={() => void enter()}>
              {busy ? t.joining : t.play.joinAs(name)}
            </PillButton>
            <PillButton ghost disabled={busy} onClick={() => setRenaming(true)}>
              {t.play.rename}
            </PillButton>
          </div>
        </>
      )}
      {problem && <p role="alert">{t.problems[problem]}</p>}
    </section>
  );
}

function Room({ seat, themes }: { seat: Seat; themes: WorkshopTheme[] }) {
  const t = useDict().workshop;
  const lang = useLang();
  const router = useRouter();
  function onLeave() {
    keepSeat(null);
    router.push(localize(lang, '/workshop'));
  }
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

  const name = nameIn(me, me.number, lang);
  if (me.ended) return <Over me={me} name={name} onLeave={onLeave} />;
  const live_ = stage?.kind === 'try' && !!(stage.page.run || stage.page.toy);
  const waiting = me.team === null;
  return (
    <div className="player workshop">
      <section className={`side ${live_ || waiting || stage?.kind === 'seats' ? '' : 'slim'}`}>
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
        {waiting ? (
          <WaitingCity me={me} name={name} />
        ) : stage?.kind === 'seats' ? (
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
            <Waiting me={me} token={seat.token} />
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
      : done[0] !== undefined &&
        (stage.kind !== 'crack' || Object.keys(done).length >= roundsOf(me));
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
              {t.with} <b>{mates.map((n) => nameIn(me, n, lang)).join(', ')}</b>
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

      {!finished && stage.hints && <Hints {...props} />}

      {finished && !quiet && (
        <div className="finished" role="status">
          <h3>{alone ? t.done : t.teamDone}</h3>
          {crack && (
            <p>
              <b>{t.found(Object.values(done).map(String))}</b> {t.foundBy}
            </p>
          )}
          {seal && own && <SealShown own={own} />}
          {stage.after && <p>{stage.after}</p>}
          {stage.extra && <Extra {...props} />}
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
