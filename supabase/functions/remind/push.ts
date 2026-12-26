/** What a push service needs to know that a message comes from us (RFC 8292). Runs in Deno and in Node. */

export type Keys = { publicKey: string; privateKey: JsonWebKey };

const CURVE = { name: 'ECDSA', namedCurve: 'P-256' };
const HALF_DAY_S = 12 * 60 * 60;

const base64url = (bytes: Uint8Array) =>
  btoa(String.fromCharCode(...bytes))
    .replaceAll('+', '-')
    .replaceAll('/', '_')
    .replaceAll('=', '');
const encode = (value: unknown) => base64url(new TextEncoder().encode(JSON.stringify(value)));

export async function newKeys(): Promise<Keys> {
  const pair = await crypto.subtle.generateKey(CURVE, true, ['sign', 'verify']);
  return {
    publicKey: base64url(new Uint8Array(await crypto.subtle.exportKey('raw', pair.publicKey))),
    privateKey: await crypto.subtle.exportKey('jwk', pair.privateKey),
  };
}

export async function authorization(endpoint: string, keys: Keys, contact: string, now: number) {
  const key = await crypto.subtle.importKey('jwk', keys.privateKey, CURVE, false, ['sign']);
  const claims = {
    aud: new URL(endpoint).origin,
    exp: Math.floor(now / 1000) + HALF_DAY_S,
    sub: contact,
  };
  const token = `${encode({ typ: 'JWT', alg: 'ES256' })}.${encode(claims)}`;
  const signature = await crypto.subtle.sign(
    { name: 'ECDSA', hash: 'SHA-256' },
    key,
    new TextEncoder().encode(token),
  );
  return `vapid t=${token}.${base64url(new Uint8Array(signature))}, k=${keys.publicKey}`;
}
