'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import { startAccount, useAccount } from '@/lib/account';

/** Picks up a saved sign-in on every page. */
export function AccountStarter() {
  useEffect(() => void startAccount(), []);
  return null;
}

export function AccountLink() {
  const { status, name } = useAccount();
  return (
    <Link className="acct" href="/account">
      {status === 'in' ? (name ?? 'Account') : 'Sign in'}
    </Link>
  );
}
