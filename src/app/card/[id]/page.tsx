import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Footer } from '@/components/footer';
import { Header } from '@/components/header';
import { PillLink } from '@/components/motion';
import { CARDS, getCard } from '@/content/cards';
import { bigTime } from '@/lib/ascii';

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => CARDS.map(({ id }) => ({ id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const card = getCard((await params).id);
  return card ? { title: card.title, robots: { index: false } } : {};
}

export default async function CardPage({ params }: Props) {
  const card = getCard((await params).id);
  if (!card) notFound();
  return (
    <>
      <Header page="home" />
      <main className="missing">
        <pre aria-hidden="true">{bigTime(card.time)}</pre>
        <h1>{card.title}</h1>
        <p>Someone shared this from Nightcourse. The lessons are free and need no account.</p>
        <div className="ctas">
          <PillLink href="/learn/1">Start at 01:00</PillLink>
          <PillLink ghost href={card.href}>
            Go straight there
          </PillLink>
        </div>
      </main>
      <Footer />
    </>
  );
}
