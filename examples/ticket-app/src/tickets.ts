import { deployContract, findDeployedContract } from '@midnightntwrk/midnight-js-contracts';
import { ContractState } from '@midnightntwrk/midnight-js-protocol/v9/compact-runtime';
import { compiledShow, ledger, SECRET_ID, type ShowContract, type ShowProviders } from './contract';
import { newSecret } from './witnesses';

/** The theatre does this once. */
export async function openShow(providers: ShowProviders, seats: bigint) {
  const show = await deployContract(providers, {
    compiledContract: compiledShow,
    privateStateId: SECRET_ID,
    initialPrivateState: newSecret(),
    args: [seats],
  });
  return show.deployTxData.public.contractAddress;
}

/** Everyone else joins the show by its address. */
export async function joinShow(providers: ShowProviders, contractAddress: string) {
  const store = providers.privateStateProvider.forContract(contractAddress);
  const saved = await store.get(SECRET_ID);
  return findDeployedContract(providers, {
    contractAddress,
    compiledContract: compiledShow,
    privateStateId: SECRET_ID,
    ...(saved === null ? { initialPrivateState: newSecret() } : {}),
  });
}

export async function buyTicket(show: ShowContract) {
  const tx = await show.callTx.buy();
  return tx.public.txId;
}

export async function enterShow(show: ShowContract) {
  const tx = await show.callTx.enter();
  return tx.public.txId;
}

/** Needs no wallet: the ledger is public. */
export async function seatsLeft(
  providers: Pick<ShowProviders, 'publicDataProvider'>,
  contractAddress: string,
) {
  const read = await providers.publicDataProvider.queryContractState(contractAddress);
  if (read === null) return null;
  const show = ledger(read.contractState.deserialize({ v9: ContractState }).data);
  return show.capacity - show.sold;
}
