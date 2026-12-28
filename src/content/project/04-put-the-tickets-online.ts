import { js } from '../app/js';
import { defineLesson } from '../types';

export default defineLesson({
  id: 304,
  title: 'Put the tickets online',
  summary: 'The contract has an app now, and you wrote the parts that connect them.',
  docs: 'https://docs.midnight.network/guides/browser-dapp',
  resultIs: 'app',
  result: String.raw`import { deployContract, findDeployedContract } from '@midnightntwrk/midnight-js-contracts';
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
}`,
  steps: [
    {
      learn: [
        {
          heading: 'Where the two halves meet',
          body: [
            'The contract is finished, but so far only the lab can use it. For your guests there has to be an app, and between app and contract there are a few lines on which everything depends.',
            'They’re short, and they look harmless. But if the address gets lost, nobody finds the show. If the key gets overwritten, a paid ticket is gone.',
            'So before each line, think of the person in front of the screen: what do they need now, and what must not happen to them?',
          ],
        },
      ],
      kind: 'read',
      heading: 'From contract to app',
      body: [
        'The contract from “Sell tickets without names” is ready. Now it gets what people see: open a show, join, buy, go in, count seats.',
        'It’s one file in TypeScript. You write the lines where most mistakes happen.',
      ],
      art: String.raw`
 «tickets.ts»

   openShow     the theatre, once
   joinShow     every guest
   buyTicket    proof and fee
   enterShow    proof and fee
   seatsLeft    just reading`,
    },
    {
      kind: 'write',
      prompt: 'openShow: the show is deployed. Return its address, so guests can find it',
      code: '    args: [seats],\n  });\n  ____\n}',
      answers: js('return show.deployTxData.public.contractAddress;'),
      explain:
        'deployTxData.public holds what everyone may know about the deploy. The address is part of it.',
    },
    {
      kind: 'write',
      prompt: 'joinShow: look in store whether this device already has a secret, and call it saved',
      code: '  const store = providers.privateStateProvider.forContract(contractAddress);\n  ____\n  return findDeployedContract(providers, {',
      answers: js(
        'const saved = await store.get(SECRET_ID);',
        'let saved = await store.get(SECRET_ID);',
      ),
      explain: 'On a first visit it’s null.',
    },
    {
      kind: 'choice',
      prompt: 'saved is null. What does joinShow do?',
      options: [
        'It makes a new secret and stores it',
        'It stops with an error',
        'It buys a ticket',
        'It asks the theatre for the secret',
      ],
      explain:
        'And if there is one, it leaves it alone. That protects tickets people already have.',
    },
    {
      kind: 'write',
      prompt: 'enterShow: call the circuit at the door and keep the result as tx',
      code: 'export async function enterShow(show: ShowContract) {\n  ____\n  return tx.public.txId;\n}',
      answers: js('const tx = await show.callTx.enter();', 'let tx = await show.callTx.enter();'),
      explain: 'The name of the function comes straight from the contract.',
    },
    {
      kind: 'write',
      prompt: 'seatsLeft: if there’s no contract at this address, read is null. Return null then',
      code: '  const read = await providers.publicDataProvider.queryContractState(contractAddress);\n  ____\n  const show = ledger(read.contractState.deserialize({ v9: ContractState }).data);',
      answers: js(
        'if (read === null) return null;',
        'if (!read) return null;',
        'if (read == null) return null;',
        'if (read === null) { return null; }',
        'if (!read) { return null; }',
      ),
      explain:
        'Someone will mistype the address. “Show not found” is better than a page that breaks.',
    },
    {
      kind: 'choice',
      prompt: 'Someone buys on the laptop and stands at the door with a phone. Does it work?',
      options: [
        'No, the secret is on the laptop',
        'Yes, the wallet is the same',
        'Yes, the ticket is on the ledger',
        'Only with a new ticket',
      ],
      explain:
        'The ledger knows the ticket, but only the laptop can prove it. Plan a way to move the secret.',
    },
  ],
});
