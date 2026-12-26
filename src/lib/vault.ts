/**
 * The codes and seals of a workshop, made by the two coupon contracts from the lessons: their own
 * circuits, run in the browser. A code is a number from 0 to 255, like `Uint<8>` in the contracts.
 */
type Circuits = {
  hashCode: (code: bigint) => Uint8Array;
  sealCode: (code: bigint, salt: Uint8Array) => Uint8Array;
};
type Module = { pureCircuits: Circuits };

export const CODES = 256;
/** `plain`: only hashed. `fixed`: a salt that's written in the contract. `secret`: a random one. */
export const WAYS = ['plain', 'fixed', 'secret'] as const;
export type Way = (typeof WAYS)[number];
export type Vault = {
  /** The seal as 64 hex digits. */
  seal: (way: Way, code: number, salt?: Uint8Array) => string;
};

const hex = (bytes: Uint8Array) => [...bytes].map((b) => b.toString(16).padStart(2, '0')).join('');
const FIXED_SALT = new Uint8Array(32);
FIXED_SALT.set(new TextEncoder().encode('nightcourse'));
export const newSalt = () => crypto.getRandomValues(new Uint8Array(32));
export const saltText = (salt: Uint8Array) => hex(salt);

let loading: Promise<Vault> | undefined;
/** Loads the contracts and Midnight's runtime. Worth calling early, it's the largest download. */
export const openVault = () =>
  (loading ??= Promise.all([
    import('../../contracts/compiled/coupon.js') as Promise<unknown>,
    import('../../contracts/compiled/coupon-fixed.js') as Promise<unknown>,
  ]).then(
    ([coupon, fixed]) => ({
      seal: (way, code, salt = FIXED_SALT) =>
        hex(
          way === 'plain'
            ? (coupon as Module).pureCircuits.hashCode(BigInt(code))
            : (fixed as Module).pureCircuits.sealCode(BigInt(code), salt),
        ),
    }),
    (e) => {
      loading = undefined; // a lost connection isn't forever
      throw e;
    },
  ));

/** All 256 hashes, with and without the fixed salt. The server uses them to check a guess. */
export async function allSeals() {
  const vault = await openVault();
  const list = (way: Way) => Array.from({ length: CODES }, (_, code) => vault.seal(way, code));
  return { plain: list('plain'), fixed: list('fixed') };
}

/**
 * Tries every code on a seal, with everything that is public: how it was made, and the salt if that
 * stands in the contract. Says what it found and how many milliseconds all 256 took.
 */
export function tryAll(vault: Vault, way: Way, seal: string): { code: number | null; ms: number } {
  const from = performance.now();
  let found: number | null = null;
  for (let code = 0; code < CODES; code++) if (vault.seal(way, code) === seal) found = code;
  return { code: found, ms: performance.now() - from };
}

/** Which numbers a phone gets when `size` people share all codes. */
export function shareOf(rank: number, size: number): number[] {
  const from = Math.floor((rank * CODES) / size);
  const to = Math.floor(((rank + 1) * CODES) / size);
  return Array.from({ length: to - from }, (_, i) => from + i);
}
