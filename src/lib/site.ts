export const SITE_NAME = 'Nightcourse';
export const SITE_DESCRIPTION =
  'Learn how the Midnight blockchain works in 23 short interactive lessons. An unofficial Nightforce community project.';
export const REPO_URL = 'https://github.com/Anka-1623/nightcourse';

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const SITE_URL = host ? `https://${host}` : 'http://localhost:3000';

/** Accounts and the league are hidden until both are set. The key is meant to be public. */
export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? '';
export const SUPABASE_KEY = process.env.NEXT_PUBLIC_SUPABASE_KEY ?? '';
export const ACCOUNTS = Boolean(SUPABASE_URL && SUPABASE_KEY);
/** Set once Supabase has a mail server: turns on address checks and password resets. */
export const EMAIL_SENDING = ACCOUNTS && process.env.NEXT_PUBLIC_EMAIL_SENDING === '1';
