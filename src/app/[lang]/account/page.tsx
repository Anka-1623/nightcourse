import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { AccountView } from '@/components/account-view';
import { Footer } from '@/components/footer';
import { Header } from '@/components/header';
import { lessonTitles } from '@/content';
import { asLang, dict } from '@/i18n';
import { ACCOUNTS } from '@/lib/site';

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: dict(asLang((await params).lang)).account.title, robots: { index: false } };
}

export default async function AccountPage({ params }: Props) {
  if (!ACCOUNTS) notFound();
  const lang = asLang((await params).lang);
  return (
    <>
      <Header page="course" path="/account" lang={lang} />
      <main>
        <AccountView titles={lessonTitles(lang)} />
      </main>
      <Footer lang={lang} />
    </>
  );
}
