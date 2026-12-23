import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Footer } from '@/components/footer';
import { Header } from '@/components/header';
import { LeagueView } from '@/components/league-view';
import { ACCOUNTS } from '@/lib/site';

export const metadata: Metadata = {
  title: 'The league',
  description: 'This week’s table and the five moons.',
  alternates: { canonical: '/league' },
};

export default function LeaguePage() {
  if (!ACCOUNTS) notFound();
  return (
    <>
      <Header page="course" />
      <main>
        <LeagueView />
      </main>
      <Footer />
    </>
  );
}
