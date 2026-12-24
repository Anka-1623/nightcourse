import type { Metadata } from 'next';
import { Footer } from '@/components/footer';
import { Header } from '@/components/header';
import { NumbersView } from '@/components/numbers-view';
import { lessonTitles } from '@/content';
import { alternates, asLang, dict } from '@/i18n';

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = asLang((await params).lang);
  const { title, description } = dict(lang).numbers;
  return { title, description, alternates: alternates(lang, '/numbers') };
}

export default async function Page({ params }: Props) {
  const lang = asLang((await params).lang);

  return (
    <>
      <Header page="course" path="/numbers" lang={lang} />
      <main>
        <section className="course">
          <NumbersView titles={lessonTitles(lang)} />
        </section>
      </main>
      <Footer lang={lang} />
    </>
  );
}
