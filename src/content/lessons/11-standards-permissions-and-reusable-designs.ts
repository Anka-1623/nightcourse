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
