import { CARDS, getCard } from '@/content/cards';
import { OG_SIZE, ogCard } from '@/lib/og';

export const alt = 'A milestone on Nightcourse';
export const size = OG_SIZE;
export const contentType = 'image/png';
export const generateStaticParams = () => CARDS.map(({ id }) => ({ id }));

export default async function Image({ params }: { params: Promise<{ id: string }> }) {
  const card = getCard((await params).id)!;
  return ogCard(card.time, card.title);
}
