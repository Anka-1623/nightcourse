import type { Metadata } from 'next';
import { Header } from '@/components/header';
import { QuestionPlayer } from '@/components/question-player';
import { dailyPool, lessonTitles } from '@/content';
import { DAY_QUESTIONS } from '@/content/question-of-the-day';
import { alternates, asLang, dict } from '@/i18n';

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = asLang((await params).lang);
  const { title, description } = dict(lang).question;
  return { title, description, alternates: alternates(lang, '/question') };
}

export default async function Page({ params }: Props) {
  const lang = asLang((await params).lang);
  const pool = dailyPool(lang).filter((q) => DAY_QUESTIONS.includes(q.key));
  return (
    <>
      <Header page="lesson" path="/question" lang={lang} />
      <main>
        <QuestionPlayer pool={pool} titles={lessonTitles(lang)} />
      </main>
    </>
  );
}
