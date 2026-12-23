import type { ReactNode } from 'react';
import { dict, type Lang } from '@/i18n';
import { ACCOUNTS, REPO_URL } from '@/lib/site';
import { Link } from './lang';
import { ResetButton } from './reset-button';

const to = (href: string) =>
  function wrap(text: string): ReactNode {
    return <a href={href}>{text}</a>;
  };

export function Footer({ lang, reset = false }: { lang: Lang; reset?: boolean }) {
  const t = dict(lang).footer;
  return (
    <footer>
      <p>{t.unofficial}</p>
      <p>
        {t.sources(
          to('https://midnightlife.net/learn'),
          to('https://docs.midnight.network/concepts/dust-architecture'),
        )}
      </p>
      <p>
        {t.data(
          ACCOUNTS,
          (text) => (
            <Link href="/privacy">{text}</Link>
          ),
          to(`${REPO_URL}/issues`),
        )}
      </p>
      {reset && <ResetButton />}
    </footer>
  );
}
