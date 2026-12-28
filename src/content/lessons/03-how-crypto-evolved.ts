import { defineLesson } from '../types';

export default defineLesson({
  id: 3,
  title: 'How Crypto Evolved',
  summary: 'Payments, then programs, then scale, then verifying with less public data.',
  steps: [
    {
      learn: [
        {
          heading: 'Why are there so many blockchains?',
          body: [
            'Bitcoin solved payments. Why didn’t that settle the matter? Because people then wanted more: programs, more room, less energy, more privacy.',
            'Each new idea answers a question that the ones before it left open. If you know the question, you don’t have to memorise the names.',
            'At the end of this line there’s a question you know from daily life: why does a shop need my whole ID if it only wants to know whether I’m old enough?',
          ],
        },
      ],
      kind: 'read',
      heading: 'Four ideas, one grocery shop',
      body: [
        'Think of generations as a way to sort ideas. The projects overlap.',
        'One shop meets each of them as its needs grow.',
      ],
      art: String.raw`
 1  BITCOIN     take a payment
 |
 2  ETHEREUM    run a program
 |
 3  CARDANO     rethink consensus
 |
 4  «MIDNIGHT»    prove, don't publish`,
    },
    {
      kind: 'choice',
      prompt: 'What was Bitcoin’s central question?',
      options: [
        'Can two people pay each other without one company keeping the record?',
        'Can we store photos forever?',
        'Can contracts lend money?',
        'Can we hide every payment?',
      ],
      explain: 'It lets participants check the shared record themselves.',
    },
    {
      kind: 'choice',
      prompt: 'A contract raises money for a delivery van. What can’t it confirm alone?',
      options: [
        'That the shop really bought the van',
        'How much was contributed',
        'Whether the deadline passed',
        'Whether the goal was met',
      ],
      explain: 'Real-world events need outside evidence.',
    },
    {
      kind: 'choice',
      prompt: 'What does proof of stake change?',
      options: [
        'How block producers are selected',
        'Whether nodes check blocks',
        'Whether fees exist',
        'Who owns the shop',
      ],
      explain: 'Nodes still validate every proposed block.',
    },
    {
      kind: 'read',
      heading: 'Prove the rule, keep the detail',
      body: [
        'The shop gives an age discount. A zero-knowledge proof can show that a trusted credential meets the rule.',
        'The full birth date never has to be public.',
      ],
      art: String.raw`
 birth date   ##########
 name         ##########
 address      ##########
 ----------------------------
 over 18?     «YES»`,
    },
    {
      learn: [
        {
          heading: 'Buy with a discount',
          body: ['The shop gives a discount to people over 18. You choose what it gets to see.'],
          toy: {
            id: 'door',
            tasks: [
              {
                todo: 'Go in with everything on show.',
                why: 'It works, but your name and address have nothing to do with a discount.',
                needs: ['much'],
              },
              {
                todo: 'Now get it with as little as possible.',
                why: 'The proof was enough. The rest stays with you.',
                needs: ['enough'],
              },
            ],
          },
        },
      ],
      kind: 'choice',
      prompt: 'What does the shop need to learn for the discount?',
      options: [
        'Only that the customer qualifies',
        'The full birth date',
        'A copy of the ID card',
        'The customer’s address',
      ],
      explain: 'The eligibility result is enough for the decision.',
    },
    {
      kind: 'choice',
      prompt: 'Does proof of stake alone make a network fast and cheap?',
      options: [
        'No. Capacity, demand and other rules matter too',
        'Yes, always',
        'Only on weekends',
        'Yes, if there is one validator',
      ],
      explain: 'Choosing producers is one piece of the design.',
    },
  ],
});
