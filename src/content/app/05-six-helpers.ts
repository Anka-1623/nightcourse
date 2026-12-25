import { defineLesson } from '../types';

export default defineLesson({
  id: 405,
  title: 'Six helpers',
  summary: 'Midnight.js needs six providers. In a browser the wallet fills three of them.',
  docs: 'https://docs.midnight.network/guides/browser-dapp',
  steps: [
    {
      kind: 'read',
      heading: 'Who does what',
      body: [
        'Between your button and the ledger there are six jobs. Midnight.js calls whoever does a job a provider.',
        'You put them together once when someone connects. After that a call is a single line.',
      ],
      art: String.raw`
 YOUR PAGE
   private state  keeps secrets
   public data    reads the ledger
   zk config      fetches the keys

 «THE WALLET»
   proof          makes the proof
   wallet         adds the fee
   midnight       sends it off`,
    },
    {
      kind: 'sort',
      prompt: 'Who does it when someone buys a ticket in the browser?',
      labels: ['Your page', 'The wallet'],
      items: [
        ['Pay the fee in DUST', 1],
        ['Remember the ticket’s secret key', 0],
        ['Send the transaction', 1],
        ['Fetch the keys of the circuit', 0],
        ['Ask how many seats are left', 0],
      ],
      explain: 'The wallet handles whatever costs something. Your page handles your contract.',
    },
    {
      kind: 'order',
      prompt: 'Someone presses “Buy”. What happens in which order?',
      lines: [
        'The circuit runs on the device',
        'The proof is made',
        'The wallet adds the fee',
        'The transaction is sent',
        'The indexer reports that it’s final',
      ],
      explain: 'If a check fails, it fails in the first step. Then there is no proof and no fee.',
    },
    {
      kind: 'choice',
      prompt: 'A user deletes the data of your site in the browser. What’s gone?',
      options: [
        'The secret key for the ticket',
        'The ticket’s entry on the ledger',
        'The NIGHT in the wallet',
        'The contract',
      ],
      explain: 'Private state exists only on that device. Tell people before they lose something.',
    },
    {
      kind: 'choice',
      prompt:
        'Private state is encrypted with a password. When do you check that it’s long enough?',
      options: [
        'Before the first transaction',
        'After the first transaction',
        'When the page is closed',
        'Never, the network does it',
      ],
      explain:
        'Saving comes after sending. If it fails then, the transaction is out and the secret is lost.',
    },
    {
      kind: 'choice',
      prompt: 'Your page uses an indexer with a project ID. Who can read this ID?',
      options: [
        'Everyone who opens the page',
        'Only you',
        'Only people with a wallet',
        'Nobody, it’s encrypted',
      ],
      explain:
        'Whatever is in a web page is public. Use an ID made for this page and nothing you need to hide.',
    },
  ],
});
