import { defineLesson } from '../types';

export default defineLesson({
  id: 4,
  title: 'Trust, Verification, and Blockchain History',
  summary: 'Trustless means you can check it yourself. It doesn’t mean nothing can fail.',
  steps: [
    {
      learn: [
        {
          heading: '“Trustless” sounds better than it is',
          body: [
            'You’ll often read that blockchains need no trust. If you take that literally, you’ll be careless in the wrong places.',
            'It’s true that you can check the record yourself. But you still rely on your wallet, on the server it asks, and on the people who wrote the software.',
            'After this lesson you can take the big word apart: what can I really check here, and whom do I still have to believe?',
          ],
        },
      ],
      kind: 'read',
      heading: 'Ten servers can be one operator',
      body: [
        'Blocks, verification and apps can each be run by different people. Counting machines doesn’t tell you who controls them.',
      ],
      art: String.raw`
 [s][s][s][s][s]
 [s][s][s][s][s]
        |
        v
  «one operator»`,
    },
    {
      kind: 'read',
      heading: 'History is linked by hashes',
      body: [
        'Each block refers to the one before it. Change an old entry and every later reference stops matching.',
      ],
      art: String.raw`
 [ #1 ]<---[ #2 ]<---[ #3 ]
   a7f       c02       9be

 edit #1

 [«#1*»]  X  [ #2 ]<---[ #3 ]
   e41       expects a7f`,
    },
    {
      learn: [
        {
          heading: 'Rewrite history',
          body: ['This is your own copy of a chain with three blocks. Try to change the past.'],
          toy: {
            id: 'chain',
            tasks: [
              {
                todo: 'Change block 1.',
                why: 'The next block still names the old hash. The break is visible at once.',
                needs: ['broken'],
              },
              {
                todo: 'Repair every link after it.',
                why: 'Your copy is whole again, but the last hash differs from everyone else’s. On a real chain, each repair would cost work or stake as well.',
                needs: ['mended'],
              },
            ],
          },
        },
      ],
      kind: 'choice',
      prompt: 'A block breaks a protocol rule. What stops it?',
      options: [
        'Validation rejects it',
        'Consensus votes it in',
        'The wallet hides it',
        'A later block repairs it',
      ],
      explain: 'A rule violation never gets as far as choosing a history.',
    },
    {
      kind: 'choice',
      prompt: 'Two valid histories compete. What decides?',
      options: [
        'Consensus and chain selection',
        'The first wallet to open',
        'Encryption',
        'The indexer',
      ],
      explain: 'Both follow the rules, so participants need a way to pick one.',
    },
    {
      kind: 'choice',
      prompt:
        'A wallet’s only provider goes offline, but the chain keeps going. Why can’t you see your funds?',
      options: [
        'The provider is a separate dependency',
        'The chain deleted them',
        'Your key expired',
        'Consensus failed',
      ],
      explain: 'Producing blocks and serving a wallet are different jobs.',
    },
    {
      kind: 'sort',
      prompt: 'What does “trustless” promise?',
      labels: ['Promised', 'Not promised'],
      items: [
        ['You can check the record yourself', 0],
        ['Apps never go offline', 1],
        ['Software has no bugs', 1],
        ['No need to rely on one operator’s report', 0],
      ],
      explain: 'Verification still depends on sound software and assumptions.',
    },
  ],
});
