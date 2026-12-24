'use client';

import { useEffect, useRef, useState } from 'react';
import { lessonHref, timeOf } from '@/content/course';
import { GOALS, LEVELS, pathLessons, type GoalId, type LevelId } from '@/content/paths';
import { bigTime, moon } from '@/lib/ascii';
import { choosePath, nextLesson, pathDone, pathOf } from '@/lib/progress';
import { updateProgress, useProgress } from '@/lib/use-progress';
import { useDict } from './lang';
import { PillLink } from './motion';

const MOON_COLS = 40;

/** Two questions: what for, and from where. The clock shows where the answer would start. */
export function PathPicker({ onDone }: { onDone?: () => void }) {
  const t = useDict().start;
  const { path } = useProgress();
  const [goal, setGoal] = useState<GoalId | null>(null);
  const [level, setLevel] = useState<LevelId>('new');
  const [hover, setHover] = useState<GoalId | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  /* the buttons change under the reader, so the new question gets the focus */
  useEffect(() => {
    if (moved.current) heading.current?.focus();
    moved.current = true;
  }, [goal]);

  function finish(chosen: LevelId) {
    updateProgress((p) => choosePath(p, goal!, chosen, new Date()));
    onDone?.();
  }
  const first = pathLessons(goal ?? hover ?? 'midnight', goal ? level : 'new')[0];

  return (
    <div className="player pathpick">
      <Side time={timeOf(first)} share={goal ? 0.75 : 0.3} title={t.clock} />
      <section className="work">
        <div className="prog">
          {goal && (
            <button className="leave" onClick={() => setGoal(null)}>
              {t.back}
            </button>
          )}
          <span>{t.step(goal ? 2 : 1, 2)}</span>
        </div>
        <div className="stage">
          <h2 ref={heading} tabIndex={-1}>
            {goal ? t.levelQuestion : t.goalQuestion}
          </h2>
          {goal
            ? LEVELS.map((id) => (
                <Choice
                  key={id}
                  {...t.levels[id]}
                  mark={timeOf(pathLessons(goal, id)[0])}
                  on={path?.goal === goal && path.level === id}
                  onLook={(on) => setLevel(on ? id : 'new')}
                  onClick={() => finish(id)}
                />
              ))
            : GOALS.map((id, i) => (
                <Choice
                  key={id}
                  {...t.goals[id]}
                  mark={'ABCD'[i]}
                  on={path?.goal === id}
                  onLook={(on) => setHover(on ? id : null)}
                  onClick={() => setGoal(id)}
                />
              ))}
        </div>
      </section>
    </div>
  );
}

type ChoiceProps = {
  name: string;
  text: string;
  mark: string;
  /** This is the current choice. */
  on: boolean;
  onLook: (on: boolean) => void;
  onClick: () => void;
};

function Choice({ name, text, mark, on, onLook, onClick }: ChoiceProps) {
  return (
    <button
      className={`opt big ${on ? 'was' : ''}`}
      aria-current={on || undefined}
      onPointerEnter={() => onLook(true)}
      onPointerLeave={() => onLook(false)}
      onFocus={() => onLook(true)}
      onBlur={() => onLook(false)}
      onClick={onClick}
    >
      <span>{mark}</span>
      <div>
        <b>{name}</b>
        <small>{text}</small>
      </div>
    </button>
  );
}

function Side({ time, share, title }: { time: string; share: number; title: string }) {
  const { lit, dark } = moon(MOON_COLS, share, 1);
  return (
    <section className="side">
      <h1>{title}</h1>
      <pre className="clock" role="img" aria-label={time}>
        {bigTime(time)}
      </pre>
      <div
        className="moon"
        aria-hidden="true"
        style={{ '--cols': MOON_COLS } as React.CSSProperties}
      >
        <pre className="moondark">{dark}</pre>
        <pre>{lit}</pre>
      </div>
    </section>
  );
}

type Titles = Record<number, string>;

/** The questions on a page of their own, for people without an account. */
export function StartView({ titles }: { titles: Titles }) {
  const [done, setDone] = useState(false);
  return done ? <Ready titles={titles} /> : <PathPicker onDone={() => setDone(true)} />;
}

function Ready({ titles }: { titles: Titles }) {
  const { start: t, nav, course } = useDict();
  const p = useProgress();
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => heading.current?.focus(), []);
  const next = nextLesson(p);
  const time = timeOf(next ?? pathOf(p)[0]);
  return (
    <div className="player pathpick">
      <Side time={time} share={1} title={t.clock} />
      <section className="work">
        <div />
        <div className="stage">
          <h2 ref={heading} tabIndex={-1}>
            {p.path && t.goals[p.path.goal].name}
          </h2>
          <p>{t.ready(pathOf(p).length, pathDone(p))}</p>
          {next && <p>{t.first(titles[next])}</p>}
          <p className="src">{t.changeNote}</p>
        </div>
        <div className="act btns">
          <PillLink ghost href="/course">
            {nav.seeCourse}
          </PillLink>
          {next && (
            <PillLink className="go" href={lessonHref(next)}>
              {course.startAt(time)}
            </PillLink>
          )}
        </div>
      </section>
    </div>
  );
}
