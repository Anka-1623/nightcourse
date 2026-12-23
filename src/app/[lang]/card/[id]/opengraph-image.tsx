import { CARD_IDS, getCard } from '@/content/cards';
import { asLang, inEveryLang } from '@/i18n';
import { OG_SIZE, ogCard } from '@/lib/og';

type Props = { params: Promise<{ lang: string; id: string }> };

export const alt = 'Nightcourse';
export const size = OG_SIZE;
export const contentType = 'image/png';
export const generateStaticParams = () => inEveryLang(CARD_IDS.map((id) => ({ id })));

export default async function Image({ params }: Props) {
  const { lang, id } = await params;
  const card = getCard(asLang(lang), id)!;
  return ogCard(asLang(lang), card.time, card.title);
}
