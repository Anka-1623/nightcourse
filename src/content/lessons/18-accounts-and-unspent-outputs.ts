import { defineLesson } from '../types';

export default defineLesson({
  id: 18,
  title: 'Accounts and unspent outputs',
  summary: 'Same balance, two ways of holding it.',
  steps: [
    {
      kind: 'read',
      heading: 'One number or many pieces',
      body: [
        'A club has 10 credits and sends 4. An account just changes the number.',
        'With outputs, it spends the 7 piece whole and gets 3 back.',
      ],
      art: String.raw`
 ACCOUNT    10  --->  6

 OUTPUTS   [7]  --->  [4] sent
                      [«3»] change
           [3]  --->  [3] untouched`,
    },
    {
      kind: 'choice',
      prompt: 'After sending 4, how much does the club hold in total?',
      options: ['6, in two outputs of 3', '3, in one output', '7, in one output', '10'],
      explain: '3 as change plus the 3 it never touched.',
    },
    {
      kind: 'choice',
      prompt: 'A club spends a 9-credit output to send 6, with no fee. Its change?',
      options: ['3 credits', '6 credits', '9 credits', '0'],
      explain: 'The output is spent whole. 9 − 6 comes back.',
    },
    {
      kind: 'choice',
      prompt: 'Two transactions can’t both succeed. Why might that be?',
      options: [
        'They use the same output or clash over shared state',
        'They were sent on the same day',
        'They have different fees',
        'They come from different wallets',
      ],
      explain: 'Independent outputs avoid some conflicts, not all.',
    },
    {
      kind: 'sort',
      prompt: 'Two separate questions',
      labels: ['How state is stored', 'What is disclosed'],
      items: [
        ['Account or UTXO?', 0],
        ['Is the amount visible?', 1],
        ['Can observers follow the spending links?', 1],
        ['Is there one shared counter?', 0],
      ],
      explain: 'A UTXO can be fully public or shielded.',
    },
  ],
});
