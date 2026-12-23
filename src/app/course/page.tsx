import type { Metadata } from 'next';
import { CourseView } from '@/components/course-view';
import { Footer } from '@/components/footer';
import { Header } from '@/components/header';
import { COMPACT_LINKS, LESSON_LINKS } from '@/content';

export const metadata: Metadata = {
  title: 'The course',
  description:
    '23 short lessons on blockchains, zero-knowledge proofs, NIGHT and DUST, with two practice exams and a final, plus 6 on Compact.',
  alternates: { canonical: '/course' },
};

export default function CoursePage() {
  return (
    <>
      <Header page="course" />
      <main>
        <CourseView lessons={LESSON_LINKS} compact={COMPACT_LINKS} />
      </main>
      <Footer reset />
    </>
  );
}
