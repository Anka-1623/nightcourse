import { defineLesson } from '../types';

export default defineLesson({
  id: 207,
  title: 'Who runs Midnight?',
  summary: 'Chosen operators make the blocks. Everyone can check them.',
  docs: 'https://docs.midnight.network/nodes',
  steps: [
    {
      kind: 'read',
      heading: 'A small group takes turns',
      body: [
        'On Mainnet, a chosen group called Federated Node Operators makes the blocks. That’s how it stands in December 2026.',
        'The plan is to add stake pool operators from Cardano, Midnight’s partner chain. That isn’t open yet.',
      ],
      art: String.raw`
 «today»
 operator 1 -> 2 -> 3 -> 1 ...
      take turns, make blocks

 «later»
 + Cardano stake pools

 «anyone»
 full node, checks everything`,
    },
    {
      kind: 'choice',
      prompt: 'Can you run a Midnight node without asking anyone?',
      options: [
        'Yes, a full node that follows the chain',
        'Yes, and it makes blocks right away',
        'No, every node needs approval',
        'Only with a million NIGHT',
      ],
      explain: 'Following and checking is open to all. Making blocks isn’t, for now.',
    },
    {
      kind: 'sort',
      prompt: 'Two systems share the work',
      labels: ['AURA', 'GRANDPA'],
      items: [
        ['Says whose turn it is', 0],
        ['Makes a block final', 1],
        ['Goes round in a circle', 0],
        ['Counts votes on the chain', 1],
      ],
      explain: 'AURA makes the blocks, GRANDPA makes sure they stay.',
    },
    {
      kind: 'choice',
      prompt: 'An operator puts your shielded transaction into a block. What do they learn?',
      options: [
        'That the proof is valid, but not your private data',
        'Your balance',
        'Your private data, but only for a moment',
        'Your viewing key',
      ],
      explain: 'They check the proof like everyone else.',
    },
    {
      kind: 'choice',
      prompt: 'You hold NIGHT on Cardano. What can it do on Midnight?',
      options: [
        'Generate DUST, once you register it',
        'Nothing at all',
        'Pay into any Midnight contract',
        'Turn into DUST you can sell',
      ],
      explain: 'The registration happens on Cardano, and the DUST arrives on Midnight.',
    },
  ],
});
