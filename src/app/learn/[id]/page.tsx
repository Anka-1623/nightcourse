import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Header } from '@/components/header';
import { LessonPlayer } from '@/components/lesson-player';
import { getLesson, LESSONS } from '@/content';
import { lessonHref } from '@/content/course';

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => LESSONS.map((l) => ({ id: String(l.id) }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lesson = getLesson((await params).id);
  if (!lesson) return {};
  return {
    title: lesson.title,
    description: lesson.summary,
    alternates: { canonical: lessonHref(lesson.id) },
  };
}

export default async function LessonPage({ params }: Props) {
  const lesson = getLesson((await params).id);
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
