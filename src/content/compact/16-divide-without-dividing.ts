import { defineLesson } from '../types';

export default defineLesson({
  id: 116,
  title: 'Divide without dividing',
  summary: 'Let the device do the hard part. The circuit only checks the answer.',
  docs: 'https://docs.midnight.network/concepts/how-midnight-works/compact-limits',
  steps: [
    {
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
      kind: 'choice',
      prompt: 'How do you write a fee of 2.5% without decimals?',
      options: ['250 out of 10,000', '2.5 out of 100', '25 out of 100', '0.025'],
      explain: 'Hundredths of a percent are called basis points. 10,000 of them make 100%.',
    },
    {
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
