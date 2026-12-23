import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Footer } from '@/components/footer';
import { Header } from '@/components/header';
import { LeagueView } from '@/components/league-view';
import { alternates, asLang, dict } from '@/i18n';
import { ACCOUNTS } from '@/lib/site';

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = asLang((await params).lang);
  const { title, description } = dict(lang).league;
  return { title, description, alternates: alternates(lang, '/league') };
}

export default async function LeaguePage({ params }: Props) {
  if (!ACCOUNTS) notFound();
  const lang = asLang((await params).lang);
  return (
    <>
      <Header page="course" path="/league" lang={lang} />
      <main>
        <LeagueView />
      </main>
      <Footer lang={lang} />
    </>
  );
}
