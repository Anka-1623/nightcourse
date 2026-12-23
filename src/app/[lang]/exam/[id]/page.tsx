import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ExamPlayer } from '@/components/exam-player';
import { Header } from '@/components/header';
import { examPool } from '@/content';
import { EXAMS, examHref, PASS_MARK } from '@/content/course';
import { EXAM_IDS } from '@/content/types';
import { alternates, asLang, dict } from '@/i18n';

type Props = { params: Promise<{ lang: string; id: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => EXAM_IDS.map((id) => ({ id }));

async function read(params: Props['params']) {
  const { lang, id } = await params;
  const known = EXAM_IDS.find((e) => e === id);
  return { lang: asLang(lang), exam: known && EXAMS[known] };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, exam } = await read(params);
  if (!exam) return {};
  const t = dict(lang);
  return {
    title: t.exams[exam.id],
    description: t.exam.description(exam.count, exam.from, exam.to, PASS_MARK),
    alternates: alternates(lang, examHref(exam.id)),
  };
}

export default async function ExamPage({ params }: Props) {
  const { lang, exam } = await read(params);
  if (!exam) notFound();
  return (
    <>
      <Header page="lesson" path={examHref(exam.id)} lang={lang} />
      <main>
        <ExamPlayer key={exam.id} exam={exam} pool={examPool(lang, exam.id)} />
      </main>
    </>
  );
}
