import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Footer } from '@/components/footer';
import { Header } from '@/components/header';
import { PillLink } from '@/components/motion';
import { CodeDoor } from '@/components/workshop/door';
import { alternates, asLang, dict } from '@/i18n';
import { ACCOUNTS } from '@/lib/site';

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = asLang((await params).lang);
  const { title, description } = dict(lang).workshop;
  return { title, description, alternates: alternates(lang, '/workshop') };
}

export default async function Page({ params }: Props) {
  if (!ACCOUNTS) notFound();
  const lang = asLang((await params).lang);
  const t = dict(lang).workshop;
  return (
    <>
      <Header page="course" path="/workshop" lang={lang} />
      <main>
        <section className="course hosting">
          <div className="mod">
            <div>
              <h1>{t.title}</h1>
              <p>{t.intro}</p>
            </div>
            <div>
              <h2>{t.haveCode}</h2>
              <CodeDoor />
            </div>
          </div>
          <div className="mod">
            <h2>{t.how}</h2>
            <ol className="tasks steps">
              {t.howSteps.map(([name, text], i) => (
                <li key={name} className="at">
                  <span aria-hidden="true">{i + 1}</span>
                  <div>
                    {name}
                    <small>{text}</small>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="mod">
            <div>
              <h2>{t.hostTitle}</h2>
              <p>{t.hostText}</p>
            </div>
            <div>
              <h3>{t.need}</h3>
              <ul className="tips">
                {t.needs.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
              <p>{t.honest}</p>
              <div className="ctas">
                <PillLink href="/workshop/host">{t.hostButton}</PillLink>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer lang={lang} />
    </>
  );
}
