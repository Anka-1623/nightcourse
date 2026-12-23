export const SITE_NAME = 'Nightcourse';
export const SITE_DESCRIPTION =
  'Learn how the Midnight blockchain works in 23 short interactive lessons. An unofficial Nightforce community project.';
export const REPO_URL = 'https://github.com/Anka-1623/nightcourse';

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const SITE_URL = host ? `https://${host}` : 'http://localhost:3000';
