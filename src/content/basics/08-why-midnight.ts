import { defineLesson } from '../types';

export default defineLesson({
  id: 508,
  title: 'Why Midnight?',
  summary: 'Most chains show everything. Midnight lets you prove something and keep the rest.',
  steps: [
    {
      learn: [
        {
          heading: 'The flip side of a public list',
          body: [
            'So far it was good that everyone can check the list. But would you want your neighbours to see your salary, your rent and what you buy at the pharmacy? On most blockchains that’s close to normal.',
            'Companies have the same problem: their competitors could read what they pay and to whom. So many useful things never get built on a blockchain.',
            'Midnight tries to solve exactly this: others can check that something is right, without seeing your data. How that works is what the rest of the course is about.',
          ],
        },
      ],
      kind: 'read',
      heading: 'A list that everyone reads',
      body: [
        'Everyone has a copy of the notebook, so everyone can read it. Whoever knows your address sees what you have and whom you pay.',
        'Midnight is a blockchain for things that are nobody’s business. It checks that a rule was followed without seeing your data.',
      ],
      art: String.raw`
 MOST CHAINS
   Ana > pharmacy   45
   Ana > landlord  900
   everyone reads along

 MIDNIGHT
   ########  «rule followed»
   ########  «rule followed»`,
    },
    {
      learn: [
        {
          heading: 'At the door',
          body: [
            'You decide what the door gets to see. Everything is on show at first, like with an ID card.',
          ],
          toy: {
            id: 'door',
            tasks: [
              {
                todo: 'Go to the door like this.',
                why: 'You’re in. The door now also knows your name and where you live.',
                needs: ['much'],
              },
              {
                todo: 'Get in and show as little as you can.',
                why: 'Only a proof. That’s the idea behind Midnight.',
                needs: ['enough'],
              },
            ],
          },
        },
      ],
      kind: 'choice',
      prompt: 'The door only needs to know if you’re over 18. What’s the best thing to show?',
      options: [
        'A proof that says “yes” and nothing else',
        'Your ID card, front and back',
        'Your birth date',
        'A selfie',
      ],
      explain: 'That’s called a zero-knowledge proof: it convinces, and it reveals nothing else.',
    },
    {
      learn: [
        {
          heading: 'Ask a real contract',
          body: [
            'Ana’s balance stays on Ana’s device. You only get to ask whether it’s larger than n.',
          ],
          run: {
            bench: 'balance',
            tasks: [
              {
                todo: 'Ask with n = 20.',
                why: '“yes”, and the balance is still hidden behind ######.',
                needs: [{ circuit: 'balanceExceeds', args: { n: 20 } }],
              },
            ],
          },
        },
      ],
      kind: 'choice',
      prompt: 'An app asks: “Is Ana’s balance above 20?” What does it find out on Midnight?',
      options: ['Only yes or no', 'The exact balance', 'All of Ana’s payments', 'Nothing at all'],
      explain: 'If the app’s contract is built that way. The developer decides what gets out.',
    },
    {
      kind: 'sort',
      prompt: 'What should everyone see?',
      labels: ['Everyone may see it', 'Better private'],
      items: [
        ['The rules of a contract', 0],
        ['Your salary', 1],
        ['How many votes were cast', 0],
        ['Whom you voted for', 1],
      ],
      explain: 'Midnight doesn’t hide everything. It lets you choose, line by line.',
    },
    {
      kind: 'choice',
      prompt: 'Midnight has NIGHT and DUST. What’s the difference?',
      options: [
        'You hold NIGHT, and it makes DUST, which pays the fees',
        'DUST is old NIGHT',
        'NIGHT works only after dark',
        'They’re two names for the same thing',
      ],
      explain: 'Like a battery that charges itself. There’s more at 22:00.',
    },
    {
      kind: 'choice',
      prompt: 'You know the basics now. What’s the best next step?',
      options: [
        'Go on learning, and try things on a test network with free tokens',
        'Put in all your savings',
        'Send your words to a teacher',
        'Trust everyone who writes to you',
      ],
      explain: 'On a test network mistakes cost nothing. You’ll find out how at “At dawn”.',
    },
  ],
});
