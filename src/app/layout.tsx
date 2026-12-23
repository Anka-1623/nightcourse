import type { Metadata, Viewport } from 'next';
import { JetBrains_Mono, Outfit } from 'next/font/google';
import type { ReactNode } from 'react';
import { AccountStarter } from '@/components/account-link';
import { MotionProvider } from '@/components/motion';
import { ACCOUNTS, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from '@/lib/site';
import './globals.css';

const sans = Outfit({ subsets: ['latin'], variable: '--font-sans' });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono' });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} (unofficial Nightforce community project)`,
    template: `%s · ${SITE_NAME} (unofficial)`,
  },
  description: SITE_DESCRIPTION,
  openGraph: { type: 'website', siteName: `${SITE_NAME} (unofficial)` },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = { themeColor: '#0a0a0a', colorScheme: 'dark' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body>
        <noscript>
          <style>{'.reveal>*{opacity:1!important;transform:none!important}'}</style>
        </noscript>
        {ACCOUNTS && <AccountStarter />}
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
