import type { MetadataRoute } from 'next';
import { ALL_LESSONS } from '@/content';
import { lessonHref } from '@/content/course';
import { LAB_IDS, labHref } from '@/content/labs';
import { LANGS, localize } from '@/i18n';
import { ACCOUNTS, SITE_URL } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    '/',
    '/start',
    '/course',
    '/daily',
    '/question',
    '/practice',
    '/lab',
    ...(ACCOUNTS ? ['/workshop'] : []),
    ...LAB_IDS.map(labHref),
    ...ALL_LESSONS.map((l) => lessonHref(l.id)),
  ];
  return paths.flatMap((path) => {
    const languages = Object.fromEntries(LANGS.map((l) => [l, SITE_URL + localize(l, path)]));
    return LANGS.map((l) => ({ url: languages[l], alternates: { languages } }));
  });
}
