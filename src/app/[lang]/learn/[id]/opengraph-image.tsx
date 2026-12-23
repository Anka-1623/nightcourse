import { getLesson, LESSONS } from '@/content';
import { timeOf } from '@/content/course';
import { asLang, inEveryLang } from '@/i18n';
import { OG_SIZE, ogCard } from '@/lib/og';

type Props = { params: Promise<{ lang: string; id: string }> };

export const alt = 'Nightcourse';
export const size = OG_SIZE;
export const contentType = 'image/png';
export const generateStaticParams = () => inEveryLang(LESSONS.map((l) => ({ id: String(l.id) })));

export default async function Image({ params }: Props) {
  const { lang, id } = await params;
  const lesson = getLesson(asLang(lang), Number(id))!;
  return ogCard(asLang(lang), timeOf(lesson.id), lesson.title);
}
