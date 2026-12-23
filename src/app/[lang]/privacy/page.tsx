import type { Metadata } from 'next';
import { Footer } from '@/components/footer';
import { Header } from '@/components/header';
import { alternates, asLang, dict } from '@/i18n';
import { ACCOUNTS, EMAIL_SENDING, REPO_URL } from '@/lib/site';

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = asLang((await params).lang);
  const { title, description } = dict(lang).privacy;
  return { title, description, alternates: alternates(lang, '/privacy') };
}

export default async function PrivacyPage({ params }: Props) {
  const lang = asLang((await params).lang);
  const t = dict(lang).privacy;
  return (
    <>
      <Header page="course" path="/privacy" lang={lang} />
      <main>
        <section className="panel">
          <h1>{t.title}</h1>
          <h2>{t.without}</h2>
          <p>{t.withoutText}</p>
          {ACCOUNTS && (
            <>
              <h2>{t.with}</h2>
              <p>{t.providers}</p>
              <p>
                {t.password} {EMAIL_SENDING ? t.sends : t.neverSends}
              </p>
              <p>{t.progress}</p>
              <h2>{t.deleting}</h2>
              <p>{t.deletingText}</p>
            </>
          )}
          <h2>{t.questions}</h2>
          <p>
            {t.questionsText((text) => (
              <a href={`${REPO_URL}/issues`}>{text}</a>
            ))}
          </p>
        </section>
      </main>
      <Footer lang={lang} />
    </>
  );
}
