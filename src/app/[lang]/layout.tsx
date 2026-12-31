import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { AccountStarter } from '@/components/account-link';
import { VisitCounter } from '@/components/counting';
import { LangProvider } from '@/components/lang';
import { MotionProvider } from '@/components/motion';
import { ReminderUpdater } from '@/components/reminder';
import { asLang, dict, LANGS } from '@/i18n';
import { fonts } from '@/lib/fonts';
import { ACCOUNTS, SITE_NAME, SITE_URL } from '@/lib/site';
import '../globals.css';

type Props = { params: Promise<{ lang: string }>; children: ReactNode };

export const dynamicParams = false;
export const generateStaticParams = () => LANGS.map((lang) => ({ lang }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = asLang((await params).lang);
  const { site } = dict(lang);
  const name = `${SITE_NAME} (${site.unofficial})`;
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: `${SITE_NAME} · ${site.tagline}`, template: `%s · ${name}` },
    description: site.description,
    openGraph: { type: 'website', siteName: name, locale: lang === 'tr' ? 'tr_TR' : 'en_US' },
    twitter: { card: 'summary_large_image' },
  };
}

export const viewport: Viewport = {
  themeColor: '#0a0a0a',
  colorScheme: 'dark',
  viewportFit: 'cover',
};

export default async function RootLayout({ params, children }: Props) {
  const lang = asLang((await params).lang);
  return (
    <html lang={lang} className={fonts}>
      <body>
        <noscript>
          <style>{'.reveal>*{opacity:1!important;transform:none!important}'}</style>
        </noscript>
        <LangProvider lang={lang}>
          {ACCOUNTS && <AccountStarter />}
          <VisitCounter />
          {ACCOUNTS && <ReminderUpdater />}
          <MotionProvider>{children}</MotionProvider>
        </LangProvider>
      </body>
    </html>
  );
}
