import { dict, type Lang } from '@/i18n';
import { ACCOUNTS, SITE_NAME } from '@/lib/site';
import { AccountLink } from './account-link';
import { LangSwitch, Link } from './lang';
import { MidnightLogo } from './midnight-logo';
import { Stats } from './stats';

type Props = {
  page: 'home' | 'course' | 'lesson';
  /** Where this page lives, without the language. */
  path: string;
  lang: Lang;
};

export function Header({ page, path, lang }: Props) {
  const { nav, site } = dict(lang);
  return (
    <header className="top" data-page={page}>
      <Link className="brand" href="/">
        {SITE_NAME}
        <small>{site.tagline}</small>
      </Link>
      {page === 'home' ? (
        <nav className="toplinks">
          <Link href="/course">{nav.course}</Link>
          <Link href="/lab">{nav.lab}</Link>
          {ACCOUNTS && <Link href="/workshop">{nav.workshop}</Link>}
          <Link href="/daily">{nav.daily}</Link>
          {ACCOUNTS && <Link href="/league">{nav.league}</Link>}
        </nav>
      ) : (
        <Stats />
      )}
      {ACCOUNTS && page !== 'lesson' && <AccountLink />}
      <LangSwitch path={path} />
      <span className="mid">
        <MidnightLogo />
      </span>
    </header>
  );
}
