import { asLang, dict, inEveryLang } from '@/i18n';
import { OG_SIZE, ogCard } from '@/lib/og';

export const alt = 'Nightcourse';
export const size = OG_SIZE;
export const contentType = 'image/png';
export const generateStaticParams = () => inEveryLang([{}]);

export default async function Image({ params }: { params: Promise<{ lang: string }> }) {
  const lang = asLang((await params).lang);
  return ogCard(lang, '24:00', dict(lang).question.card);
}
