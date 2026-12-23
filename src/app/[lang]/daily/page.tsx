import type { Metadata } from 'next';
import { DailyPlayer } from '@/components/daily-player';
import { Header } from '@/components/header';
import { dailyPool } from '@/content';
import { alternates, asLang, dict } from '@/i18n';

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = asLang((await params).lang);
  const { title, description } = dict(lang).daily;
  return { title, description, alternates: alternates(lang, '/daily') };
}

export default async function DailyPage({ params }: Props) {
  const lang = asLang((await params).lang);
  return (
    <>
      <Header page="lesson" path="/daily" lang={lang} />
      <main>
        <DailyPlayer pool={dailyPool(lang)} />
      </main>
    </>
  );
}
