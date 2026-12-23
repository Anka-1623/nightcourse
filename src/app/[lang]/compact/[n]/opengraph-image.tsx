import { getLesson, COMPACT_LESSONS } from '@/content';
import { COMPACT_BASE, timeOf } from '@/content/course';
import { asLang, inEveryLang } from '@/i18n';
import { OG_SIZE, ogCard } from '@/lib/og';

type Props = { params: Promise<{ lang: string; n: string }> };

export const alt = 'Nightcourse';
export const size = OG_SIZE;
export const contentType = 'image/png';
export const generateStaticParams = () =>
  inEveryLang(COMPACT_LESSONS.map((l) => ({ n: String(l.id - COMPACT_BASE) })));

export default async function Image({ params }: Props) {
  const { lang, n } = await params;
  const lesson = getLesson(asLang(lang), COMPACT_BASE + Number(n))!;
  return ogCard(asLang(lang), timeOf(lesson.id), `Compact: ${lesson.title}`);
}
