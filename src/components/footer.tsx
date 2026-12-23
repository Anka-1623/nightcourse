import Link from 'next/link';
import { ACCOUNTS, REPO_URL } from '@/lib/site';
import { ResetButton } from './reset-button';

export function Footer({ reset = false }: { reset?: boolean }) {
  return (
    <footer>
      <p>
        An unofficial Nightforce community project. Not affiliated with or endorsed by the Midnight
        Foundation, Shielded Technologies or the team behind midnightlife.net. Midnight and its logo
        belong to their owners.
      </p>
      <p>
        Lessons adapted from the{' '}
        <a href="https://midnightlife.net/learn">Nightforce Learning Center</a> on midnightlife.net.
        Quiz and exam questions were written for this site. DUST figures follow{' '}
        <a href="https://docs.midnight.network/concepts/dust-architecture">Midnight’s docs</a>.
      </p>
      <p>
        Your progress stays in this browser{ACCOUNTS && ' unless you sign in'}.{' '}
        <Link href="/privacy">Privacy</Link>. Found a mistake?{' '}
        <a href={`${REPO_URL}/issues`}>Tell us on GitHub</a>.
      </p>
      {reset && <ResetButton />}
    </footer>
  );
}
