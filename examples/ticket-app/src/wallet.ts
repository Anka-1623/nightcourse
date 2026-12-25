import type { ConnectedAPI, InitialAPI } from '@midnightntwrk/dapp-connector-api';

export const NETWORK = 'preprod';

export const findWallets = (): InitialAPI[] =>
  Object.values(window.midnight ?? {}).filter((w) => w.apiVersion.startsWith('4.'));

export async function connect(wallet: InitialAPI): Promise<ConnectedAPI> {
  const api = await wallet.connect(NETWORK);
  const status = await api.getConnectionStatus();
  if (status.status !== 'connected' || status.networkId !== NETWORK) {
    throw new Error(`Switch your wallet to ${NETWORK}.`);
  }
  return api;
}
