import { defineLesson } from '../types';

export default defineLesson({
  id: 501,
  title: 'What is crypto?',
  summary: 'Money and other things on a list that nobody owns alone.',
  steps: [
    {
      learn: [
        {
          heading: 'Why start with this?',
          body: [
            'When you pay by card, you trust a bank to keep the right number next to your name. That works well most of the time. But the bank can block a payment, make a mistake or close, and not everybody in the world can open an account.',
            'So people asked: can we keep such a list together, without one company in charge? Crypto is one answer to that question.',
            'This lesson shows what you really own when you own a coin, and what can go wrong. You need both before you put in a single cent.',
          ],
        },
      ],
      kind: 'read',
      heading: 'Money is already a list',
      body: [
        'The money in your bank account isn’t in a drawer. It’s a number in the bank’s list, and the bank decides what goes in.',
        'Crypto is also a list. But thousands of computers around the world keep it together, and no single one of them is in charge.',
      ],
      art: String.raw`
 BANK
   one list, «one owner»

 CRYPTO
   [list]  [list]  [list]
   [list]  [list]  [list]
   the same list, «many keepers»`,
    },
    {
      kind: 'choice',
      prompt: 'You own one coin. What do you really have?',
      options: [
        'An entry in the shared list that only you can move',
        'A file on your phone',
        'A metal coin in a vault',
        'A promise from a bank',
      ],
      explain: 'The coin never leaves the list. What you hold is the right to move it.',
    },
    {
      learn: [
        {
          heading: 'Try it with play money',
          body: [
            'You have 100 and an invented coin. Watch what your 100 are worth from day to day.',
          ],
          toy: {
            id: 'price',
            tasks: [
              {
                todo: 'Buy coins with everything you have.',
                why: 'Your money is now coins. From here on you depend on the price.',
                needs: ['bought'],
              },
              {
                todo: 'Go on to the next day.',
                why: 'Up! Many people buy more at this point.',
                needs: ['up'],
              },
              {
                todo: 'And one more day.',
                why: 'Now it’s less than you started with. That can happen in a single day, so never put in money you need.',
                needs: ['down'],
              },
            ],
          },
        },
      ],
      kind: 'choice',
      prompt: 'On Monday your coins are worth 100, on Thursday 60. What happened?',
      options: [
        'People are now paying less for them',
        'Somebody took 40 of your coins',
        'The network charged a fee',
        'Your wallet is broken',
      ],
      explain:
        'You still have every coin. The price is only what others are paying right now, and nobody guarantees it.',
    },
    {
      kind: 'sort',
      prompt: 'True or not?',
      labels: ['True', 'Not true'],
      items: [
        ['Nobody guarantees what a coin is worth', 0],
        ['You need a bank account to receive one', 1],
        ['You can own a small part of a coin', 0],
        ['If you lose your key, support gives you a new one', 1],
      ],
      explain: 'There’s no support that can open your coins. That’s the price of having no boss.',
    },
    {
      kind: 'choice',
      prompt: 'Someone writes: “Send me 1 coin and get 2 back.” What is it?',
      options: [
        'A scam, every single time',
        'A discount for new users',
        'How mining works',
        'Fine, if the name is well known',
      ],
      explain:
        'Nobody doubles your money. Well-known names and faces are used for this all the time.',
    },
    {
      kind: 'choice',
      prompt: 'What can you do with it besides paying?',
      options: [
        'Run programs and keep records that nobody can secretly change',
        'Make your internet faster',
        'Get deleted photos back',
        'Nothing at all',
      ],
      explain: 'Tickets, votes, memberships: that’s what this course is about.',
    },
  ],
});
