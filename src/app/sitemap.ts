import type { MetadataRoute } from 'next';
import { COMPACT_LESSONS, LESSONS } from '@/content';
import { lessonHref } from '@/content/course';
import { LANGS, localize } from '@/i18n';
import { SITE_URL } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    '/',
    '/course',
    '/daily',
    ...[...LESSONS, ...COMPACT_LESSONS].map((l) => lessonHref(l.id)),
  ];
  return paths.flatMap((path) => {
    const languages = Object.fromEntries(LANGS.map((l) => [l, SITE_URL + localize(l, path)]));
    return LANGS.map((l) => ({ url: languages[l], alternates: { languages } }));
  });
}
