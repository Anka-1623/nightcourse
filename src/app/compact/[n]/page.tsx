import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Header } from '@/components/header';
import { LessonPlayer } from '@/components/lesson-player';
import { getCompactLesson, COMPACT_LESSONS } from '@/content';
import { COMPACT_BASE, lessonHref } from '@/content/course';

type Props = { params: Promise<{ n: string }> };

export const dynamicParams = false;
export const generateStaticParams = () =>
  COMPACT_LESSONS.map((l) => ({ n: String(l.id - COMPACT_BASE) }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lesson = getCompactLesson((await params).n);
  if (!lesson) return {};
  return {
    title: lesson.title,
    description: lesson.summary,
    alternates: { canonical: lessonHref(lesson.id) },
  };
}

export default async function LessonPage({ params }: Props) {
  const lesson = getCompactLesson((await params).n);
  if (!lesson) notFound();
  return (
    <>
      <Header page="lesson" />
      <main>
        <LessonPlayer key={lesson.id} lesson={lesson} />
      </main>
    </>
  );
}
