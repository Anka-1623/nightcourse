'use client';

import { useSyncExternalStore } from 'react';
import { FRESH, MAX_DUST, parse, refill, type Progress } from './progress';

const KEY = 'nlc-progress-v1';
const TICK_MS = 5000;

let state: Progress | null = null;
let timer: ReturnType<typeof setInterval> | undefined;
const listeners = new Set<() => void>();

function read(): Progress {
  try {
    return parse(localStorage.getItem(KEY));
  } catch {
    return FRESH; // storage blocked: progress lasts until the tab closes
  }
}

const snapshot = () => (state ??= refill(read(), Date.now()));

function emit(next: Progress) {
  if (next === state) return;
  state = next;
  listeners.forEach((l) => l());
}

export function updateProgress(change: (p: Progress) => Progress) {
  emit(change(snapshot()));
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {}
}

function onStorage(e: StorageEvent) {
  if (e.key === KEY || e.key === null) emit(refill(read(), Date.now()));
}

export const getProgress = () => snapshot();
export const onProgress = (listener: () => void) => subscribe(listener);

function subscribe(listener: () => void) {
  if (!listeners.size) {
    addEventListener('storage', onStorage);
    timer = setInterval(() => {
      if (snapshot().dust < MAX_DUST) updateProgress((p) => refill(p, Date.now()));
    }, TICK_MS);
  }
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size) return;
    removeEventListener('storage', onStorage);
    clearInterval(timer);
  };
}

/** The server and the first client render see fresh progress, then the saved one takes over. */
export const useProgress = () => useSyncExternalStore(subscribe, snapshot, () => FRESH);

const never = () => () => {};
/** False on the server and during hydration, true afterwards. */
export const useMounted = () =>
  useSyncExternalStore(
    never,
    () => true,
    () => false,
  );
