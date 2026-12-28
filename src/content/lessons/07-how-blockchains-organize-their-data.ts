import { defineLesson } from '../types';

export default defineLesson({
  id: 7,
  title: 'How blockchains organize their data',
  summary: 'A Merkle proof shows inclusion under a root, and nothing more.',
  steps: [
    {
      learn: [
        {
          heading: 'How does a phone check a huge list?',
          body: [
            'A blockchain keeps growing, and nobody wants to download all of it just to look up a single payment. But if you only ask someone, you have to believe them again.',
            'What’s needed is a small piece of evidence: a few lines that show that an entry really is in the big list. That’s what a Merkle tree does.',
            'Remember the picture. On Midnight it comes back when you prove that you’re on a list without saying who you are.',
          ],
        },
      ],
      kind: 'read',
      heading: 'Many records, one root',
      body: [
        'Hash each record, then hash the pairs together until one value is left.',
        'To prove B is inside, you need only A’s hash, the C–D hash and a root you trust.',
      ],
      art: String.raw`
            ROOT
           /    \
        H(AB)   «H(CD)»
        /   \    /   \
      «H(A)» H(B) H(C) H(D)
       |    |    |    |
       A    B    C    D`,
    },
    {
      learn: [
        {
          heading: 'Shake the tree',
          body: [
            'Four entries at the bottom, one hash at the top. Change something below and see how far it gets.',
          ],
          toy: {
            id: 'tree',
            tasks: [
              {
                todo: 'Change Ana’s entry.',
                why: 'Three hashes changed: the leaf, the one above it and the root. The right half stayed as it was.',
                needs: ['left'],
              },
              {
                todo: 'Now change Cem’s or Eda’s.',
                why: 'The other half this time, and the root again. So one hash is enough to watch over all of them.',
                needs: ['right'],
              },
            ],
          },
        },
      ],
      kind: 'choice',
      prompt: 'What does a valid Merkle proof establish?',
      options: [
        'The record is included under that root',
        'Every record in the block is valid',
        'The block is final',
        'Who wrote the record',
      ],
      explain: 'Whether that block is part of the accepted history is a separate check.',
    },
    {
      kind: 'read',
      heading: 'Two ways to track 10 units',
      body: [
        'Send 6 with a fee of 1. UTXO spends a whole output and makes new ones. Accounts adjust balances.',
      ],
      art: String.raw`
 UTXO
 [10] --> [6] recipient
      --> [«3»] change
          (1) fee

 ACCOUNT
 sender     10 - 7 = «3»
 recipient  +6`,
    },
    {
      kind: 'choice',
      prompt: 'You hold a 12-unit output, send 7 and pay a fee of 1. Your change?',
      options: ['4 units', '5 units', '6 units', '12 units'],
      explain: '12 − 7 − 1 = 4.',
    },
    {
      kind: 'choice',
      prompt: 'Two nodes show different pending transactions. Why?',
      options: [
        'Each node keeps its own mempool',
        'One of them was hacked',
        'The chain has split forever',
        'Pending means final',
      ],
      explain: 'Transactions arrive at different times, and relay rules differ.',
    },
    {
      kind: 'sort',
      prompt: 'History or state?',
      labels: ['History', 'State'],
      items: [
        ['Alice sent the item to Bob on Friday', 0],
        ['Bob holds the item now', 1],
        ['Three seats remain', 1],
        ['A seat was booked at noon', 0],
      ],
      explain: 'History is how it changed. State is what is true now.',
    },
  ],
});
