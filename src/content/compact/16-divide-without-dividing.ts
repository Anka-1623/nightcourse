import { defineLesson } from '../types';

export default defineLesson({
  id: 116,
  title: 'Divide without dividing',
  summary: 'Let the device do the hard part. The circuit only checks the answer.',
  docs: 'https://docs.midnight.network/concepts/how-midnight-works/compact-limits',
  steps: [
    {
      learn: [
        {
          heading: 'How do you split a bill without dividing?',
          body: [
            'Three friends share a bill, a shop takes 2.5% commission, a prize goes to five winners. Contracts have to divide all the time, and Compact can’t.',
            'The reason is the proof. Inside a circuit, adding and multiplying are easy to prove, and dividing whole numbers isn’t.',
            'The way out is worth knowing beyond this case: some things are hard to do but easy to check. So let the device do them, and let the circuit check.',
          ],
        },
      ],
      kind: 'read',
      heading: 'There is no / in Compact',
      body: [
        'Compact can add, subtract and multiply. It has no division and no decimals.',
        'So a witness divides on your device, and the circuit multiplies back to see if it fits.',
      ],
      code: '  const [each, rest] = divide(total, people);\n  assert(rest < people, "Remainder too large");\n  assert(each * people + rest == total, "Wrong division");',
      art: String.raw`
 17 shared by 5

 witness    «3» each, «2» left

 circuit    3 * 5 + 2 = 17   ok
            2 < 5            ok`,
    },
    {
      learn: [
        {
          heading: 'Who does what',
          body: [
            'Your device is good at dividing. The circuit is good at checking. So they share the work.',
          ],
          code: 'witness divide(total: Uint<64>, people: Uint<32>): [Uint<64>, Uint<32>];',
          notes: [
            ['divide(…)', 'The question to your device: total by people?'],
            ['[…, …]', 'Two answers in one: what each gets, and the rest.'],
          ],
        },
        {
          heading: 'Check it backwards',
          body: ['Whether 3 is right, you see by multiplying: 3 times 5, plus 2, is 17.'],
          code: '  const [each, rest] = divide(total, people);\n  assert(rest < people, "Remainder too large");\n  assert(each * people + rest == total, "Wrong division");',
          notes: [
            ['const [each, rest]', 'Unpacks the two answers.'],
            ['rest < people', 'Nobody left more over than necessary.'],
            ['… == total', 'Multiplied back, it has to give the total.'],
          ],
        },
        {
          heading: 'Divide, then lie',
          body: ['The device can be honest, or it can cheat.'],
          run: {
            bench: 'split',
            tasks: [
              {
                todo: 'Split 17 between 5, honestly.',
                why: '3 each and 2 left over. Only share went to the ledger.',
                needs: [{ circuit: 'split', cheat: false, args: { total: 17, people: 5 } }],
              },
              {
                todo: 'Do the same with a lying device.',
                why: 'Look at the numbers it brought. They add up to 17, but the rest is too large.',
                needs: [
                  {
                    circuit: 'split',
                    cheat: true,
                    args: { total: 17, people: 5 },
                    refused: 'Remainder too large',
                  },
                ],
              },
            ],
          },
        },
      ],
      kind: 'fill',
      prompt: 'Which word lets your device do the division?',
      code: '____ divide(total: Uint<64>, people: Uint<32>): [Uint<64>, Uint<32>];',
      options: ['witness', 'circuit', 'ledger', 'struct'],
      explain: 'A witness has no body in the contract. The app brings the answer.',
    },
    {
      kind: 'choice',
      prompt: '20 shared by 6. Which answer passes both checks?',
      options: ['3 each, 2 left', '2 each, 8 left', '4 each, 4 left', '3 each, 0 left'],
      explain: '3 * 6 + 2 is 20, and 2 is less than 6.',
    },
    {
      kind: 'choice',
      prompt: 'Leave this line out. Which wrong answer gets through for 17 shared by 5?',
      code: '  assert(rest < people, "Remainder too large");',
      options: ['2 each, 7 left', '4 each, 2 left', '3 each, 3 left', '5 each, 0 left'],
      explain: '2 * 5 + 7 is 17 as well. Without the line, a cheat could hand out less.',
    },
    {
      learn: [
        {
          heading: 'Percent without a decimal point',
          body: [
            'There’s no 2.5 in Compact. So you count in smaller pieces, the way shops count cents: not 2.50, but 250.',
            'For percentages, people cut the whole into 10,000 parts.',
          ],
          art: String.raw`
 100 %    10,000 parts
  10 %     1,000
   1 %       100
 0.5 %        50`,
        },
      ],
      kind: 'choice',
      prompt: 'How do you write a fee of 2.5% without decimals?',
      options: ['250 out of 10,000', '2.5 out of 100', '25 out of 100', '0.025'],
      explain: 'Hundredths of a percent are called basis points. 10,000 of them make 100%.',
    },
    {
      learn: [
        {
          heading: 'Every division drops something',
          body: [
            'Whole numbers can’t keep what’s left over. 90 divided by 10,000 gives 0, and a 0 can’t be saved by multiplying it later.',
            'So keep the numbers large for as long as you can.',
          ],
          art: String.raw`
 10 % of 90

 90 / 10,000      =  «0»   gone
 90 * 1,000       =  90,000
      / 10,000    =  «9»   right`,
        },
      ],
      kind: 'choice',
      prompt: 'You take 2.5% of 90. What comes first?',
      options: [
        'Multiply 90 by 250, then divide by 10,000',
        'Divide 90 by 10,000, then multiply by 250',
        'Round 90 up to 100',
        'It makes no difference',
      ],
      explain: 'Whole numbers drop the rest. 90 divided by 10,000 is 0, and it stays 0.',
    },
    {
      learn: [
        {
          heading: 'Keep the rest small',
          body: ['Make sure that rest is smaller than people.'],
          type: {
            code: '  const [each, rest] = divide(total, people);\n  ____\n  assert(each * people + rest == total, "Wrong division");',
            answers: [
              'assert(rest < people, "Remainder too large");',
              'assert(people > rest, "Remainder too large");',
            ],
            explain: 'This also refuses people = 0: no rest is smaller than 0.',
          },
        },
        {
          heading: 'And do the numbers add up at all?',
          body: [
            'Your check on rest prevents that too much is left over. But a device could also claim “1000 each, 0 left over”, and that passes the first check.',
            'So the second question is: if I put everything back together, do I get the total I started with? Only both checks together leave exactly one right answer.',
          ],
        },
      ],
      kind: 'write',
      prompt: 'Check that each and rest really add up to total',
      code: '  const [each, rest] = divide(total, people);\n  assert(rest < people, "Remainder too large");\n  ____',
      answers: [
        'assert(each * people + rest == total, "Wrong division");',
        'assert(people * each + rest == total, "Wrong division");',
        'assert(rest + each * people == total, "Wrong division");',
        'assert(rest + people * each == total, "Wrong division");',
        'assert(total == each * people + rest, "Wrong division");',
        'assert(total == people * each + rest, "Wrong division");',
        'assert(total == rest + each * people, "Wrong division");',
        'assert(total == rest + people * each, "Wrong division");',
        'assert((each * people) + rest == total, "Wrong division");',
        'assert((people * each) + rest == total, "Wrong division");',
        'assert(total == (each * people) + rest, "Wrong division");',
      ],
      explain:
        'Multiplying is cheap in a circuit, so checking a division is easy even if doing it isn’t.',
    },
  ],
});
