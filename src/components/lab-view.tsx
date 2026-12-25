'use client';

import { useCallback, useEffect, useState } from 'react';
import { lessonHref, timeOf } from '@/content/course';
import { LABS, PEOPLE, taskKey, type Args, type LabId } from '@/content/labs';
import type { LabText } from '@/content/lab-text';
import { bigTime } from '@/lib/ascii';
import { openBench, type Bench, type Call } from '@/lib/lab';
import { finishTasks } from '@/lib/progress';
import { updateProgress, useProgress } from '@/lib/use-progress';
import { Choice, CircuitRow, Ledger, Outcome } from './bench-parts';
import { Link, useDict } from './lang';
import { PillButton } from './motion';

type Props = { id: LabId; text: LabText; source: string };

export function LabView({ id, text, source }: Props) {
  const { lab: t, course } = useDict();
  const lab = LABS[id];
  const { labs } = useProgress();
  const [bench, setBench] = useState<Bench | 'failed' | null>(null);
  const [log, setLog] = useState<Call[]>([]);
  const [who, setWho] = useState(0);
  const [cheat, setCheat] = useState(false);
  const [busy, setBusy] = useState(false);
  /** The task that the last call finished. */
  const [just, setJust] = useState<number | null>(null);

  const start = useCallback(() => {
    let current = true;
    openBench(id).then(
      (b) => current && setBench(b),
      () => current && setBench('failed'),
    );
    return () => {
      current = false;
    };
  }, [id]);
  useEffect(start, [start]);

  const last = log.at(-1);
  const ready = bench !== null && bench !== 'failed';
  const rows = last?.rows ?? (ready ? bench.rows : []);
  const before = log.at(-2)?.rows ?? (ready ? bench.rows : []);
  const isDone = (i: number) => labs.includes(taskKey(id, i));
  const next = lab.tasks.findIndex((_, i) => !isDone(i));
  const count = lab.tasks.filter((_, i) => isDone(i)).length;

  async function call(circuit: string, args: Args) {
    if (!ready || busy) return;
    setBusy(true);
    const all = [...log, await bench.call(who, circuit, args, cheat)];
    setLog(all);
    setBusy(false);
    const done = [...lab.tasks.keys()].filter((i) => lab.tasks[i](all));
    setJust(done.find((i) => !lab.tasks[i](log)) ?? null);
    const keys = done.map((i) => taskKey(id, i));
    updateProgress((p) => finishTasks(p, keys, new Date()));
  }
  function reset() {
    setBench(null);
    setLog([]);
    setJust(null);
    start();
  }

  return (
    <div className="player lab">
      <section className="side">
        <pre className="clock" aria-hidden="true">
          {bigTime(timeOf(lab.lesson))}
        </pre>
        <h1>{text.title}</h1>
        <h2>{t.ledger}</h2>
        <Ledger rows={rows} before={last ? before : rows} empty={t.empty} />
      </section>
      <section className="work">
        <div className="prog">
          <Link href="/lab" className="leave">
            {t.title}
          </Link>
          <span>{course.labDone(count, lab.tasks.length)}</span>
          <Link href={lessonHref(lab.lesson)} className="leave">
            {t.toLesson}
          </Link>
        </div>
        <div className="stage">
          <h2>{next < 0 ? t.allDone : text.tasks[next].todo}</h2>
          <p>{text.intro}</p>
          {bench === 'failed' ? (
            <p role="status">{t.failed}</p>
          ) : (
            <>
              {lab.people > 1 && (
                <Choice
                  label={t.who}
                  options={PEOPLE.slice(0, lab.people)}
                  value={who}
                  onChange={setWho}
                />
              )}
              {lab.cheats && (
                <Choice
                  label={t.device}
                  options={[t.honest, t.lying]}
                  value={Number(cheat)}
                  onChange={(v) => setCheat(v === 1)}
                />
              )}
              {lab.circuits.map((c) => (
                <CircuitRow
                  key={c.name}
                  circuit={c}
                  people={lab.people}
                  disabled={!ready || busy}
                  onCall={(args) => call(c.name, args)}
                />
              ))}
              <div className="outcome" role="status">
                {!ready ? <p>{t.loading}</p> : last && <Outcome key={log.length} call={last} />}
              </div>
            </>
          )}
          <h3>{t.tasks}</h3>
          <ol className="tasks">
            {text.tasks.map(({ todo, why }, i) => (
              <li key={todo} className={i === next ? 'at' : ''}>
                <span aria-hidden="true">{isDone(i) ? '[x]' : '[ ]'}</span>
                <div>
                  {todo}
                  {isDone(i) && <small>{why}</small>}
                </div>
              </li>
            ))}
          </ol>
          <details>
            <summary>{t.source}</summary>
            <pre className="codebox">{source}</pre>
          </details>
          <p className="src">{t.note}</p>
        </div>
        <div className="act">
          <p className="fb" role="status">
            {just !== null && (
              <>
                <b>[x]</b> {text.tasks[just].why}
              </>
            )}
          </p>
          <div className="btns">
            <PillButton ghost disabled={!log.length || busy} onClick={reset}>
              {t.reset}
            </PillButton>
          </div>
        </div>
      </section>
    </div>
  );
}
