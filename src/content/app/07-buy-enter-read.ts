import { defineLesson } from '../types';
import { js } from './js';

export default defineLesson({
  id: 407,
  title: 'Buy, enter, read',
  summary: 'Calling a circuit takes a proof and a fee. Reading the ledger takes neither.',
  docs: 'https://docs.midnight.network/guides/browser-dapp',
  steps: [
    {
      learn: [
        {
          heading: 'Looking is free, changing isn’t',
          body: [
            'Most of the time people only want to look: is there still a seat? If they had to connect a wallet and pay for that, most would leave.',
            'Changing something is different. A sold ticket concerns everyone, so it needs a proof, a fee and the network’s agreement.',
            'If you keep these two ways apart, your page feels quick, and the wallet only opens when it’s really needed.',
          ],
        },
      ],
      kind: 'read',
      heading: 'Two ways to the contract',
      body: [
        'Every circuit is a function on callTx. One call runs the circuit, makes the proof, asks the wallet and waits until it’s final.',
        'To read you ask the indexer. That’s free, and it works without a wallet.',
      ],
      art: String.raw`
 CHANGE   show.callTx.buy()
          proof, fee, «waiting»

 READ     queryContractState(...)
          no wallet, «right away»`,
    },
    {
      learn: [
        {
          heading: 'A circuit becomes a function',
          body: ['This is enterShow. You’ll write buyTicket yourself in a moment.'],
          code: '  const tx = await show.callTx.enter();\n  return tx.public.txId;',
          notes: [
            ['show.callTx', 'All circuits you can call. The names come from the contract.'],
            ['await', 'Proof, wallet, network: you’re waiting for all of it.'],
            ['tx.public.txId', 'The transaction’s number. You can look it up in an explorer.'],
          ],
        },
      ],
      kind: 'write',
      prompt: 'Call buy and keep the result as tx',
      code: 'export async function buyTicket(show: ShowContract) {\n  ____\n  return tx.public.txId;\n}',
      answers: js('const tx = await show.callTx.buy();', 'let tx = await show.callTx.buy();'),
      explain:
        'That can take a while. Show people that something is happening, or they’ll press again.',
    },
    {
      kind: 'choice',
      prompt: 'The show is sold out and someone presses “Buy”. What does it cost?',
      options: [
        'Nothing, the check fails before there is a proof',
        'The fee, but no ticket',
        'Half the fee',
        'One seat',
      ],
      explain:
        'You get the contract’s own message, “Sold out”. Turn it into a sentence for your page.',
    },
    {
      learn: [
        {
          heading: 'Ask the indexer',
          body: ['Reading needs an address and nothing else. No wallet, no fee.'],
          code: '  const read = await providers.publicDataProvider.queryContractState(contractAddress);\n  if (read === null) return null;',
          notes: [
            ['queryContractState', 'Gets the contract’s state as it is now.'],
            ['read === null', 'There’s no contract at this address. A typo, or the wrong network.'],
          ],
        },
        {
          heading: 'The ledger knows two numbers',
          body: [
            'Nowhere on the ledger does it say how many seats are left. It says how many there are and how many have been sold. You work out the rest yourself.',
            'That’s on purpose: what can be calculated doesn’t have to be stored. A third number could only disagree with the other two.',
          ],
        },
      ],
      kind: 'write',
      prompt: 'show holds the public ledger. Return how many seats are left',
      code: '  const show = ledger(read.contractState.deserialize({ v9: ContractState }).data);\n  ____\n}',
      answers: js('return show.capacity - show.sold;', 'return (show.capacity - show.sold);'),
      explain:
        'Both are bigint, so the result is one too. Nobody had to connect a wallet for this.',
    },
    {
      learn: [
        {
          heading: 'Two people, one seat',
          body: ['Cem already bought the first of two seats.'],
          run: {
            bench: 'event',
            before: [{ who: 2, circuit: 'buy', args: {} }],
            race: true,
            tasks: [
              {
                todo: 'Let Ana and Ben buy at the same moment.',
                why: 'Both pages said “1 left”, and both proofs were fine. The ledger took the first one.',
                needs: [{ circuit: 'buy', who: 1, refused: 'late' }],
              },
            ],
          },
        },
      ],
      kind: 'choice',
      prompt:
        'Your page says “1 seat left”. Two people press “Buy” at the same moment. What happens?',
      options: [
        'One gets the ticket, the other one is refused',
        'Both get a ticket',
        'Neither gets a ticket',
        'The contract adds a seat',
      ],
      explain:
        'What you read may be out of date a second later. The contract has the last word, not your page.',
    },
    {
      kind: 'choice',
      prompt: 'Why shouldn’t you write the whole result of a call into a log?',
      options: [
        'Its private part holds the user’s secrets',
        'It’s too long for the console',
        'The network doesn’t allow logs',
        'It would cost DUST',
      ],
      explain: 'tx.public is harmless, everyone can see it anyway. Leave tx.private alone.',
    },
  ],
});
