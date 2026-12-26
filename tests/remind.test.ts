import { runInNewContext } from 'node:vm';
import { readFileSync } from 'node:fs';
import { describe, expect, it, vi } from 'vitest';
import { authorization, newKeys } from '../supabase/functions/remind/push';

const read = (part: string) => JSON.parse(Buffer.from(part, 'base64url').toString());

describe('evening reminder', () => {
  it('signs in at the push service with a key the browser knows', async () => {
    const keys = await newKeys();
    const raw = Buffer.from(keys.publicKey, 'base64url');
    expect([raw.length, raw[0]]).toEqual([65, 4]);

    const now = Date.parse('2027-01-01T16:00:00Z');
    const value = await authorization('https://a.example/send/1', keys, 'https://b.example', now);
    const [, token, key] = value.match(/^vapid t=([\w.-]+), k=([\w-]+)$/)!;
    expect(key).toBe(keys.publicKey);
    const [head, claims, signature] = token.split('.');
    expect(read(head)).toEqual({ typ: 'JWT', alg: 'ES256' });
    expect(read(claims)).toEqual({
      aud: 'https://a.example',
      exp: now / 1000 + 43_200,
      sub: 'https://b.example',
    });

    const curve = { name: 'ECDSA', namedCurve: 'P-256' };
    const publicKey = await crypto.subtle.importKey('raw', raw, curve, false, ['verify']);
    const valid = await crypto.subtle.verify(
      { name: 'ECDSA', hash: 'SHA-256' },
      publicKey,
      Buffer.from(signature, 'base64url'),
      Buffer.from(`${head}.${claims}`),
    );
    expect(valid).toBe(true);
  });

  it.each([
    ['en', '/question', /studied today/],
    ['tr', '/tr/question', /çalışmadın/],
  ])('shows the text in %s and opens the question of the day', async (lang, url, text) => {
    const on: Record<string, (e: unknown) => void> = {};
    const showNotification = vi.fn(async () => {});
    const openWindow = vi.fn(async () => {});
    runInNewContext(readFileSync('public/sw.js', 'utf8'), {
      URL,
      self: {
        location: { href: `https://a.example/sw.js?lang=${lang}` },
        addEventListener: (name: string, run: (e: unknown) => void) => (on[name] = run),
        registration: { showNotification },
        clients: { openWindow },
      },
    });
    const waitUntil = vi.fn();
    on.push({ waitUntil });
    expect(showNotification).toHaveBeenCalledWith(
      expect.any(String),
      expect.objectContaining({ body: expect.stringMatching(text), lang }),
    );
    on.notificationclick({ waitUntil, notification: { close: vi.fn() } });
    expect(openWindow).toHaveBeenCalledWith(url);
  });
});
