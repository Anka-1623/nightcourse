import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ExamPlayer } from '@/components/exam-player';
import { Header } from '@/components/header';
import { examPool } from '@/content';
import { EXAMS, examHref, PASS_MARK } from '@/content/course';
import { EXAM_IDS } from '@/content/types';

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => EXAM_IDS.map((id) => ({ id }));

const examOf = async (params: Props['params']) => {
  const { id } = await params;
  const known = EXAM_IDS.find((e) => e === id);
  return known && EXAMS[known];
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const exam = await examOf(params);
  if (!exam) return {};
  return {
    title: exam.title,
    description: `${exam.count} questions from lessons ${exam.from} to ${exam.to}. ${PASS_MARK}% to pass.`,
    alternates: { canonical: examHref(exam.id) },
  };
}

export default async function ExamPage({ params }: Props) {
  const exam = await examOf(params);
  if (!exam) notFound();
  return (
    <>
      <Header page="lesson" />
      <main>
        <ExamPlayer key={exam.id} exam={exam} pool={examPool(exam.id)} />
      </main>
    </>
  );
}
