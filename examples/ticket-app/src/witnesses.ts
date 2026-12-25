import type { WitnessContext } from '@midnight-ntwrk/compact-runtime';
import type { Ledger } from '../managed/show/contract/index.js';

/** What this app keeps on the device. */
export type Secret = { readonly key: Uint8Array };

/** Made once, then stored. */
export const newSecret = (): Secret => ({
  key: crypto.getRandomValues(new Uint8Array(32)),
});

export const witnesses = {
  secretKey: ({ privateState }: WitnessContext<Ledger, Secret>): [Secret, Uint8Array] => {
    return [privateState, privateState.key];
  },
};
