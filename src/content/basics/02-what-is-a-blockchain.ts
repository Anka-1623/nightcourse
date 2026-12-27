import { defineLesson } from '../types';

export default defineLesson({
  id: 502,
  title: 'What is a blockchain?',
  summary: 'A notebook with many copies, where every page seals the one before.',
  steps: [
    {
      learn: [
        {
          heading: 'The problem: whose copy is right?',
          body: [
            'In the last lesson many computers kept one list together. That raises a question: if everyone has a copy, what stops somebody from changing an old line in their own favour?',
            'You can’t simply ask the boss which copy is right, because there is none. The list itself has to show when somebody has changed it.',
            'That’s what a blockchain is built for. In a moment you’ll try to cheat yourself and see where it fails.',
          ],
        },
      ],
      kind: 'read',
      heading: 'A notebook for everyone',
      body: [
        'Think of a notebook in which a village writes down who gave what to whom. Everybody has a copy, and a new page only counts if it follows the rules.',
        'A page is called a block. Each block is tied to the one before it, and that makes a chain.',
      ],
      art: String.raw`
 [page 1]--[page 2]--[«page 3»]
     ^         ^
     |         |
     +-- tied --+

 Ana’s copy   the same
 Ben’s copy   the same
 Cem’s copy   the same`,
    },
    {
      learn: [
        {
          heading: 'A fingerprint for text',
          body: [
            'A hash turns any text into 64 characters. Try it. This is the real calculation, SHA-256.',
          ],
          toy: {
            id: 'hash',
            tasks: [
              {
                todo: 'Change a single letter.',
                why: 'Everything looks different, not just one place. So you can’t miss a change.',
                needs: ['other'],
              },
              {
                todo: 'Now write Hello again.',
                why: 'The same hash as at the start. The same text always has the same fingerprint.',
                needs: ['same'],
              },
            ],
          },
        },
      ],
      kind: 'choice',
      prompt: 'What ties a block to the one before it?',
      options: [
        'The fingerprint of the earlier block',
        'The date on it',
        'The signature of a company',
        'Nothing, they are just sorted',
      ],
      explain:
        'The fingerprint is called a hash. If a block changes, its hash changes, and the next block no longer fits.',
    },
    {
      learn: [
        {
          heading: 'Try to cheat',
          body: ['Here is your copy with three blocks. Give yourself more in the first one.'],
          toy: {
            id: 'chain',
            tasks: [
              {
                todo: 'Change the amount in block 1.',
                why: 'Block 1 has a new hash. Block 2 still names the old one, so the chain is broken.',
                needs: ['broken'],
              },
              {
                todo: 'Repair the links until it fits again.',
                why: 'Your copy fits again, but it ends in a different hash from everyone else’s. Now they all see it.',
                needs: ['mended'],
              },
            ],
          },
        },
      ],
      kind: 'choice',
      prompt: 'You change an old payment in your own copy. What do the others do?',
      options: [
        'They keep theirs, because yours doesn’t fit',
        'They take over your change',
        'The whole network stops',
        'They have to pay you',
      ],
      explain: 'You can write whatever you want into your own notebook. Nobody has to believe it.',
    },
    {
      kind: 'choice',
      prompt: 'Who is the boss of a blockchain?',
      options: [
        'Nobody alone. Everyone checks the same rules',
        'The person who invented it',
        'The richest user',
        'The government of the biggest country',
      ],
      explain:
        'There are differences: on some chains many people make blocks, on others only a few. It’s worth asking.',
    },
    {
      kind: 'order',
      prompt: 'How does a payment get into the chain?',
      lines: [
        'You sign the payment',
        'Other computers check it',
        'It goes into a block',
        'More blocks follow on top',
      ],
      explain: 'The more blocks lie on top, the harder it is to change.',
    },
    {
      kind: 'sort',
      prompt: 'Does it need a blockchain?',
      labels: ['Good fit', 'Better without'],
      items: [
        ['Shops that don’t trust each other share one list', 0],
        ['Your private diary', 1],
        ['Tickets that nobody may sell twice', 0],
        ['Tonight’s shopping list', 1],
      ],
      explain:
        'It helps when people who don’t trust each other need the same truth. Otherwise a simple list is better.',
    },
  ],
});
