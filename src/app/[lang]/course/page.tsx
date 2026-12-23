import type { Metadata } from 'next';
import { CourseView } from '@/components/course-view';
import { Footer } from '@/components/footer';
import { Header } from '@/components/header';
import { compactLinks, lessonLinks } from '@/content';
import { alternates, asLang, dict } from '@/i18n';

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = asLang((await params).lang);
  const { title, description } = dict(lang).course;
  return { title, description, alternates: alternates(lang, '/course') };
}

export default async function CoursePage({ params }: Props) {
  const lang = asLang((await params).lang);
  return (
    <>
      <Header page="course" path="/course" lang={lang} />
      <main>
        <CourseView lessons={lessonLinks(lang)} compact={compactLinks(lang)} />
      </main>
      <Footer reset lang={lang} />
    </>
  );
}
