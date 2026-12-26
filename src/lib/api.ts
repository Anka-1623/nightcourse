import { ACCOUNTS, SUPABASE_KEY, SUPABASE_URL } from './site';

/**
 * Calls a public database function without loading the account library. If the function refuses, the
 * message is its word for it, such as `too_late`. If nothing came back, it's the function's name.
 */
export async function rpc<T>(name: string, args: Record<string, unknown> = {}): Promise<T> {
  if (!ACCOUNTS) throw new Error('offline');
  const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/${name}`, {
    method: 'POST',
    headers: { apikey: SUPABASE_KEY, 'content-type': 'application/json' },
    body: JSON.stringify(args),
    keepalive: true,
  });
  if (!res.ok) {
    const said = (await res.json().catch(() => null)) as { message?: string } | null;
    throw new Error(said?.message ?? name);
  }
  const text = await res.text();
  return (text ? JSON.parse(text) : null) as T;
}

/* ---------- counting ---------- */

const OFF_KEY = 'nightcourse-uncounted';
const SEEN_KEY = 'nightcourse-seen';
/** Links in posts can say where they were shared: `?from=discord`. */
const PLACES = ['discord', 'telegram', 'x', 'github', 'zealy'];

type Signals = Navigator & { globalPrivacyControl?: boolean };

/** Off if they said so here, or if their browser says so for them. */
export function isCounted(): boolean {
  const nav = navigator as Signals;
  if (nav.globalPrivacyControl || nav.doNotTrack === '1') return false;
  try {
    return localStorage.getItem(OFF_KEY) === null;
  } catch {
    return false; // without storage every page would count as a new visit
  }
}
export function setCounted(on: boolean) {
  try {
    if (on) localStorage.removeItem(OFF_KEY);
    else localStorage.setItem(OFF_KEY, '1');
  } catch {}
}

/** Adds one to a number on the server. Nothing about the visitor goes with it. */
export function count(what: string) {
  if (ACCOUNTS && isCounted()) void rpc('count_event', { what }).catch(() => {});
}

/** Once a day per browser. */
export function countVisit() {
  if (!ACCOUNTS || !isCounted()) return;
  const today = new Date().toISOString().slice(0, 10);
  try {
    if (localStorage.getItem(SEEN_KEY) === today) return;
    localStorage.setItem(SEEN_KEY, today);
  } catch {
    return;
  }
  count('visit');
  const from = new URLSearchParams(location.search).get('from');
  if (from && PLACES.includes(from)) count(`from:${from}`);
}

/* ---------- reports ---------- */

export const REASONS = ['wrong', 'unclear', 'typo'] as const;
export type Reason = (typeof REASONS)[number];
export const report = (question: string, lang: string, reason: Reason) =>
  rpc('report_question', { question, lang, reason });

/* ---------- numbers ---------- */

export type Numbers = {
  learners: number;
  visits: number;
  answers: number;
  workshops: number;
  /** At workshops. */
  people: number;
  days: { day: string; n: number }[];
  from: Record<string, number>;
  lessons: { id: number; started: number; done: number }[];
  reports: { question: string; lang: string; reason: Reason; n: number }[];
};
