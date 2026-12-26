'use client';

import type { SupabaseClient } from '@supabase/supabase-js';
import { useSyncExternalStore } from 'react';
import { dict, type Dict } from '@/i18n';
import type { BadgeId, Feats } from './badges';
import { clean, FRESH, merge, type Progress } from './progress';
import { stopReminder } from './remind';
import { ACCOUNTS, EMAIL_SENDING, SUPABASE_KEY, SUPABASE_URL } from './site';
import { getProgress, onProgress, updateProgress } from './use-progress';

/** What people choose about their profile. */
export type Profile = {
  /** Three digits, see `avatar.ts`. Null until somebody draws their own moon. */
  look: string | null;
  pins: BadgeId[];
  /** Others can open the profile page. */
  open: boolean;
};
/** Somebody's open profile. */
export type PublicProfile = Feats & {
  name: string;
  look: string | null;
  pins: BadgeId[];
  since: string;
  xp: number;
};

export type Account = Profile & {
  /** How saving the profile is going. */
  note: 'saving' | 'saved' | 'failed' | null;
  status: 'loading' | 'out' | 'in';
  name: string | null;
  /** XP the server has credited. It decides the league. */
  xp: number;
  /** The last save failed. It is tried again with the next change. */
  unsaved: boolean;
  /** Came back from a password reset email and has to choose a new password. */
  recovering: boolean;
};
export type BoardRow = {
  place: number;
  name: string;
  week_xp: number;
  total_xp: number;
  me: boolean;
  look: string | null;
  open: boolean;
};

export const PROVIDERS = { google: 'Google', discord: 'Discord', github: 'GitHub' } as const;
export type Provider = keyof typeof PROVIDERS;

const STORAGE_KEY = 'nightcourse-auth';
const SAVE_AFTER_MS = 1500;
const LOADING: Account = {
  status: 'loading',
  name: null,
  xp: 0,
  unsaved: false,
  recovering: false,
  look: null,
  pins: [],
  open: false,
  note: null,
};
const OUT: Account = { ...LOADING, status: 'out' };

let account = LOADING;
const listeners = new Set<() => void>();
function set(next: Account) {
  account = next;
  listeners.forEach((l) => l());
}
const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => void listeners.delete(l);
};
export const getAccount = () => account;
export const useAccount = () =>
  useSyncExternalStore(
    subscribe,
    () => account,
    () => LOADING,
  );

/* ---------- client: downloaded only when somebody needs it ---------- */

let loading: Promise<SupabaseClient> | undefined;
const client = () =>
  (loading ??= import('@supabase/supabase-js').then(({ createClient }) =>
    createClient(SUPABASE_URL, SUPABASE_KEY, {
      auth: { flowType: 'pkce', storageKey: STORAGE_KEY },
    }),
  ));

/* ---------- saving ---------- */

/** What is worth saving. DUST and the slider belong to the device. */
const essence = (p: Progress) => JSON.stringify({ ...p, dust: 0, dustAt: 0, night: 0 });
let saved = '';
let timer: ReturnType<typeof setTimeout> | undefined;

async function call(p: Progress | null) {
  const { data, error } = await (await client()).rpc('sync_progress', { p });
  if (error) throw error;
  return data as { name: string | null; progress: unknown; xp: number } & Profile;
}

async function save() {
  clearTimeout(timer);
  const p = getProgress();
  const now = essence(p);
  if (now === saved) return;
  try {
    const { name, xp } = await call(p);
    saved = now;
    if (account.status === 'in') set({ ...account, name, xp, unsaved: false });
  } catch (e) {
    if (account.status === 'in') set({ ...account, unsaved: true });
    throw e;
  }
}

function saveSoon() {
  if (account.status !== 'in' || essence(getProgress()) === saved) return;
  clearTimeout(timer);
  timer = setTimeout(() => {
    if (account.status === 'in') void save().catch(() => {});
  }, SAVE_AFTER_MS);
}

/** Joins what the account knows with what this browser knows, then saves the result. */
async function enter() {
  try {
    const { name, progress, xp, look, pins, open } = await call(null);
    updateProgress((p) => merge(p, clean(progress)));
    set({ ...account, status: 'in', name, xp, look, pins, open, unsaved: false });
    await save();
  } catch {
    set({ ...account, status: 'in', unsaved: true });
  }
}

/* ---------- profile ---------- */

let profileTimer: ReturnType<typeof setTimeout> | undefined;
let pending = false;

async function saveProfile() {
  clearTimeout(profileTimer);
  if (!pending) return;
  pending = false;
  const { look, pins, open } = account;
  const { error } = await (
    await client()
  ).rpc('set_profile', { new_look: look, new_pins: pins, new_open: open });
  if (error) pending = true;
  /* a newer change is already on its way */
  if (account.look !== look || account.pins !== pins || account.open !== open) return;
  set({ ...account, note: error ? 'failed' : 'saved' });
}

/** Shows the change at once and saves it shortly after. */
export function changeProfile(change: Partial<Profile>) {
  set({ ...account, ...change, note: 'saving' });
  pending = true;
  clearTimeout(profileTimer);
  profileTimer = setTimeout(() => void saveProfile(), 700);
}

export async function getProfile(name: string): Promise<PublicProfile | null> {
  const { data, error } = await (await client()).rpc('get_profile', { who: name });
  if (error) throw error;
  return data as PublicProfile | null;
}

/* ---------- signing in and out ---------- */

