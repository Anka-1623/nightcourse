import type { Metadata } from 'next';
import { en, type Dict } from './en';
import { tr } from './tr';

export const LANGS = ['en', 'tr'] as const;
export type Lang = (typeof LANGS)[number];
export type { Dict };

const DICTS: Record<Lang, Dict> = { en, tr };
export const dict = (lang: Lang) => DICTS[lang];
export const asLang = (value: string): Lang => (value === 'tr' ? 'tr' : 'en');

/** English lives at the root, Turkish under /tr. Next's config maps the root to `[lang]`. */
export const localize = (lang: Lang, path: string) =>
  lang === 'en' ? path : `/${lang}${path === '/' ? '' : path}`;

export const alternates = (lang: Lang, path: string): Metadata['alternates'] => ({
  canonical: localize(lang, path),
  languages: { en: path, tr: localize('tr', path), 'x-default': path },
});

/** Metadata image routes don't inherit the languages from the layout, so they list them here. */
export const inEveryLang = <T extends object>(params: T[]) =>
  LANGS.flatMap((lang) => params.map((p) => ({ ...p, lang })));
