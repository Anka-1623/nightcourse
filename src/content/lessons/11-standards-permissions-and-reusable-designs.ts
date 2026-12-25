import { defineLesson } from '../types';

export default defineLesson({
  id: 11,
  title: 'Standards, permissions, and reusable designs',
  summary: 'Standards let apps talk. Patterns solve problems you will meet again.',
  steps: [
    {
      kind: 'read',
      heading: 'Three token shapes',
      body: ['A standard fixes how apps ask for things, so any wallet can understand your token.'],
      art: String.raw`
 ERC-20    (o)(o)(o)(o)
           all the same

 ERC-721   [#1] [#2] [#3]
           each unique

 ERC-1155  (o)(o) + [#1]
           «both, one contract»`,
    },
    {
      kind: 'sort',
      prompt: 'Pick the standard',
      labels: ['ERC-20', 'ERC-721', 'ERC-1155'],
      items: [
        ['Rewards points', 0],
        ['Numbered workshop passes', 1],
        ['General admission and numbered passes together', 2],
      ],
      explain: 'Interchangeable, unique, or a mix.',
    },
    {
      kind: 'choice',
      prompt: 'One contract for general tickets and numbered passes?',
      options: ['ERC-1155', 'ERC-20', 'ERC-721', 'None can do it'],
      explain: 'It handles several token types in one place.',
    },
    {
      learn: [
        {
          heading: 'Who holds the stamp?',
          body: ['Only the owner may make new tokens in this contract. Ana is the owner.'],
          run: {
            bench: 'token',
            tasks: [
              {
                todo: 'Make tokens as Ben.',
                why: 'Refused. Good, but think further: if Ana’s one key gets stolen, everything is open.',
                needs: [{ circuit: 'mint', who: 1, refused: 'Only the owner' }],
              },
              {
                todo: 'Make them as Ana.',
                why: 'One key for everything is simple and risky. That’s why bigger projects have several roles.',
                needs: [{ circuit: 'mint', who: 0 }],
              },
            ],
          },
        },
      ],
      kind: 'choice',
      prompt: 'Why give staff separate roles instead of one admin key?',
      options: [
        'They can fix a problem without gaining unrelated powers',
        'It looks more professional',
        'It makes tokens unique',
        'It removes the need for tests',
      ],
      explain: 'Limited roles limit the damage of a mistake.',
    },
    {
      learn: [
        {
          heading: 'Send to all, or let them come?',
          body: [
            'A payout to a hundred people in one go is only as strong as its weakest receiver.',
          ],
          art: String.raw`
 SEND TO ALL
   1 ok  2 ok  3 «fails»
   everyone waits

 LET THEM CLAIM
   1 ok  2 ok  3 «fails»  4 ok
   only 3 has to try again`,
        },
      ],
      kind: 'choice',
      prompt: 'Payouts: why let each person claim instead of sending to everyone?',
      options: [
        'One failed payout doesn’t block the others',
        'It hides the amounts',
        'It avoids all fees',
        'It needs no contract',
      ],
      explain: 'The pull pattern isolates failures.',
      art: String.raw`
 PUSH   A ok  B FAIL  C ...stuck

 PULL   A claims   ok
        B claims   FAIL
        C claims   «ok»`,
    },
  ],
});
