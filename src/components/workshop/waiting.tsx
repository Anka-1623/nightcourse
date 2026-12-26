'use client';

import { useEffect, useMemo, useState } from 'react';
import { insist, sendStar, type Me } from '@/lib/workshop';
import { useDict } from '../lang';
import { PillButton } from '../motion';
import { NightCity, type Wish } from './city';

const PROMPT_MS = 15_000;
/** The server takes one star every four seconds. */
const STAR_MS = 5000;

/** Something to talk about, a new one every now and then. */
export function Prompts() {
  const { meanwhile } = useDict().workshop;
  const [at, setAt] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => setAt((i) => i + 1), PROMPT_MS);
    return () => clearInterval(timer);
  }, []);
  const text = meanwhile[at % meanwhile.length];
  return (
    <p className="prompt" key={text}>
      {text}
    </p>
  );
}

/* the star is thrown in one half of the phone and shows up in the other */
const THROWN = 'workshop-star';

/** The city on a phone, with this person's own window. */
export function WaitingCity({ me, name }: { me: Me; name: string }) {
  const [wishes, setWishes] = useState<Wish[]>([]);
  useEffect(() => {
    const add = () =>
      setWishes((all) => [...all.slice(-5), { key: String(performance.now()), text: name }]);
    addEventListener(THROWN, add);
    return () => removeEventListener(THROWN, add);
  }, [name]);
  /* phones only hear how many there are, and that's enough for the picture */
  const others = Math.max(0, me.here - 1);
  const lit = useMemo(() => {
    const rest = Array.from({ length: others + 1 }, (_, i) => i).filter((n) => n !== me.number);
    return [me.number, ...rest.slice(0, others)];
  }, [others, me.number]);
  return <NightCity lit={lit} mine={me.number} wishes={wishes} />;
}

export function Waiting({ me, token }: { me: Me; token: string }) {
  const t = useDict().workshop;
  const [resting, setResting] = useState(false);
  useEffect(() => {
    if (!resting) return;
    const timer = setTimeout(() => setResting(false), STAR_MS);
    return () => clearTimeout(timer);
  }, [resting]);
  return (
    <>
      <h2>{t.play.lobby}</h2>
      <p>
        {t.screen.here(me.here)}. {t.play.lobbyText}
      </p>
      <PillButton
        disabled={resting}
        onClick={() => {
          setResting(true);
          dispatchEvent(new Event(THROWN));
          void insist(() => sendStar(token), 2);
        }}
      >
        {resting ? t.play.starSent : t.play.star}
      </PillButton>
      <Prompts />
    </>
  );
}
