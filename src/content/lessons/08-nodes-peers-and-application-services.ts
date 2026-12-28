import { defineLesson } from '../types';

export default defineLesson({
  id: 8,
  title: 'Nodes, peers, and application services',
  summary: 'What an app shows you depends on where it gets its data.',
  steps: [
    {
      learn: [
        {
          heading: 'Why does the app show something else?',
          body: [
            'You’ve paid, but the app says no. You refresh, and suddenly it’s there. What happened in between?',
            'Your app doesn’t look at the blockchain itself. It asks a service, which asks another one. If one of them is slow or down, you see something old, although everything is fine on the chain.',
            'If you know the stations on the way, you don’t panic, and you know where to look for the mistake.',
          ],
        },
      ],
      kind: 'read',
      heading: 'From the chain to your screen',
      body: [
        'Nodes check and relay blocks. An indexer reorganizes that data so apps can look things up quickly. It can fall behind.',
      ],
      art: String.raw`
 peers <--> NODE  <--> peers
              |
              v
           INDEXER   «may lag»
              |
              v
             APP`,
    },
    {
      kind: 'sort',
      prompt: 'Match the role',
      labels: ['Full node', 'Light client', 'Archive node'],
      items: [
        ['Checks every rule itself', 0],
        ['Checks selected evidence only', 1],
        ['Keeps extra historical state', 2],
      ],
      explain: 'They store and verify different amounts.',
    },
    {
      learn: [
        {
          heading: 'How much does it keep?',
          body: ['All of these take part, but with different baggage.'],
          notes: [
            ['Full node', 'Downloads everything and checks every rule.'],
            ['Pruned node', 'Checks everything too, then throws away the old raw data.'],
            ['Archive node', 'Throws nothing away, not even old states.'],
            ['Light client', 'Asks others and checks only the evidence. Fits on a phone.'],
          ],
        },
      ],
      kind: 'choice',
      prompt: 'Which node checks all the history but throws away old raw data?',
      options: ['A pruned full node', 'A light client', 'An archive node', 'A wallet'],
      explain: 'Pruning saves space after validation. It still validates.',
    },
    {
      kind: 'choice',
      prompt: 'A block has your registration, but the website doesn’t show it. Likely cause?',
      options: [
        'The indexer is behind',
        'The block is fake',
        'Your signature expired',
        'Registration was never sent',
      ],
      explain: 'Check indexing lag or a stale connection first.',
    },
    {
      kind: 'choice',
      prompt: 'What does a light client need to trust that a record is included?',
      options: [
        'An inclusion proof and a block commitment it has reason to accept',
        'A screenshot from the app',
        'The full archive',
        'The producer’s private key',
      ],
      explain: 'Evidence, plus a history it has grounds to follow.',
    },
  ],
});
