import { defineLesson } from '../types';

export default defineLesson({
  id: 205,
  title: 'Who can see you?',
  summary: 'Your wallet has helpers. Know what each of them gets to see.',
  docs: 'https://docs.midnight.network/guides/security-best-practices',
  steps: [
    {
      learn: [
        {
          heading: 'Private from whom?',
          body: [
            '“Midnight protects your data” is true, but it’s only half the sentence. The other half is: from whom?',
            'A wallet doesn’t do everything alone. One program makes the proofs, another one searches for your coins. To do their work, they have to see something of yours, before anything is hidden on the chain.',
            'So the question isn’t only what’s on the chain, but also who runs these helpers.',
          ],
        },
      ],
      kind: 'read',
      heading: 'Three helpers, three views',
      body: [
        'The proof server makes your proofs, so it sees your private data. It belongs on your own machine.',
        'An indexer searches the chain for your shielded coins. For that it needs your viewing key. A node only sees what is public.',
      ],
      art: String.raw`
 helper          sees

 proof server    «your secrets»
 indexer         your history,
                 with the key
 node            public data`,
    },
    {
      learn: [
        {
          heading: 'What a proof server gets',
          body: [
            'Seal a bid and then look at the box on the right. All of that goes into the proof, so whoever makes the proof sees it.',
          ],
          run: {
            bench: 'commitment',
            circuits: ['commitBid'],
            tasks: [
              {
                todo: 'Seal 40 as Ana.',
                why: 'The chain sees a hash. The proof server sees the bid and the salt.',
                needs: [{ circuit: 'commitBid', who: 0, args: { bid: 40 } }],
              },
            ],
          },
        },
      ],
      kind: 'choice',
      prompt: 'A stranger offers a fast, free proof server. What would they see?',
      options: [
        'The private data behind your proofs',
        'Only the finished proofs',
        'Only your public address',
        'Nothing, proofs hide everything',
      ],
      explain: 'A proof hides your data from the chain, not from the machine that makes it.',
    },
    {
      kind: 'sort',
      prompt: 'Your accountant has your viewing key. What’s possible?',
      labels: ['Possible', 'Impossible'],
      items: [
        ['Seeing the shielded coins you receive', 0],
        ['Spending your coins', 1],
        ['Signing for you', 1],
        ['Reading older payments too', 0],
      ],
      explain: 'A viewing key opens the books, not the safe.',
    },
    {
      kind: 'choice',
      prompt: 'You change accountants. Can you cancel the old viewing key?',
      options: [
        'No, it belongs to your seed and keeps working',
        'Yes, in the wallet settings',
        'It expires after a year',
        'Yes, by paying a fee',
      ],
      explain: 'Share it only with someone who may see everything, from the first day on.',
    },
    {
      kind: 'choice',
      prompt: 'You connect to an indexer someone else runs. What are you trusting them with?',
      options: ['Your shielded history', 'Your seed', 'Your NIGHT', 'The rules of the network'],
      explain: 'They can read it, but they can’t spend from it.',
    },
  ],
});
