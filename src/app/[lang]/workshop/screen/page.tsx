import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { WorkshopScreen } from '@/components/workshop/screen';
import { readThemes } from '@/content/workshops';
import { asLang, dict } from '@/i18n';
import { ACCOUNTS } from '@/lib/site';

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { workshop } = dict(asLang((await params).lang));
  return { title: workshop.screen.title, robots: { index: false } };
}

export default async function Page({ params }: Props) {
  if (!ACCOUNTS) notFound();
  const lang = asLang((await params).lang);
  return <WorkshopScreen themes={readThemes(lang)} />;
}
