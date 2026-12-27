import { defineLesson } from '../types';

export default defineLesson({
  id: 505,
  title: 'Send something',
  summary: 'A transaction is a signed instruction. It costs a fee, and there’s no undo.',
  steps: [
    {
      learn: [
        {
          heading: 'Why practise with play money first?',
          body: [
            'If you send money to the wrong bank account, you can call the bank. On a blockchain there’s nobody who could reverse a payment. That’s on purpose: if someone could undo yours, they could undo everyone’s.',
            'So the careful part happens before you sign, not after. Here you make the typical mistakes with play money, so that you don’t make them with real money.',
          ],
        },
      ],
      kind: 'read',
      heading: 'What is a transaction?',
      body: [
        'A transaction tells the network what to change: 30 from me to Ben. You sign it, and the network checks it and writes it down.',
        'The computers in the network do work for you, so there’s a small fee. It also keeps people from flooding the network with junk.',
      ],
      art: String.raw`
 +------------------------+
 |  from     you          |
 |  to       Ben          |
 |  amount   30           |
 |  fee      1            |
 |  signed   «9f3c21a7»     |
 +------------------------+
            |
            v
        the network`,
    },
    {
      learn: [
        {
          heading: 'Send a few coins',
          body: ['Practice money again. You start with 100, and every transaction costs 1.'],
          toy: {
            id: 'send',
            tasks: [
              {
                todo: 'Send 30 to Ben.',
                why: '31 left your account: 30 for Ben and 1 for the network.',
                needs: ['sent'],
              },
              {
                todo: 'Try to send more than you have.',
                why: 'The network does the sum and refuses. Nobody can spend what isn’t there.',
                needs: ['short'],
              },
            ],
          },
        },
      ],
      kind: 'choice',
      prompt: 'You have 100 and want to send 100. Why doesn’t it work?',
      options: [
        'Nothing is left for the fee',
        'Round numbers aren’t allowed',
        'You have to send at least 101',
        'Ben has to agree first',
      ],
      explain:
        'Always keep a little for fees. On Midnight they’re paid with DUST, and that has its own lesson.',
    },
    {
      learn: [
        {
          heading: 'The button that doesn’t exist',
          body: ['In a chat someone says: “Ben has a new address, use this one.”'],
          toy: {
            id: 'send',
            tasks: [
              {
                todo: 'Send something to the address from the chat.',
                why: 'The network did what you signed. It can’t know that this isn’t Ben.',
                needs: ['lost'],
              },
              {
                todo: 'Take it back.',
                why: 'Not possible. If an address changes, ask the person in another way first.',
                needs: ['undo'],
              },
            ],
          },
        },
      ],
      kind: 'choice',
      prompt: 'You sent coins to a wrong address. Who can bring them back?',
      options: [
        'Only the person who owns that address, if they want to',
        'The network’s support',
        'Your wallet app',
        'You, within 24 hours',
      ],
      explain: 'There’s no office you can call. So look twice before you sign.',
    },
    {
      kind: 'order',
      prompt: 'How do you send a large amount safely?',
      lines: [
        'Copy the address, don’t type it',
        'Compare the first and last characters',
        'Send a tiny amount first',
        'Ask if it arrived',
        'Send the rest',
      ],
      explain: 'The test costs one extra fee. That’s cheap.',
    },
    {
      kind: 'choice',
      prompt: 'Your wallet says “pending”. What does that mean?',
      options: [
        'It’s been sent but isn’t in a block yet',
        'It was refused',
        'The coins are lost',
        'You have to sign it again',
      ],
      explain: 'Wait a moment. If you send it again in a hurry, you may pay twice.',
    },
    {
      kind: 'sort',
      prompt: 'Who decides?',
      labels: ['You', 'The network'],
      items: [
        ['Who gets the coins', 0],
        ['Whether you have enough', 1],
        ['Whether to sign', 0],
        ['Whether the signature fits', 1],
      ],
      explain: 'The network checks the rules. Whether it’s a good idea is up to you.',
    },
  ],
});
