import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Footer } from '@/components/footer';
import { Header } from '@/components/header';
import { PillLink } from '@/components/motion';
import { CARD_IDS, getCard } from '@/content/cards';
import { asLang, dict } from '@/i18n';
import { bigTime } from '@/lib/ascii';

type Props = { params: Promise<{ lang: string; id: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => CARD_IDS.map((id) => ({ id }));

async function read(params: Props['params']) {
  const { lang, id } = await params;
  return { lang: asLang(lang), card: getCard(asLang(lang), id) };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { card } = await read(params);
  return card ? { title: card.title, robots: { index: false } } : {};
}

export default async function CardPage({ params }: Props) {
  const { lang, card } = await read(params);
  if (!card) notFound();
  const t = dict(lang).cards;
  return (
    <>
      <Header page="home" path={`/card/${card.id}`} lang={lang} />
      <main className="missing">
        <pre aria-hidden="true">{bigTime(card.time)}</pre>
        <h1>{card.title}</h1>
        <p>{t.text}</p>
        <div className="ctas">
          <PillLink href="/learn/1">{t.start}</PillLink>
          <PillLink ghost href={card.href}>
            {t.there}
          </PillLink>
        </div>
      </main>
      <Footer lang={lang} />
    </>
  );
}
