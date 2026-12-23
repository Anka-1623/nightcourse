'use client';

import NextLink from 'next/link';
import { createContext, useContext, type ComponentProps, type ReactNode } from 'react';
import { dict, localize, type Lang } from '@/i18n';

const LangContext = createContext<Lang>('en');

export function LangProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  return <LangContext value={lang}>{children}</LangContext>;
}
export const useLang = () => useContext(LangContext);
export const useDict = () => dict(useLang());

/** A link inside the site. Paths are written without the language. */
export function Link({ href, ...props }: ComponentProps<typeof NextLink> & { href: string }) {
  return <NextLink href={localize(useLang(), href)} {...props} />;
}

/** The same page in the other language. Reloads, because the whole document changes. */
export function LangSwitch({ path }: { path: string }) {
  const other = useLang() === 'en' ? 'tr' : 'en';
  return (
    <a
      className="lang"
      href={localize(other, path)}
      hrefLang={other}
      lang={other}
      onClick={(e) => void (e.currentTarget.search = location.search)}
      aria-label={other === 'tr' ? 'Türkçe' : 'English'}
    >
      {other.toUpperCase()}
    </a>
  );
}
