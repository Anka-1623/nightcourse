'use client';

import { useEffect, useState } from 'react';
import { lessonHref } from '@/content/course';
import type { ExamQuestion } from '@/content/types';
import { rpc } from '@/lib/api';
import { daySeed } from '@/lib/daily';
import { finishQuestion } from '@/lib/progress';
import { nextUtcDay, questionOf, shares, utcDay } from '@/lib/question';
import { isDone, startExam, type Session } from '@/lib/session';
import { ACCOUNTS } from '@/lib/site';
import { updateProgress, useMounted, useProgress } from '@/lib/use-progress';
import { Played } from './countdown';
import { Link, useDict } from './lang';
import { Player } from './player';
import { ReminderSwitch } from './reminder';
import { Report } from './report';
import { ShareCard } from './share-card';

type Props = { pool: ExamQuestion[]; titles: Record<number, string> };
const next = () => nextUtcDay(new Date());

/** One try, like in an exam. The date is only known in the browser. */
export function QuestionPlayer(props: Props) {
  return useMounted() ? <Today {...props} /> : <div className="player" />;
}

function Today({ pool, titles }: Props) {
  const { question: t } = useDict();
  const { asked } = useProgress();
  const [day] = useState(() => utcDay(new Date()));
  const { number, key } = questionOf(day);
  const question = pool.find((q) => q.key === key)!;
  const [session, setSession] = useState(() => startExam([question], 1, daySeed(day)));
  /** Votes for each option. Null while loading. */
  const [votes, setVotes] = useState<number[] | 'failed' | null>(null);
  const [seen] = useState(asked?.day === day ? asked : null);

  useEffect(() => {
    if (!seen || !ACCOUNTS) return;
    let live = true;
    rpc<number[]>('answer_question', { day, question: seen.key }).then(
      (v) => live && setVotes(v),
      () => live && setVotes('failed'),
    );
    return () => void (live = false);
  }, [seen, day]);

  function change(now: Session) {
    if (isDone(now) && !isDone(session)) {
      const pick = session.pick!;
      updateProgress((p) => finishQuestion(p, { day, key, pick }, new Date()));
      if (ACCOUNTS)
        rpc<number[]>('answer_question', { day, question: key, pick }).then(setVotes, () =>
          setVotes('failed'),
        );
    }
    setSession(now);
  }

  if (asked?.day === day)
    return (
      <Played title={t.countdown} next={next} link={{ label: t.more, href: '/daily' }}>
        <Result
          number={number}
          question={question}
          pick={asked.pick}
          votes={votes}
          lesson={titles[question.from]}
        />
      </Played>
    );
  return (
    <Player
      title={t.title}
      time={String(number)}
      moonShare={0.5}
      keyOf={() => key}
      session={session}
      onChange={change}
      end={{ label: t.more, href: '/daily', content: null }}
    />
  );
}

type ResultProps = {
  number: number;
  question: ExamQuestion;
  pick: number;
  votes: number[] | 'failed' | null;
  lesson: string;
};

const BAR = 20;

function Result({ number, question: q, pick, votes, lesson }: ResultProps) {
  const { question: t } = useDict();
  const right = pick === 0;
  const known = Array.isArray(votes) ? votes : null;
  const share = known && shares(known);
  const all = known?.reduce((a, b) => a + b, 0) ?? 0;
  /* a percentage says little before a few people have answered */
  const rightShare = share && all >= 5 ? share[0] : null;
  return (
    <>
      <h2 className="score">{right ? t.right : t.wrong}</h2>
      <p>{q.prompt}</p>
      {q.code && <pre className="codebox">{q.code}</pre>}
      <ul className="votes">
        {q.options.map((option, i) => (
          <li key={option} className={i === 0 ? 'ok' : ''}>
            <span>
              {option}
              {i === pick && <small> ({t.yours})</small>}
            </span>
            {share && (
              <>
                <b>{share[i]}%</b>
                <pre aria-hidden="true">
                  {'#'.repeat(Math.round((share[i] / 100) * BAR)).padEnd(BAR, '.')}
                </pre>
              </>
            )}
          </li>
        ))}
      </ul>
      {ACCOUNTS && (
        <p className="src">{votes === 'failed' ? t.noVotes : all ? t.votes(all) : ''}</p>
      )}
      <p>{q.explain}</p>
      <p className="src">
        {t.source} <Link href={lessonHref(q.from)}>{lesson}</Link>. {t.streak}
      </p>
      <ReminderSwitch />
      <ShareCard
        card={{
          time: String(number),
          moonShare: right ? 1 : 0.3,
          title: right ? t.cardRight(number) : t.cardWrong(number),
          line: t.cardLine(rightShare),
        }}
        post={t.post(number, right, rightShare)}
        path="/question"
      />
      <Report question={q.key} />
    </>
  );
}
