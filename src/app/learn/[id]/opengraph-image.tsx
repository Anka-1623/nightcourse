import { getLesson, LESSONS } from '@/content';
import { hourOf } from '@/content/course';
import { OG_SIZE, ogCard } from '@/lib/og';

export const alt = 'Lesson card with its hour on the clock';
export const size = OG_SIZE;
export const contentType = 'image/png';
export const generateStaticParams = () => LESSONS.map((l) => ({ id: String(l.id) }));

export default async function Image({ params }: { params: Promise<{ id: string }> }) {
  const lesson = getLesson((await params).id)!;
  return ogCard(hourOf(lesson.id), lesson.title);
}
