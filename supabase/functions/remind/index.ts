/* Sends the evening reminders. The database calls this once an hour, if somebody is waiting for one.
   The message is empty: the text is already in the browser, in public/sw.js. */
import { authorization, newKeys, type Keys } from './push.ts';

const CONTACT = 'https://nightcourse.vercel.app';
/** A phone that's off for longer than this doesn't need the reminder any more. */
const KEEP_S = 3 * 60 * 60;

const secret = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;

async function rest<T>(path: string, method = 'GET', body?: unknown): Promise<T> {
  const res = await fetch(`${Deno.env.get('SUPABASE_URL')}/rest/v1/${path}`, {
    method,
    headers: {
      apikey: secret,
      authorization: `Bearer ${secret}`,
      'content-type': 'application/json',
      prefer: 'return=representation',
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`${method} ${path.split('?')[0]}: ${res.status}`);
  return res.json();
}

type Setup = { token: string; public_key: string | null; private_key: JsonWebKey | null };
const readSetup = async () => (await rest<Setup[]>('reminder_setup?select=*'))[0];

async function keysOf(setup: Setup): Promise<Keys> {
  if (!setup.public_key) {
    const made = await newKeys();
    /* two first calls at once: the filter lets only one of them write, and both read the result */
    await rest('reminder_setup?public_key=is.null', 'PATCH', {
      public_key: made.publicKey,
      private_key: made.privateKey,
    });
    setup = await readSetup();
  }
  return { publicKey: setup.public_key!, privateKey: setup.private_key! };
}

type Result = 'sent' | 'gone' | 'failed';

async function send(endpoint: string, keys: Keys): Promise<Result> {
  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        authorization: await authorization(endpoint, keys, CONTACT, Date.now()),
        ttl: String(KEEP_S),
      },
      redirect: 'manual',
      signal: AbortSignal.timeout(10_000),
    });
    await res.body?.cancel();
    if (res.ok) return 'sent';
    /* never log the address: whoever has it can reach the browser */
    console.error(`${new URL(endpoint).host}: ${res.status}`);
    if (res.status !== 404 && res.status !== 410) return 'failed';
    await rest(`reminders?endpoint=eq.${encodeURIComponent(endpoint)}`, 'DELETE');
    return 'gone';
  } catch (e) {
    console.error(`${new URL(endpoint).host}: ${(e as Error).name}`);
    return 'failed';
  }
}

Deno.serve(async (req) => {
  const setup = await readSetup();
  if (req.headers.get('x-token') !== setup.token) return new Response(null, { status: 401 });
  const keys = await keysOf(setup);
  const total: Record<Result, number> = { sent: 0, gone: 0, failed: 0 };
  for (;;) {
    const next = await rest<string[]>('rpc/take_reminders', 'POST', {});
    if (!next.length) break;
    for (const result of await Promise.all(next.map((e) => send(e, keys)))) total[result]++;
  }
  return Response.json(total);
});
