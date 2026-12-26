import type { Lang } from '@/i18n';
import { rpc } from './api';
import { ACCOUNTS } from './site';

/* The evening reminder. The server learns where this browser can be reached, its time zone and the
   last day of practice. That's kept apart from the account. */

/** What the server was last told, as `lang:day`. Only there while reminders are on. */
const KEY = 'nightcourse-reminder';

export const canRemind = () =>
  ACCOUNTS && 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;

function told(): string | null {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
}
export const isReminded = () =>
  canRemind() && Notification.permission === 'granted' && told() !== null;

const setReminder = (endpoint: string, lastDay: string) =>
  rpc('set_reminder', {
    endpoint,
    utc_offset: -new Date().getTimezoneOffset(),
    last_day: lastDay || '2000-01-01', // the server makes that yesterday
  });

/** The language is part of the address, because the text has to be there before any page is open. */
async function register(lang: Lang) {
  await navigator.serviceWorker.register(`/sw.js?lang=${lang}`);
  return navigator.serviceWorker.ready;
}

export type Outcome = 'on' | 'denied' | 'failed';

/** Has to be called from a click, or the browser won't ask. */
export async function startReminder(lang: Lang, lastDay: string): Promise<Outcome> {
  try {
    if ((await Notification.requestPermission()) !== 'granted') return 'denied';
    const { pushManager } = await register(lang);
    const subscription =
      (await pushManager.getSubscription()) ??
      (await pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: await rpc<string>('reminder_key'),
      }));
    await setReminder(subscription.endpoint, lastDay);
    localStorage.setItem(KEY, `${lang}:${lastDay}`);
    return 'on';
  } catch {
    return 'failed';
  }
}

/** Works offline too: the server drops an address as soon as nobody answers there. */
export async function stopReminder() {
  if (told() === null) return;
  localStorage.removeItem(KEY);
  const registration = await navigator.serviceWorker.getRegistration();
  const subscription = await registration?.pushManager.getSubscription();
  if (!subscription) return;
  await subscription.unsubscribe();
  await rpc('stop_reminder', { endpoint: subscription.endpoint }).catch(() => {});
}

/** Tells the server that they studied, so today's reminder isn't sent. */
export async function updateReminder(lang: Lang, lastDay: string) {
  const now = `${lang}:${lastDay}`;
  if (!isReminded() || told() === now) return;
  try {
    const { pushManager } = await register(lang);
    const subscription = await pushManager.getSubscription();
    if (!subscription) return localStorage.removeItem(KEY); // the browser has dropped it
    await setReminder(subscription.endpoint, lastDay);
    localStorage.setItem(KEY, now);
  } catch {} // it's tried again on the next page
}
