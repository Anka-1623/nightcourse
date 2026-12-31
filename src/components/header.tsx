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
  /** The bar with the main pages, on phones. Lessons have their own buttons down there. */
  tabs?: boolean;
};

export function Header({ page, path, lang, tabs = page !== 'lesson' }: Props) {
  const { nav, site } = dict(lang);
  return (
    <>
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
      {tabs && <Tabs path={path} lang={lang} />}
    </>
  );
}

/** A phone has no room for links at the top, so they sit where a thumb can reach them. */
function Tabs({ path, lang }: Pick<Props, 'path' | 'lang'>) {
  const { nav } = dict(lang);
  const links = [
    ['/course', nav.course],
    ['/daily', nav.daily],
    ['/lab', nav.lab],
    ...(ACCOUNTS
      ? [
          ['/workshop', nav.workshop],
          ['/league', nav.league],
        ]
      : [
          ['/question', nav.question],
          ['/practice', nav.practice],
        ]),
  ];
  return (
    <nav className="tabs" aria-label={nav.pages}>
      {links.map(([href, name]) => (
        <Link key={href} href={href} aria-current={href === path ? 'page' : undefined}>
          {name}
        </Link>
      ))}
    </nav>
  );
}
