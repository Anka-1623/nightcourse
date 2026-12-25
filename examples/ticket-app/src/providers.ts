import type { ConnectedAPI } from '@midnightntwrk/dapp-connector-api';
import { dappConnectorProofProvider } from '@midnightntwrk/midnight-js-dapp-connector-proof-provider';
import { FetchZkConfigProvider } from '@midnightntwrk/midnight-js-fetch-zk-config-provider';
import { indexerPublicDataProvider } from '@midnightntwrk/midnight-js-indexer-public-data-provider';
import { levelPrivateStateProvider } from '@midnightntwrk/midnight-js-level-private-state-provider';
import { CostModel, Transaction } from '@midnightntwrk/midnight-js-protocol/v9';
import {
  createLedger9MidnightProvider,
  createLedger9WalletProvider,
} from '@midnightntwrk/midnight-js-types';
import { fromHex, toHex, validatePassword } from '@midnightntwrk/midnight-js-utils';
import { Buffer } from 'buffer';
import { SECRET_ID, type ShowProviders } from './contract';
import { NETWORK } from './wallet';
import type { Secret } from './witnesses';

// Midnight.js decodes keys with the Buffer global, which browsers don't have.
Object.assign(globalThis, { Buffer });

/** Follows "Build a browser DApp" in Midnight's docs. */
export async function buildProviders(api: ConnectedAPI, password: string): Promise<ShowProviders> {
  validatePassword(password);
  const { indexerUri, indexerWsUri } = await api.getConfiguration();
  const { unshieldedAddress } = await api.getUnshieldedAddress();
  const keys = await api.getShieldedAddresses();
  const zkConfigProvider = new FetchZkConfigProvider<'buy' | 'enter'>(
    `${window.location.origin}/show`,
    { fetchFunc: fetch.bind(window) },
  );

  return {
    zkConfigProvider,
    publicDataProvider: indexerPublicDataProvider(indexerUri, indexerWsUri),
    privateStateProvider: levelPrivateStateProvider<typeof SECRET_ID, Secret>({
      privateStoragePasswordProvider: () => password,
      accountId: unshieldedAddress,
    }),
    proofProvider: await dappConnectorProofProvider(
      api,
      zkConfigProvider,
      CostModel.initialCostModel(),
    ),
    walletProvider: createLedger9WalletProvider({
      getCoinPublicKey: () => keys.shieldedCoinPublicKey,
      getEncryptionPublicKey: () => keys.shieldedEncryptionPublicKey,
      balanceTx: async (tx) => {
        const balanced = await api.balanceUnsealedTransaction(toHex(tx.serialize()));
        return fromHex(balanced.tx);
      },
    }),
    midnightProvider: createLedger9MidnightProvider(async (tx) => {
      await api.submitTransaction(toHex(tx.serialize()));
      return tx.deserialize({ v9: Transaction }).identifiers()[0];
    }),
    config: { networkId: NETWORK, ttlSeconds: 3600 },
  };
}
