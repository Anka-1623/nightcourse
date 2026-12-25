import {
  createCircuitContext,
  createConstructorContext,
  sampleContractAddress,
  type ChargedState,
} from '@midnight-ntwrk/compact-runtime';
import { beforeEach, expect, it } from 'vitest';
import { Contract, ledger } from '../managed/show/contract/index.js';
import { newSecret, witnesses, type Secret } from './witnesses';

const COIN = '0'.repeat(64);
const address = sampleContractAddress();
const contract = new Contract<Secret>(witnesses);
let state: ChargedState;

/** A theatre with this many seats, on no network at all. */
async function open(seats: bigint) {
  const start = createConstructorContext(newSecret(), COIN);
  const { currentContractState } = await contract.initialState(start, seats);
  state = currentContractState.data;
}

async function call(circuitId: 'buy' | 'enter', privateState: Secret) {
  const context = createCircuitContext({
    circuitId,
    contractAddress: address,
    coinPublicKeyOrZswapState: COIN,
    contractState: state,
    privateState,
  });
  const result = await contract.circuits[circuitId](context);
  state = result.context.callContext.currentQueryContext.state;
}

const ana = newSecret();
const ben = newSecret();
beforeEach(() => open(1n));

it('sells a ticket', async () => {
  await call('buy', ana);
  expect(ledger(state).sold).toBe(1n);
});

it('stops when the seats are gone', async () => {
  await call('buy', ana);
  await expect(call('buy', ben)).rejects.toThrow('Sold out');
  expect(ledger(state).sold).toBe(1n);
});

it('lets a ticket in once', async () => {
  await call('buy', ana);
  await call('enter', ana);
  await expect(call('enter', ana)).rejects.toThrow('Already inside');
});

it('keeps strangers out', async () => {
  await call('buy', ana);
  await expect(call('enter', ben)).rejects.toThrow('No ticket');
});
