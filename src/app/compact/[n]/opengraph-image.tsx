import { getCompactLesson, COMPACT_LESSONS } from '@/content';
import { COMPACT_BASE, timeOf } from '@/content/course';
import { OG_SIZE, ogCard } from '@/lib/og';

export const alt = 'Lesson card with its hour on the clock';
export const size = OG_SIZE;
export const contentType = 'image/png';
export const generateStaticParams = () =>
  COMPACT_LESSONS.map((l) => ({ n: String(l.id - COMPACT_BASE) }));

export default async function Image({ params }: { params: Promise<{ n: string }> }) {
  const lesson = getCompactLesson((await params).n)!;
  return ogCard(timeOf(lesson.id), `Compact: ${lesson.title}`);
}
