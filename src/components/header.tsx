import Link from 'next/link';
import { ACCOUNTS, SITE_NAME } from '@/lib/site';
import { AccountLink } from './account-link';
import { MidnightLogo } from './midnight-logo';
import { Stats } from './stats';

export function Header({ page }: { page: 'home' | 'course' | 'lesson' }) {
  return (
    <header className="top" data-page={page}>
      <Link className="brand" href="/">
        {SITE_NAME}
        <small>Unofficial Nightforce community project</small>
      </Link>
      {page === 'home' ? (
        <nav className="toplinks">
          <Link href="/course">Course</Link>
          <Link href="/daily">Daily</Link>
          {ACCOUNTS && <Link href="/league">League</Link>}
        </nav>
      ) : (
        <Stats />
      )}
      {ACCOUNTS && page !== 'lesson' && <AccountLink />}
      <span className="mid">
        <MidnightLogo />
      </span>
    </header>
  );
}
