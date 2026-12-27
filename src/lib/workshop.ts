'use client';

import { useSearchParams } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { localize, type Lang } from '../i18n';
import { rpc } from './api';
import { ACCOUNTS } from './site';
import type { Way } from './vault';

/* ---------- what the server says ---------- */

export type View = {
  code: string;
  theme: string;
  /** -1 while people arrive. */
  stage: number;
  rehearsal: boolean;
  held: boolean;
  ended: boolean;
  /** Seconds. Can be below zero. */
  left: number | null;
  /** The slide, the question or the team on stage. */
  slide: number;
  /** The answer or the result can be seen. */
  shown: boolean;
  /** Milliseconds since the draw, while people look for their table. */
  drawn: number | null;
  /** How many teams there are. */
  tables: number;
  here: number;
  top: { team: number; points: number }[];
  /** By number. Made-up people have none. */
  names?: Record<string, string> | null;
};
/** `team` is below zero for the vaults that the site brings along. */
export type Target = { team: number; way: Way; seal: string; open: boolean };
/** What a team decided: the idea, then a place for each of its facts. */
export type Design = { team: number; picks: number[] };
/** How often each option, or each team, was chosen. Empty until it's shown. */
export type Tally = Record<string, number> | null;
export type Me = View & {
  number: number;
  team: number | null;
  /** Everyone in the team, in order. It decides who gets which part. */
  mates?: number[];
  /** Those of them who are on a computer. */
  desks?: number[];
  points?: number;
  /** Finished parts and their value. When everyone works alone, a part is a person's number. */
  done?: Record<string, number>;
  help?: boolean;
  /** How many hints the team has opened. */
  hints?: number;
  /** 1 or 0 once this person has answered the extra task. */
  extra?: number | null;
  sealed?: Way | null;
  open?: boolean;
  ticket?: string | null;
  hash?: string;
  /** How many codes the team has to find in this stage. */
  rounds?: number;
  targets?: Target[];
  lit?: number;
  tally?: Tally;
  designs?: Design[];
};
export type Screen = View & {
  teams: { team: number; done: number; sealed: boolean; open: boolean }[];
  arrived: number[] | null;
  /** People who sent a shooting star just now. */
  waves?: { number: number; at: number }[] | null;
  /** The site's own, in a raid. `by` is the team that was first. */
  vaults?: { team: number; by: number | null }[];
  /** Who was drawn into which team. */
  seated?: { number: number; team: number }[] | null;
  tally?: Tally;
  designs?: Design[] | null;
  lit: number;
  right: number | null;
};
export type Panel = View & {
  report: string | null;
  teams: { team: number; points: number; done: number; help: boolean }[];
  people: { number: number; team: number | null; bot: boolean; here: boolean; desk?: boolean }[];
  /** Answers to the question, or people who want to hear the slide again. */
  lit?: number;
  designs?: Design[] | null;
};
export type WorkshopReport = {
  id: string;
  held_on: string;
  theme: string;
  people: number;
  teams: number;
  minutes: number;
  stages: { kind: string; done: number | null }[];
  lessons: number;
};
export type Mine = {
  rooms: { code: string; theme: string; stage: number; rehearsal: boolean }[];
  reports: WorkshopReport[];
};

/* ---------- names ---------- */

/** For the made-up people in a rehearsal. Everyone else has a name of their own. */
const NAMES: Record<Lang, [string[], string[]]> = {
  en: [
    'Purple,Quiet,Brave,Silver,Sleepy,Golden,Swift,Curious,Blue,Gentle,Lucky,Frosty,Clever,Red,Dancing,Green,Patient,Orange,Tiny,Bright'.split(
      ',',
    ),
    'Owl,Fox,Bear,Moth,Cat,Wolf,Heron,Badger,Hare,Otter,Raven,Lynx,Turtle,Falcon,Hedgehog,Dolphin,Crane,Beetle,Deer,Seal'.split(
      ',',
    ),
  ],
  tr: [
    'Mor,Sessiz,Cesur,Gümüş,Uykulu,Altın,Çevik,Meraklı,Mavi,Nazik,Şanslı,Ayazlı,Zeki,Kırmızı,Dans Eden,Yeşil,Sabırlı,Turuncu,Minik,Parlak'.split(
      ',',
    ),
    'Baykuş,Tilki,Ayı,Pervane,Kedi,Kurt,Balıkçıl,Porsuk,Tavşan,Su Samuru,Kuzgun,Vaşak,Kaplumbağa,Şahin,Kirpi,Yunus,Turna,Uğur Böceği,Geyik,Fok'.split(
      ',',
    ),
  ],
};
export const nameIn = (room: View, number: number, lang: Lang) =>
  room.names?.[number] ?? madeUpName(number, lang);
