import type { Metadata } from 'next';
import { DailyPlayer } from '@/components/daily-player';
import { Header } from '@/components/header';
import { dailyPool } from '@/content';

export const metadata: Metadata = {
  title: 'Daily Five',
  description: 'Five questions about Midnight, new every day. The ones you miss come back.',
  alternates: { canonical: '/daily' },
};

export default function DailyPage() {
  return (
    <>
      <Header page="lesson" />
      <main>
        <DailyPlayer pool={dailyPool()} />
      </main>
    </>
  );
}
