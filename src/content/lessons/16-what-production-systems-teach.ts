import { defineLesson } from '../types';

export default defineLesson({
  id: 16,
  title: 'What production systems teach',
  summary: 'Real projects use proofs for privacy, identity, scale and history.',
  steps: [
    {
      learn: [
        {
          heading: 'Is anyone really using this?',
          body: [
            'After four lessons of theory that’s a fair question. The answer is yes, and for quite different things: hidden payments, identity, more transactions in less space.',
            'It’s worth looking at others before you build. You see what works, and you notice that “uses zero-knowledge proofs” doesn’t yet say what’s private.',
            'Afterwards you’ll also find it easier to say what’s special about Midnight.',
          ],
        },
      ],
      kind: 'read',
      heading: 'Same tool, different jobs',
      body: ['These systems all use proofs. What each one proves is different.'],
      art: String.raw`
 Zcash        shielded payments
 Privado ID   credentials
 ZKsync       scaling
 Starknet     scaling
 Mina         recursive proofs`,
    },
    {
      learn: [
        {
          heading: 'Five projects in one line each',
          body: ['You don’t have to know them in detail. Remember what each one uses proofs for.'],
          notes: [
            ['Zcash', 'Payments whose sender, receiver and amount can stay hidden.'],
            ['Privado ID', 'Show that something about you is true without showing the document.'],
            ['ZKsync, Starknet', 'Squeeze many transactions into one proof to save space.'],
            [
              'Mina',
              'A proof that includes the proof before it, and so on. The chain stays small.',
            ],
          ],
        },
      ],
      kind: 'sort',
      prompt: 'What is it known for here?',
      labels: ['Payments', 'Credentials', 'Scaling', 'Recursion'],
      items: [
        ['Zcash', 0],
        ['Privado ID', 1],
        ['Starknet', 2],
        ['Mina', 3],
      ],
      explain: 'Match the example to the job, not the buzzword.',
    },
    {
      kind: 'choice',
      prompt: 'You want to verify a big batch of transactions cheaply. Closest example?',
      options: ['ZKsync or Starknet', 'Privado ID', 'Tornado Cash', 'A paper receipt'],
      explain: 'Validity proofs let a verifier check a claimed batch.',
    },
    {
      kind: 'choice',
      prompt: 'A compact proof covers the whole history. Do you have all the data?',
      options: [
        'No. Ask what it commits to and where the data can be fetched',
        'Yes, it’s inside the proof',
        'Yes, proofs store everything',
        'Only if it’s recursive',
      ],
      explain: 'Proving history and storing it are different.',
      art: String.raw`
 [tx][tx][tx][tx][tx][tx]
            |
            v
        «[proof]»

 small enough to check,
 not a copy of the data`,
    },
  ],
});
