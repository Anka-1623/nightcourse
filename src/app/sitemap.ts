import type { MetadataRoute } from 'next';
import { LESSONS } from '@/content';
import { lessonHref } from '@/content/course';
import { SITE_URL } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return ['/', '/course', ...LESSONS.map((l) => lessonHref(l.id))].map((path) => ({
    url: SITE_URL + path,
  }));
}