let started = false;
export async function startAccount() {
  if (!ACCOUNTS || started) return;
  started = true;
  let known = false;
  try {
    known = localStorage.getItem(STORAGE_KEY) !== null;
  } catch {}
  if (!known && !new URLSearchParams(location.search).has('code')) return set(OUT);
  await connect();
}

/** Starts listening for sign-ins. Runs once, on the first page that needs it. */
let connected = false;
async function connect() {
  if (connected) return;
  connected = true;
  onProgress(saveSoon);
  addEventListener('online', saveSoon);
  const sb = await client();
  sb.auth.onAuthStateChange((event, session) => {
    if (!session) {
      saved = '';
      return set(OUT);
    }
    if (event === 'PASSWORD_RECOVERY') set({ ...account, recovering: true });
    /* the client is locked inside this callback, so the calls wait until it returns */
    if (account.status !== 'in' && event !== 'TOKEN_REFRESHED') setTimeout(() => void enter(), 0);
  });
}

/** The sign-in buttons that are switched on in the Supabase dashboard. */
export async function getSignIn(): Promise<{ providers: Provider[]; email: boolean }> {
  const res = await fetch(`${SUPABASE_URL}/auth/v1/settings`, {
    headers: { apikey: SUPABASE_KEY },
  });
  if (!res.ok) throw new Error('settings');
  const { external, mailer_autoconfirm } = (await res.json()) as {
    external: Record<string, boolean>;
    mailer_autoconfirm: boolean;
  };
  return {
    providers: (Object.keys(PROVIDERS) as Provider[]).filter((id) => external[id]),
    /* without a mail server, email only works if Supabase doesn't ask to confirm the address */
    email: external.email && (EMAIL_SENDING || mailer_autoconfirm),
  };
}

/* Supabase only sends people back to /account, so other languages remember where they came from */
const BACK_KEY = 'nightcourse-back';
const BACK_FOR_MS = 60 * 60_000;
/* on the account page itself, the address can hold an old error */
const here = () =>
  location.pathname.endsWith('/account') ? location.pathname : location.pathname + location.search;
export function returnToLanguage() {
  try {
    /* the link in an email opens a new tab, which only shares `localStorage` */
    const [path, at] = (localStorage.getItem(BACK_KEY) ?? '').split(' ');
    const mailed = Date.now() - Number(at) < BACK_FOR_MS ? path : null;
    const back = sessionStorage.getItem(BACK_KEY) ?? mailed;
    sessionStorage.removeItem(BACK_KEY);
    localStorage.removeItem(BACK_KEY);
    if (back && back !== location.pathname) location.replace(back);
  } catch {}
}

export async function signIn(provider: Provider) {
  try {
    sessionStorage.setItem(BACK_KEY, here());
  } catch {}
  const sb = await client();
  const { error } = await sb.auth.signInWithOAuth({
    provider,
    options: { redirectTo: accountPage() },
  });
  if (error) throw error;
}

/** Which entry of `errors` in `src/i18n` says what went wrong, or null. */
export type ErrorKey = keyof Dict['errors'];
const explain = (code: string | undefined): ErrorKey =>
  code && code in dict('en').errors ? (code as ErrorKey) : 'failed';
const problem = (error: { code?: string } | null) => error && explain(error.code);
const accountPage = () => `${location.origin}/account`;

export async function signInWithEmail(email: string, password: string) {
  await connect();
  const { error } = await (await client()).auth.signInWithPassword({ email, password });
  return problem(error);
}

export async function signUpWithEmail(email: string, password: string) {
  try {
    if (EMAIL_SENDING) localStorage.setItem(BACK_KEY, `${here()} ${Date.now()}`);
  } catch {}
  await connect();
  const { error } = await (
    await client()
  ).auth.signUp({ email, password, options: { emailRedirectTo: accountPage() } });
  return problem(error);
}

export async function sendReset(email: string) {
  const { error } = await (
    await client()
  ).auth.resetPasswordForEmail(email, { redirectTo: accountPage() });
  return problem(error);
}

export async function setPassword(password: string) {
  const { error } = await (await client()).auth.updateUser({ password });
  if (!error) set({ ...account, recovering: false });
  return problem(error);
}

/** Progress is saved first and then cleared here, so the next person starts fresh. */
export async function signOut() {
  await save();
  await saveProfile();
  await (await client()).auth.signOut({ scope: 'local' });
  updateProgress(() => FRESH);
}

/** Removes the account from the database, then the copy in this browser. */
export async function deleteAccount() {
  const sb = await client();
  const { error } = await sb.rpc('delete_account');
  if (error) throw error;
  await sb.auth.signOut({ scope: 'local' });
  void stopReminder().catch(() => {});
  updateProgress(() => FRESH);
}

export async function setName(name: string): Promise<ErrorKey | null> {
  const { error } = await (await client()).rpc('set_name', { new_name: name });
  if (error) return explain(error.message);
  set({ ...account, name });
  return null;
}

export async function getBoard(): Promise<BoardRow[]> {
  const { data, error } = await (await client()).rpc('leaderboard');
  if (error) throw error;
  return data as BoardRow[];
}

/** Calls a database function as the person who is signed in. */
export async function ownRpc<T>(name: string, args: Record<string, unknown> = {}): Promise<T> {
  const { data, error } = await (await client()).rpc(name, args);
  if (error) throw new Error(error.message);
  return data as T;
}
