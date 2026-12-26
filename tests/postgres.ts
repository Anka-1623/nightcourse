import { readdirSync, readFileSync } from 'node:fs';
import { PGlite } from '@electric-sql/pglite';

export const id = (n: number) => `00000000-0000-0000-0000-00000000000${n}`;

/** Runs the real migrations in a Postgres that lives in memory, with a stand-in for Supabase Auth. */
export async function openDatabase() {
  const db = new PGlite();
  await db.exec(`
    create role anon; create role authenticated; create role service_role;
    grant usage on schema public to anon, authenticated;
    alter default privileges in schema public grant all on tables to anon, authenticated;
    alter default privileges in schema public grant execute on functions to anon, authenticated;
    create schema auth;
    create table auth.users (id uuid primary key);
    create function auth.uid() returns uuid language sql stable as
      $$ select nullif(current_setting('test.uid', true), '')::uuid $$;
    grant usage on schema auth to anon, authenticated;
    insert into auth.users select ('00000000-0000-0000-0000-00000000000' || n)::uuid
      from generate_series(1, 5) n;
  `);
  for (const f of readdirSync('supabase/migrations').sort())
    await db.exec(readFileSync(`supabase/migrations/${f}`, 'utf8'));

  /** Runs a query the way a browser would: as `anon`, or signed in as user n. */
  async function as<T = Record<string, unknown>>(
    n: number | null,
    sql: string,
    args: unknown[] = [],
  ) {
    return db.transaction(async (tx) => {
      await tx.query(`select set_config('test.uid', $1, true)`, [n ? id(n) : '']);
      await tx.exec(`set local role ${n ? 'authenticated' : 'anon'}`);
      return (await tx.query<T>(sql, args)).rows;
    });
  }
  return { db, as };
}
