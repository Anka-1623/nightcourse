import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Header } from '@/components/header';
import { WorkshopHost } from '@/components/workshop/host';
import { readThemes } from '@/content/workshops';
import { asLang, dict } from '@/i18n';
import { ACCOUNTS } from '@/lib/site';

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { workshop } = dict(asLang((await params).lang));
  return { title: workshop.host.title, robots: { index: false } };
}

export default async function Page({ params }: Props) {
  if (!ACCOUNTS) notFound();
  const lang = asLang((await params).lang);
  return (
    <>
      <Header page="lesson" path="/workshop/host" lang={lang} />
      <main>
        <WorkshopHost themes={readThemes(lang)} />
      </main>
    </>
  );
}
