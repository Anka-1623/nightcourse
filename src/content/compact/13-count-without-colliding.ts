import { defineLesson } from '../types';

export default defineLesson({
  id: 113,
  title: 'Count without colliding',
  summary: 'Reading a value ties your proof to it. A Counter adds without reading.',
  docs: 'https://docs.midnight.network/compact/reference/compact-reference',
  steps: [
    {
      learn: [
        {
          heading: 'It works alone, and fails with a crowd',
          body: [
            'You test your contract, and everything works. Then a hundred people come at once, and most of them get an error. The code is the same, so what’s different?',
            'Making a proof takes time, and meanwhile the ledger moves on. If your proof says “the number was 27” and it’s now 28, the network has to reject it.',
            'You don’t notice this when you test on your own. So here you’ll cause such a collision on purpose, and then change one word so that it can’t happen.',
          ],
        },
      ],
      kind: 'read',
      heading: 'Two people, one number',
      body: [
        'This line reads the number, adds one and writes it back. Your proof is now tied to the number you read.',
        'If somebody else gets there first, that number is out of date and the network rejects your transaction.',
      ],
      code: '  visits = visits + 1 as Uint<64>;',
      art: String.raw`
 visits = 27

 Ana   reads 27   writes 28   ok
 Bo    reads «27»   writes 28   «X»

 visits = 28`,
    },
    {
      learn: [
        {
          heading: 'Let them collide',
          body: ['This contract counts visitors with an ordinary number.'],
          run: {
            bench: 'visits',
            race: true,
            tasks: [
              {
                todo: 'Send Ana and Ben at the same moment.',
                why: 'Both proofs said “I read 0”. When Ben’s arrived, the ledger already said 1. Two visitors, and one was counted.',
                needs: [{ circuit: 'visit', who: 1, refused: 'late' }],
              },
            ],
          },
        },
        {
          heading: 'What the proof is tied to',
          body: [
            'Read the line from right to left: take the number, add one, write the result. The proof says exactly that, including the number it took.',
          ],
          code: '  visits = «visits» + 1 as Uint<64>;',
          notes: [
            ['visits + 1', 'Reads the current value. From here on it has to stay the same.'],
            ['as Uint<64>', 'After adding, you say again which type you want.'],
          ],
        },
      ],
      kind: 'choice',
      prompt: 'Ana and Bo both read 27. Ana’s transaction lands first. What happens to Bo’s?',
      options: [
        'It’s rejected, because the number isn’t 27 any more',
        'It makes the number 29',
        'It overwrites Ana’s visit',
        'It waits for the next day',
      ],
      explain: 'Bo proved something about 27. The ledger now says 28.',
    },
    {
      learn: [
        {
          heading: 'Ask for one more',
          body: [
            'increment doesn’t say “the new value is 28”. It says “one more”. That’s right no matter what the number is by then.',
          ],
          code: '  visits.increment(1);',
        },
        {
          heading: 'The same rush, with a Counter',
          body: ['Only the type of visits is different here.'],
          run: {
            bench: 'visits-counter',
            race: true,
            tasks: [
              {
                todo: 'Send both at the same moment again.',
                why: 'Both got through, and visits is 2. Nobody had to wait.',
                needs: [
                  { circuit: 'visit', who: 0 },
                  { circuit: 'visit', who: 1 },
                ],
              },
            ],
          },
        },
      ],
      kind: 'choice',
      prompt: 'Here two people can go at the same time. Why?',
      code: '  round.increment(1);',
      options: [
        'It asks for one more without reading the number',
        'It locks the number for everyone else',
        'It runs outside the proof',
        'It picks a random number',
      ],
      explain: 'A Counter only gets the request “add one”, and that is right for any number.',
    },
    {
      kind: 'sort',
      prompt: 'Is the proof tied to the current value?',
      labels: ['Tied', 'Free'],
      items: [
        ['visits = visits + 1', 0],
        ['round.increment(1)', 1],
        ['Checking that the value is 27', 0],
        ['round += 1 on a Counter', 1],
      ],
      explain: 'On a Counter, += is a short way to write increment.',
    },
    {
      learn: [
        {
          heading: 'If it happens anyway',
          body: [
            'Some rules have to look at the current value, like “is there a seat left?”. Then two people can still collide.',
            'That’s no disaster. The proof was right when it was made, it’s just out of date.',
          ],
        },
      ],
      kind: 'choice',
      prompt: 'Bo’s transaction was rejected. What should the app do?',
      options: [
        'Read the new number and make a new proof',
        'Send the same proof again',
        'Give Bo a new wallet',
        'Raise the fee',
      ],
      explain: 'The old proof is about the old number, so sending it again won’t help.',
    },
    {
      kind: 'choice',
      prompt: 'increment() takes a Uint<16>. What’s the most it adds in one call?',
      options: ['65,535', '16', '255', 'As much as you like'],
      explain: '16 bits go from 0 to 65,535. The counter itself can grow far beyond that.',
    },
    {
      learn: [
        {
          heading: 'Count without reading',
          body: ['visits is a Counter. Add one visit.'],
          type: {
            code: 'export circuit visit(): [] {\n  ____\n}',
            answers: ['visits.increment(1);', 'visits += 1;'],
            explain: 'Both ways only ask for one more.',
          },
        },
        {
          heading: 'One word decides',
          body: [
            'The circuit stays as it is. What you change is the type of visits, the line on the ledger. With Uint<64> each visitor has to read the number first. With Counter nobody has to.',
            'So the choice of type isn’t a detail. It decides whether your contract can cope with a crowd.',
          ],
        },
      ],
      kind: 'write',
      prompt: 'Two visitors at once should both get through. Change the type of visits',
      code: '____\n\nexport circuit visit(): [] {\n  visits.increment(1);\n}',
      start: 'export ledger visits: Uint<64>;',
      answers: ['export ledger visits: Counter;'],
      explain: 'increment() only exists on a Counter. On a plain number the compiler stops you.',
    },
  ],
});