/** Different for the first 400 people in a room. */
export function madeUpName(number: number, lang: Lang): string {
  const [first, second] = NAMES[lang];
  return `${first[number % 20]} ${second[(number * 7 + Math.floor(number / 20)) % 20]}`;
}

/* ---------- this phone ---------- */

const PLAYER_KEY = 'nightcourse-workshop';
const WEEK_KEY = 'nightcourse-workshop-week';
/** `name` is whose seat it is: somebody else may sign in on the same phone. */
export type Seat = { code: string; token: string; name: string };

function load<T>(key: string): T | null {
  try {
    return JSON.parse(localStorage.getItem(key) ?? 'null') as T | null;
  } catch {
    return null;
  }
}
function keep(key: string, value: unknown) {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, JSON.stringify(value));
  } catch {}
}
export const loadSeat = () => load<Seat>(PLAYER_KEY);
export const keepSeat = (seat: Seat | null) => keep(PLAYER_KEY, seat);

/** People read a code from a wall, so be generous. */
export const cleanCode = (text: string) =>
  text
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '')
    .slice(0, 5);
/**
 * The room in the address. It isn't `?code=`, because that's how a sign-in comes back.
 *
 * Asks the router: after a click inside the site, `location` still holds the old address while the
 * new page renders. Only for components that show up after mounting, or the build complains.
 */
export const useRoomCode = () => cleanCode(useSearchParams().get('room') ?? '');
export const playPath = (code: string) => `/workshop/play?room=${code}`;
export const playLink = (lang: Lang, code: string) =>
  location.origin + localize(lang, playPath(code));

/* ---------- calls ---------- */

export const getMe = (token: string) => rpc<Me>('workshop_me', { player: token });
export const getScreen = (code: string) => rpc<Screen>('workshop_screen', { room_code: code });
export const mark = (token: string, stage: number, part = 0, value = 0) =>
  rpc('workshop_mark', { player: token, at_stage: stage, part, value });
export const sendSeal = (token: string, stage: number, way: Way, seal: string) =>
  rpc('workshop_seal', { player: token, at_stage: stage, way, seal });
export const breakSeal = (token: string, stage: number, target: number, guess: number) =>
  rpc('workshop_break', { player: token, at_stage: stage, target, guess });
export const askHelp = (token: string, needed: boolean) =>
  rpc('workshop_help', { player: token, needed });

export const openHint = (token: string, stage: number, hint: number) =>
  rpc('workshop_hint', { player: token, at_stage: stage, hint });
export const sendExtra = (token: string, stage: number, good: boolean) =>
  rpc('workshop_extra', { player: token, at_stage: stage, good });
export const sendStar = (token: string) => rpc('workshop_wave', { player: token });

/** Counts what belongs to one slide or question of a stage. The server does the same. */
export const slideKey = (me: Me) => me.slide * 1000 + me.number;
/** On a computer it's easier to write code, so the draw spreads those out. */
export const atDesk = () => matchMedia('(hover: hover) and (pointer: fine)').matches;

/** Keeps trying: in a full room the connection comes and goes. */
export async function insist(call: () => Promise<unknown>, tries = 5): Promise<boolean> {
  for (let i = 0; i < tries; i++) {
    try {
      await call();
      return true;
    } catch (e) {
      /* the server has said no, and it will say no again */
      if (e instanceof Error && isAnswer(e.message)) return false;
      await new Promise((r) => setTimeout(r, 800 * 2 ** i));
    }
  }
  return false;
}
const ANSWERS = ['no_room', 'over', 'full', 'too_late', 'wrong', 'not_yours'] as const;
export type Answer = (typeof ANSWERS)[number];
export const isAnswer = (message: string): message is Answer => ANSWERS.some((a) => a === message);

/* ---------- staying up to date ---------- */

