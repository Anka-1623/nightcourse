import { defineLesson } from '../types';

export default defineLesson({
  id: 201,
  title: 'One wallet, three addresses',
  summary: 'One seed opens a public wallet, a shielded one and one for DUST.',
  docs: 'https://docs.midnight.network/concepts/keys-and-addresses',
  steps: [
    {
      kind: 'read',
      heading: 'Three wallets in one',
      body: [
        'A Midnight wallet has an unshielded part for NIGHT, a shielded part for private tokens, and a DUST part for fees.',
        'Each has its own address, and all of them grow from the same seed.',
      ],
      art: String.raw`
           «one seed»
               |
     +---------+---------+
     |         |         |
  unshielded shielded   DUST

  mn_addr...
  mn_shield-addr...
  mn_dust...`,
    },
    {
      kind: 'sort',
      prompt: 'Which part of the wallet?',
      labels: ['Unshielded', 'Shielded', 'DUST'],
      items: [
        ['Holds your NIGHT', 0],
        ['Hides the amount and the owner', 1],
        ['Pays the fees', 2],
        ['Its address starts with mn_shield-addr', 1],
      ],
      explain: 'The start of an address tells you which part it belongs to.',
    },
    {
      kind: 'choice',
      prompt: 'You post your unshielded address online. What can people see?',
      options: [
        'What it holds and every transfer in and out',
        'Only your NIGHT balance today',
        'Your seed',
        'Nothing without your permission',
      ],
      explain: 'Unshielded means public. Use a shielded address for private tokens.',
    },
    {
      kind: 'choice',
      prompt: 'An address starts with mn_addr_preprod1. What does that tell you?',
      options: [
        'It belongs to Preprod, not to Mainnet',
        'It was the first address ever made',
        'It is shielded',
        'It holds real money',
      ],
      explain: 'Test networks put their name in the address. Mainnet leaves it out.',
    },
    {
      kind: 'choice',
      prompt: 'Your laptop breaks, but you still have the recovery phrase. What comes back?',
      options: [
        'The keys to all three parts',
        'Only the unshielded part',
        'Only the DUST',
        'Nothing, keys live on the laptop',
      ],
      explain: 'The same seed always leads to the same keys. That’s why it must stay secret.',
    },
  ],
});
