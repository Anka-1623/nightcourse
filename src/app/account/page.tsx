import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { AccountView } from '@/components/account-view';
import { Footer } from '@/components/footer';
import { Header } from '@/components/header';
import { ACCOUNTS } from '@/lib/site';

export const metadata: Metadata = { title: 'Your account', robots: { index: false } };

export default function AccountPage() {
  if (!ACCOUNTS) notFound();
  return (
    <>
      <Header page="course" />
      <main>
        <AccountView />
      </main>
      <Footer />
    </>
  );
}
