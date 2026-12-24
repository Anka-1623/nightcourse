import { getTrackLesson, trackParams } from '@/content';
import { timeOf } from '@/content/course';
import { asLang, inEveryLang } from '@/i18n';
import { OG_SIZE, ogCard } from '@/lib/og';

type Props = { params: Promise<{ lang: string; track: string; n: string }> };

export const alt = 'Nightcourse';
export const size = OG_SIZE;
export const contentType = 'image/png';
export const generateStaticParams = () => inEveryLang(trackParams());

export default async function Image({ params }: Props) {
  const { lang, track, n } = await params;
  const lesson = getTrackLesson(asLang(lang), track, n)!;
  const title = track === 'compact' ? `Compact: ${lesson.title}` : lesson.title;
  return ogCard(asLang(lang), timeOf(lesson.id), title);
}
