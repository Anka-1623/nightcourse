'use client';

import type { SupabaseClient } from '@supabase/supabase-js';
import { useSyncExternalStore } from 'react';
import { clean, FRESH, merge, type Progress } from './progress';
import { ACCOUNTS, SUPABASE_KEY, SUPABASE_URL } from './site';
import { getProgress, onProgress, updateProgress } from './use-progress';

export type Account = {
  status: 'loading' | 'out' | 'in';
  name: string | null;
  /** XP the server has credited. It decides the league. */
  xp: number;
  /** The last save failed. It is tried again with the next change. */
  unsaved: boolean;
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
const LOADING: Account = { status: 'loading', name: null, xp: 0, unsaved: false };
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
    if (account.status === 'in') set({ status: 'in', name, xp, unsaved: false });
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
    set({ status: 'in', name, xp, unsaved: false });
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

  onProgress(saveSoon);
  addEventListener('online', saveSoon);
  const sb = await client();
  sb.auth.onAuthStateChange((event, session) => {
    if (!session) {
      saved = '';
      return set(OUT);
    }
    /* the client is locked inside this callback, so the calls wait until it returns */
    if (account.status !== 'in' && (event === 'INITIAL_SESSION' || event === 'SIGNED_IN'))
      setTimeout(() => void enter(), 0);
  });
}

/** The sign-in buttons that are switched on in the Supabase dashboard. */
export async function getProviders(): Promise<Provider[]> {
  const res = await fetch(`${SUPABASE_URL}/auth/v1/settings`, {
    headers: { apikey: SUPABASE_KEY },
  });
  if (!res.ok) throw new Error('settings');
  const { external } = (await res.json()) as { external: Record<string, boolean> };
  return (Object.keys(PROVIDERS) as Provider[]).filter((id) => external[id]);
}

export async function signIn(provider: Provider) {
  const sb = await client();
  const redirectTo = `${location.origin}/account`;
  const { error } = await sb.auth.signInWithOAuth({ provider, options: { redirectTo } });
  if (error) throw error;
}

/** Progress is saved first and then cleared here, so the next person starts fresh. */
export async function signOut() {
  await save();
  await (await client()).auth.signOut({ scope: 'local' });
  updateProgress(() => FRESH);
}

export async function deleteAccount() {
  const sb = await client();
  const { error } = await sb.rpc('delete_account');
  if (error) throw error;
  await sb.auth.signOut({ scope: 'local' });
}

const NAME_ERRORS: Record<string, string> = {
  bad_name: 'Use 3 to 20 letters, numbers or underscores.',
  reserved_name: 'That name could be mistaken for an official account. Pick another.',
  name_taken: 'Someone already has that name.',
};
/** Returns what went wrong, or null. */
export async function setName(name: string): Promise<string | null> {
  const { error } = await (await client()).rpc('set_name', { new_name: name });
  if (error) return NAME_ERRORS[error.message] ?? 'That didn’t work. Try again.';
  set({ ...account, name });
  return null;
}

export async function getBoard(): Promise<BoardRow[]> {
  const { data, error } = await (await client()).rpc('leaderboard');
  if (error) throw error;
  return data as BoardRow[];
}
