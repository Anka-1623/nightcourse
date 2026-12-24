import type { Metadata } from 'next';
import { Footer } from '@/components/footer';
import { Header } from '@/components/header';
import { PillLink, Reveal } from '@/components/motion';
import { Story } from '@/components/story';
import { Ticker } from '@/components/ticker';
import { TryOne } from '@/components/try-one';
import { getLesson } from '@/content';
import { LESSON_COUNT } from '@/content/course';
import { alternates, asLang, dict, type Lang } from '@/i18n';

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { alternates: alternates(asLang((await params).lang), '/') };
}

const LOOKS = [
  { tone: 'white', lesson: 7 },
  { tone: '', lesson: 12 },
  { tone: 'blue', lesson: 22 },
] as const;
const artOf = (lang: Lang, id: number) => getLesson(lang, id)?.steps[0].art ?? '';

export default async function Home({ params }: Props) {
  const lang = asLang((await params).lang);
  const t = dict(lang);
  return (
    <>
      <Header page="home" path="/" lang={lang} />
      <main>
        <Story
          topics={LOOKS.map(({ tone, lesson }, i) => ({
            ...t.home.topics[i],
            tone,
            art: artOf(lang, lesson),
          }))}
        />
        <TryOne />
        <section className="close">
          <Ticker />
          <Reveal>
            <h2>{t.home.closeTitle(LESSON_COUNT)}</h2>
            <p>{t.home.closeText}</p>
            <div className="ctas">
              <PillLink href="/course">{t.nav.seeCourse}</PillLink>
              <PillLink ghost href="/question">
                {t.course.questionRow}
              </PillLink>
            </div>
          </Reveal>
        </section>
      </main>
      <Footer lang={lang} />
    </>
  );
}
