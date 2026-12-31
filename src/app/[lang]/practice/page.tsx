import type { Metadata } from 'next';
import { Header } from '@/components/header';
import { PracticeView } from '@/components/practice-view';
import { practicePool } from '@/content';
import { alternates, asLang, dict } from '@/i18n';

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = asLang((await params).lang);
  const { title, description } = dict(lang).practice;
  return { title, description, alternates: alternates(lang, '/practice') };
}

export default async function Page({ params }: Props) {
  const lang = asLang((await params).lang);

  return (
    <>
      <Header page="lesson" path="/practice" lang={lang} tabs />
      <main>
        <PracticeView pool={practicePool(lang)} />
      </main>
    </>
  );
}
