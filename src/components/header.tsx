import Link from 'next/link';
import { SITE_NAME } from '@/lib/site';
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
        <Link className="toplink" href="/course">
          Course
        </Link>
      ) : (
        <Stats />
      )}
      <span className="mid">
        <MidnightLogo />
      </span>
    </header>
  );
}
