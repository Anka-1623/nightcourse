/* eslint-disable @next/next/no-html-link-for-pages -- there is no router on this page */
import type { Metadata } from 'next';
import { MidnightLogo } from '@/components/midnight-logo';
import { dict } from '@/i18n';
import { bigTime } from '@/lib/ascii';
import { fonts } from '@/lib/fonts';
import { SITE_NAME } from '@/lib/site';
import './globals.css';

export const metadata: Metadata = { title: SITE_NAME, robots: { index: false } };

/** Stands outside the language layouts and can't know which one was meant, so it speaks both. */
export default function NotFound() {
  const [en, tr] = [dict('en'), dict('tr')];
  return (
    <html lang="en" className={fonts}>
      <body>
        <header className="top" data-page="home">
          <a className="brand" href="/">
            {SITE_NAME}
            <small>{en.site.tagline}</small>
          </a>
          <span className="mid">
            <MidnightLogo />
          </span>
        </header>
        <main className="missing">
          <pre aria-hidden="true">{bigTime('404')}</pre>
          <h1>{en.notFound}</h1>
          <p lang="tr">{tr.notFound}</p>
          <div className="ctas">
            <a className="pill" href="/course">
              {en.nav.seeCourse}
            </a>
            <a className="pill ghost" href="/tr/course" lang="tr">
              {tr.nav.seeCourse}
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
