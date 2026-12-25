import type { FoundContract } from '@midnightntwrk/midnight-js-contracts';
import { CompiledContract } from '@midnightntwrk/midnight-js-protocol/v9/compact-js';
import type { MidnightProviders } from '@midnightntwrk/midnight-js-types';
import * as Show from '../managed/show/contract/index.js';
import { witnesses, type Secret } from './witnesses';

export const SECRET_ID = 'ticketSecret';
export type ShowProviders = MidnightProviders<'buy' | 'enter', typeof SECRET_ID, Secret>;
export type ShowContract = FoundContract<Show.Contract<Secret>>;

export const compiledShow = CompiledContract.make('show', Show.Contract<Secret>).pipe(
  CompiledContract.withWitnesses(witnesses),
  CompiledContract.withCompiledFileAssets('/show'),
);

export const ledger = Show.ledger;
