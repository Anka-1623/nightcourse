import type { Metadata } from 'next';
import { Header } from '@/components/header';
import { StartView } from '@/components/path-picker';
import { lessonTitles } from '@/content';
import { alternates, asLang, dict } from '@/i18n';

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = asLang((await params).lang);
  const { title, description } = dict(lang).start;
  return { title, description, alternates: alternates(lang, '/start') };
}

export default async function StartPage({ params }: Props) {
  const lang = asLang((await params).lang);
  return (
    <>
      <Header page="lesson" path="/start" lang={lang} />
      <main>
        <StartView titles={lessonTitles(lang)} />
      </main>
    </>
  );
}
