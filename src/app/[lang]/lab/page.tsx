import type { Metadata } from 'next';
import { Header } from '@/components/header';
import { LabRows } from '@/components/lab-rows';
import { labTitles } from '@/content/lab-text';
import { alternates, asLang, dict } from '@/i18n';

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = asLang((await params).lang);
  const { title, description } = dict(lang).lab;
  return { title, description, alternates: alternates(lang, '/lab') };
}

export default async function Page({ params }: Props) {
  const lang = asLang((await params).lang);
  const t = dict(lang);
  return (
    <>
      <Header page="lesson" path="/lab" lang={lang} tabs />
      <main>
        <section className="course">
          <div className="mod">
            <div>
              <h1>{t.lab.title}</h1>
              <p>{t.course.labsText}</p>
              <p>{t.lab.note}</p>
            </div>
            <LabRows titles={labTitles(lang)} />
          </div>
        </section>
      </main>
    </>
  );
}
