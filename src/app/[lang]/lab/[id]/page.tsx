import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Header } from '@/components/header';
import { LabView } from '@/components/lab-view';
import { labText } from '@/content/lab-text';
import { asLabId, LAB_IDS, labHref } from '@/content/labs';
import { alternates, asLang } from '@/i18n';

type Props = { params: Promise<{ lang: string; id: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => LAB_IDS.map((id) => ({ id }));

async function read(params: Props['params']) {
  const { lang, id } = await params;
  return { lang: asLang(lang), id: asLabId(id) };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, id } = await read(params);
  if (!id) return {};
  const { title, intro } = labText(lang, id);
  return { title, description: intro, alternates: alternates(lang, labHref(id)) };
}

export default async function Page({ params }: Props) {
  const { lang, id } = await read(params);
  if (!id) notFound();
  const source = readFileSync(join(process.cwd(), 'contracts', `${id}.compact`), 'utf8').trim();
  return (
    <>
      <Header page="lesson" path={labHref(id)} lang={lang} />
      <main>
        <LabView key={id} id={id} text={labText(lang, id)} source={source} />
      </main>
    </>
  );
}
