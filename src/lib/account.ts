'use client';

import type { SupabaseClient } from '@supabase/supabase-js';
import { useSyncExternalStore } from 'react';
import { dict, type Dict } from '@/i18n';
import { clean, FRESH, merge, type Progress } from './progress';
import { ACCOUNTS, EMAIL_SENDING, SUPABASE_KEY, SUPABASE_URL } from './site';
import { getProgress, onProgress, updateProgress } from './use-progress';

export type Account = {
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
};

export const PROVIDERS = { discord: 'Discord', github: 'GitHub' } as const;
export type Provider = keyof typeof PROVIDERS;

const STORAGE_KEY = 'nightcourse-auth';
const SAVE_AFTER_MS = 1500;
const LOADING: Account = {
  status: 'loading',
  name: null,
  xp: 0,
  unsaved: false,
  recovering: false,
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
  return data as { name: string | null; progress: unknown; xp: number };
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
    const { name, progress, xp } = await call(null);
    updateProgress((p) => merge(p, clean(progress)));
    set({ ...account, status: 'in', name, xp, unsaved: false });
    await save();
  } catch {
    set({ ...account, status: 'in', unsaved: true });
  }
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
export function returnToLanguage() {
  try {
    const back = sessionStorage.getItem(BACK_KEY);
    sessionStorage.removeItem(BACK_KEY);
    if (back && back !== location.pathname) location.replace(back);
  } catch {}
}

export async function signIn(provider: Provider) {
  try {
    sessionStorage.setItem(BACK_KEY, location.pathname);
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
  await (await client()).auth.signOut({ scope: 'local' });
  updateProgress(() => FRESH);
}

/** Removes the account from the database, then the copy in this browser. */
export async function deleteAccount() {
  const sb = await client();
  const { error } = await sb.rpc('delete_account');
  if (error) throw error;
  await sb.auth.signOut({ scope: 'local' });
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
