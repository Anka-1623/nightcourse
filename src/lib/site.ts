export const SITE_NAME = 'Nightforce Learning Center';
export const SITE_DESCRIPTION =
  'Learn how the Midnight blockchain works in 23 short interactive lessons. An unofficial community concept.';
export const REPO_URL = 'https://github.com/Anka-1623/nightforce-learning-center';

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const SITE_URL = host ? `https://${host}` : 'http://localhost:3000';
