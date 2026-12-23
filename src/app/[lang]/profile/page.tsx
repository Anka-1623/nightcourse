import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { Footer } from '@/components/footer';
import { Header } from '@/components/header';
import { PublicProfileView } from '@/components/public-profile';
import { asLang, dict } from '@/i18n';
import { ACCOUNTS } from '@/lib/site';

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: dict(asLang((await params).lang)).profile.title, robots: { index: false } };
}

/** One static page for everybody: `/profile?name=...` is looked up in the browser. */
export default async function ProfilePage({ params }: Props) {
  if (!ACCOUNTS) notFound();
  const lang = asLang((await params).lang);
  return (
    <>
      <Header page="course" path="/profile" lang={lang} />
      <main>
        <Suspense fallback={<section className="panel" />}>
          <PublicProfileView />
        </Suspense>
      </main>
      <Footer lang={lang} />
    </>
  );
}
