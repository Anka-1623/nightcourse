'use client';

import { useEffect } from 'react';
import { startAccount, useAccount } from '@/lib/account';
import { Link, useDict } from './lang';

/** Picks up a saved sign-in on every page. */
export function AccountStarter() {
  useEffect(() => void startAccount(), []);
  return null;
}

export function AccountLink() {
  const { status, name } = useAccount();
  const t = useDict().nav;
  return (
    <Link className="acct" href="/account">
      {status === 'in' ? (name ?? t.account) : t.signIn}
    </Link>
  );
}
