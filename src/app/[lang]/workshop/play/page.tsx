import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Header } from '@/components/header';
import { WorkshopPlay } from '@/components/workshop/play';
import { readThemes } from '@/content/workshops';
import { asLang, dict } from '@/i18n';
import { ACCOUNTS } from '@/lib/site';

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { workshop } = dict(asLang((await params).lang));
  return { title: workshop.play.title, robots: { index: false } };
}

export default async function Page({ params }: Props) {
  if (!ACCOUNTS) notFound();
  const lang = asLang((await params).lang);
  return (
    <>
      <Header page="lesson" path="/workshop/play" lang={lang} />
      <main>
        <WorkshopPlay themes={readThemes(lang)} />
      </main>
    </>
  );
}
