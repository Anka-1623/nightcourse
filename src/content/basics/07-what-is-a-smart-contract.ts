import { defineLesson } from '../types';

export default defineLesson({
  id: 507,
  title: 'What is a smart contract?',
  summary: 'A program on the chain that follows its rules, no matter who’s asking.',
  steps: [
    {
      learn: [
        {
          heading: 'Who makes sure that the rules are kept?',
          body: [
            'Think of a concert with 100 seats. You have to trust the organiser not to sell 120 tickets. If they do it anyway, you only notice at the door.',
            'A blockchain can store more than who has how many coins. It can also store the rule “100 seats and no more”, and refuse everything that breaks it. Then the rule holds even if the organiser would like to break it.',
            'Such a rule is called a smart contract. All of this course’s later lessons build on it.',
          ],
        },
      ],
      kind: 'read',
      heading: 'A vending machine',
      body: [
        'Put in a coin, press a button, get a drink. No seller, no discussion: the machine does what it was built for.',
        'A smart contract is such a machine on a blockchain. Its rules are code, everyone can read them, and the network makes sure they’re kept.',
      ],
      art: String.raw`
 +----------------------+
 |  TICKET MACHINE      |
 |                      |
 |  rule 1  2 seats     |
 |  rule 2  no refunds  |
 |                      |
 |  «[ BUY ]»             |
 +----------------------+
   runs on every computer
   in the network`,
    },
    {
      learn: [
        {
          heading: 'Use a real one',
          body: [
            'This is a real Midnight contract, running in your browser. It sells two seats. capacity is the limit, sold counts.',
          ],
          run: {
            bench: 'event',
            tasks: [
              {
                todo: 'Buy a ticket as Ana, then one as Ben.',
                why: 'sold went up twice. The contract did that, not a person.',
                needs: [
                  { circuit: 'buy', who: 0 },
                  { circuit: 'buy', who: 1 },
                ],
              },
              {
                todo: 'Now try it as Cem.',
                why: '“Sold out.” You can press as often as you like, the rule stays.',
                needs: [{ circuit: 'buy', who: 2, refused: 'Sold out' }],
              },
            ],
          },
        },
      ],
      kind: 'choice',
      prompt:
        'The two seats are sold. Cem offers the organiser money for a third. What does the contract do?',
      options: [
        'It refuses. It doesn’t know exceptions',
        'It asks the organiser',
        'It adds a seat',
        'It sells one of the old tickets again',
      ],
      explain: 'That’s the point: nobody has to trust the organiser, only the code.',
    },
    {
      kind: 'choice',
      prompt: 'Is a smart contract something you sign at a lawyer’s?',
      options: [
        'No. It’s a program, the name is just unlucky',
        'Yes, only shorter',
        'Yes, but in English',
        'Only if it’s printed',
      ],
      explain: 'It isn’t smart either: it does what’s written, even if that was a mistake.',
    },
    {
      kind: 'sort',
      prompt: 'Can the contract know this by itself?',
      labels: ['Yes', 'Someone has to tell it'],
      items: [
        ['How many tickets are sold', 0],
        ['Whether it’s raining at the venue', 1],
        ['Who may open the lock', 0],
        ['Whether the parcel has arrived', 1],
      ],
      explain: 'It only sees what’s on the chain. For anything else it has to believe somebody.',
    },
    {
      kind: 'choice',
      prompt: 'A contract has a mistake in its code. What happens?',
      options: [
        'It does exactly what the mistake says',
        'The network corrects it',
        'It stops by itself',
        'Nothing, mistakes are impossible',
      ],
      explain: 'And often it can’t be changed later. That’s why people test and review so much.',
    },
    {
      learn: [
        {
          heading: 'A look inside',
          body: [
            'You don’t have to be able to write this yet. Just see how close it is to the rule in your head.',
          ],
          code: 'export circuit buy(): [] {\n  assert(sold.lessThan(capacity), "Sold out");\n  sold.increment(1);\n}',
          notes: [
            ['buy', 'The button.'],
            ['assert(…)', 'The rule: go on only if fewer are sold than there are seats.'],
            ['"Sold out"', 'What you hear if not.'],
            ['sold.increment(1)', 'The change.'],
          ],
        },
      ],
      kind: 'choice',
      prompt: 'What does this line do?',
      code: '  sold.increment(1);',
      options: [
        'It counts one ticket more',
        'It deletes a ticket',
        'It sends an email',
        'It closes the contract',
      ],
      explain: 'You just read your first line of Compact, Midnight’s language for contracts.',
    },
  ],
});
