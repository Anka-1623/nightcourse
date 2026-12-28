import { defineLesson } from '../types';

export default defineLesson({
  id: 1,
  title: 'From Paper Money to Bitcoin',
  summary: 'Bitcoin replaces one record keeper with a shared history anyone can check.',
  steps: [
    {
      learn: [
        {
          heading: 'What problem did Bitcoin want to solve?',
          body: [
            'When you pay by card, no money moves through the air. A bank changes two numbers in its books. That works well as long as you have a bank, and as long as it’s honest, open and lets you in.',
            'For a long time nobody knew how digital money could work without someone like that in the middle. A file can be copied, so what stops you from spending the same coin twice?',
            'Everything that comes later, Midnight included, builds on the answer to this question. So we start here.',
          ],
        },
      ],
      kind: 'read',
      heading: 'Cash settles itself',
      body: [
        'Hand over a $20 bill and it leaves your hands. No bank has to approve it.',
        'Paying someone far away needs records instead. Banks keep a ledger of who owes what.',
      ],
      art: String.raw`
 YOU                    STORE
 +---------+          +---------+
 |   $20   | -------> |  «$20»    |
 +---------+          +---------+
    gone                 paid`,
    },
    {
      kind: 'choice',
      prompt: 'Before Bitcoin, what did a remote payment still need?',
      options: [
        'The sender had to cover it, and an institution kept the records',
        'Nothing. Digital money was free to create',
        'A physical delivery of banknotes',
        'A miner',
      ],
      explain: 'Banks moved the value, but someone still had to cover the amount.',
    },
    {
      kind: 'read',
      heading: 'The double-spend problem',
      body: [
        'A digital instruction can be copied. You could sign two payments that use the same funds.',
        'A valid signature proves you approved a payment. It says nothing about whether the funds were already spent.',
      ],
      art: String.raw`
               +--> groceries
               |    signed, valid
 ONE OUTPUT ---+
               |
               +--> rent
                    signed, valid

      «only one can count»`,
    },
    {
      kind: 'choice',
      prompt: 'You sign two payments with the same funds. What happens?',
      options: [
        'Nodes accept only one in the history they follow',
        'Both go through',
        'Your bank cancels one',
        'Both are always rejected',
      ],
      explain: 'Both signatures can be valid, but the accepted history spends an output once.',
    },
    {
      kind: 'choice',
      prompt: 'What does Bitcoin use in place of one bank’s records?',
      options: [
        'A shared history that participants check independently',
        'A private list kept by miners',
        'The sender’s wallet balance',
        'A government database',
      ],
      explain: 'Full nodes each verify blocks and transactions for themselves.',
    },
    {
      learn: [
        {
          heading: 'Pay with whole pieces',
          body: [
            'Bitcoin doesn’t keep one balance for you. You own pieces of different sizes, and a piece is always spent whole.',
          ],
          toy: {
            id: 'coins',
            tasks: [
              {
                todo: 'Try to pay 60 with the pieces of 50 and 10.',
                why: '60 for the shop, but nothing for the fee.',
                needs: ['short'],
              },
              {
                todo: 'Pick pieces that are enough.',
                why: 'What’s left over comes back to you as a new piece. That’s your change.',
                needs: ['paid'],
              },
            ],
          },
        },
      ],
      kind: 'choice',
      prompt: 'You spend a 100,000 sat output: 60,000 to the store, 1,000 as fee. Your change?',
      options: ['39,000 sats', '40,000 sats', '41,000 sats', '100,000 sats'],
      explain: 'The whole output is used. The fee is whatever the new outputs leave over.',
      art: String.raw`
 IN               OUT
              +-> store   60,000
 100,000 -----+-> change  «??????»
              +-> fee      1,000`,
    },
    {
      kind: 'order',
      prompt: 'Follow the payment to the ledger',
      lines: [
        'Build the payment',
        'Sign and broadcast it',
        'Nodes check and relay it',
        'A miner includes it in a block',
        'Count confirmations',
      ],
      explain: 'Each block on top makes a reversal less likely.',
    },
  ],
});