export type Live<T> = {
  data: T | null;
  /** Why there's nothing to show: the server's word for it. */
  problem: Answer | null;
  /** The last tries didn't get through. What's on the screen may be old. */
  lost: boolean;
  /** When `data` came in, for countdowns. */
  at: number;
  refresh: () => Promise<void>;
};

/** Asks again and again while the page is visible, a little out of step with the other phones. */
export function useLive<T>(ask: (() => Promise<T>) | null, everyMs: number): Live<T> {
  const [state, setState] = useState<Omit<Live<T>, 'refresh'>>({
    data: null,
    problem: null,
    lost: false,
    at: 0,
  });
  const latest = useRef(ask);
  const turn = useRef(0);
  const misses = useRef(0);
  useEffect(() => {
    latest.current = ask;
  }, [ask]);

  const refresh = useCallback(async () => {
    const mine = ++turn.current;
    if (!latest.current) return;
    try {
      const data = await latest.current();
      misses.current = 0;
      /* a slow answer must not undo a newer one */
      if (mine === turn.current) setState({ data, problem: null, lost: false, at: Date.now() });
    } catch (e) {
      const message = e instanceof Error ? e.message : '';
      if (mine !== turn.current) return;
      if (isAnswer(message)) setState((s) => ({ ...s, problem: message, lost: false }));
      else if (++misses.current > 1) setState((s) => ({ ...s, lost: true }));
    }
  }, []);

  const on = ask !== null;
  useEffect(() => {
    if (!on) return;
    let timer: ReturnType<typeof setTimeout>;
    let stopped = false;
    async function loop() {
      if (!document.hidden) await refresh();
      if (!stopped) timer = setTimeout(loop, everyMs * (0.85 + Math.random() * 0.3));
    }
    function wake() {
      if (!document.hidden) void refresh();
    }
    void loop();
    document.addEventListener('visibilitychange', wake);
    addEventListener('online', wake);
    return () => {
      stopped = true;
      clearTimeout(timer);
      document.removeEventListener('visibilitychange', wake);
      removeEventListener('online', wake);
    };
  }, [on, everyMs, refresh]);

  return { ...state, refresh };
}

/** Seconds that are left right now, never below zero. Stands still while everyone is paused. */
export function useLeft({ data, at }: { data: View | null; at: number }): number | null {
  const [now, setNow] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 500);
    return () => clearInterval(timer);
  }, []);
  if (!data || data.left === null) return null;
  const gone = data.held ? 0 : Math.max(0, now - at) / 1000;
  return Math.max(0, Math.round(data.left - gone));
}
export const clock = (seconds: number) =>
  `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;

/** Keeps the display on, as far as the browser lets us. */
export function useAwake(on: boolean) {
  useEffect(() => {
    if (!on || !('wakeLock' in navigator)) return;
    let lock: WakeLockSentinel | null = null;
    let stopped = false;
    const take = () => {
      if (document.hidden) return;
      navigator.wakeLock.request('screen').then(
        (l) => {
          if (stopped) void l.release();
          else lock = l;
        },
        () => {},
      );
    };
    take();
    document.addEventListener('visibilitychange', take);
    return () => {
      stopped = true;
      document.removeEventListener('visibilitychange', take);
      void lock?.release();
    };
  }, [on]);
}

/* ---------- the week after ---------- */

export type Week = { lessons: number; goal: number; until: string };
type Ticket = { ticket: string; until: number };

export const keepTicket = (ticket: string) => {
  if (load<Ticket>(WEEK_KEY)?.ticket !== ticket)
    keep(WEEK_KEY, { ticket, until: Date.now() + 8 * 86_400_000 });
};
function ticketNow(): string | null {
  const t = load<Ticket>(WEEK_KEY);
  if (!t) return null;
  if (t.until > Date.now()) return t.ticket;
  keep(WEEK_KEY, null);
  return null;
}
export async function getWeek(): Promise<Week | null> {
  const ticket = ticketNow();
  return ticket ? rpc<Week | null>('workshop_week', { ticket }) : null;
}
/** Adds a finished lesson to the team's week, if there is one. */
export function countForTeam() {
  const ticket = ACCOUNTS && ticketNow();
  if (ticket) void rpc('workshop_week', { ticket, finished: true }).catch(() => {});
}
