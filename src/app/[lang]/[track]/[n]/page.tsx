import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Header } from '@/components/header';
import { LessonPlayer } from '@/components/lesson-player';
import { getTrackLesson, trackParams } from '@/content';
import { lessonHref } from '@/content/course';
import { alternates, asLang } from '@/i18n';

type Props = { params: Promise<{ lang: string; track: string; n: string }> };

export const dynamicParams = false;
export const generateStaticParams = trackParams;

async function read(params: Props['params']) {
  const { lang, track, n } = await params;
  return { lang: asLang(lang), lesson: getTrackLesson(asLang(lang), track, n) };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, lesson } = await read(params);
  if (!lesson) return {};
  return {
    title: lesson.title,
    description: lesson.summary,
    alternates: alternates(lang, lessonHref(lesson.id)),
  };
}

export default async function LessonPage({ params }: Props) {
  const { lang, lesson } = await read(params);
  if (!lesson) notFound();
  return (
    <>
      <Header page="lesson" path={lessonHref(lesson.id)} lang={lang} />
      <main>
        <LessonPlayer key={lesson.id} lesson={lesson} />
      </main>
    </>
  );
}
