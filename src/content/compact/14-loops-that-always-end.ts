import { defineLesson } from '../types';

export default defineLesson({
  id: 114,
  title: 'Loops that always end',
  summary: 'A circuit has a fixed size, so every loop has a fixed length.',
  docs: 'https://docs.midnight.network/compact/reference/compact-reference',
  steps: [
    {
      learn: [
        {
          heading: 'Why can’t a loop just run on?',
          body: [
            'In most languages you write “repeat until done”. Sometimes that never ends, and the program hangs. On a blockchain a contract that hangs would be everybody’s problem.',
            'For a proof there’s another reason. The keys for making and checking it are built when you compile, and they fit a circuit of exactly one size. A loop of unknown length would have no size.',
            'That sounds like a severe limit. In practice you plan with a maximum, for example ten items, and leave places empty.',
          ],
        },
      ],
      kind: 'read',
      heading: 'The compiler counts first',
      body: [
        'A circuit becomes a fixed set of checks. The compiler has to know how often a loop runs before anyone calls it.',
        'A vector works well for this, because its length is part of its type.',
      ],
      code: '  for (const price of prices) {\n    assert(price > 0, "Nothing is free");\n  }',
      art: String.raw`
 prices: Vector<«4», Uint<32>>

 [ 3 ] [ 5 ] [ 2 ] [ 4 ]
   |     |     |     |
 check check check check

 always «4», never more`,
    },
    {
      learn: [
        {
          heading: 'One price after the other',
          body: [
            'prices is a Vector<4, …>: a row of exactly four values. The loop takes them one by one.',
          ],
          code: '  for (const price of prices) {\n    assert(price > 0, "Nothing is free");\n  }',
          notes: [
            ['const price', 'The name for the value whose turn it is.'],
            ['of prices', 'Where the values come from.'],
            ['assert(…)', 'Runs once for every price.'],
          ],
        },
        {
          heading: 'What the compiler makes of it',
          body: [
            'A circuit can’t jump back to the start. So the compiler writes out every round, and the loop is gone.',
            'That only works if it knows the number of rounds.',
          ],
          art: String.raw`
 «4 rounds» become 4 lines

 assert(price 1 > 0)
 assert(price 2 > 0)
 assert(price 3 > 0)
 assert(price 4 > 0)`,
        },
        {
          heading: 'Check a basket',
          body: ['Four places, four prices.'],
          run: {
            bench: 'basket',
            circuits: ['checkPrices'],
            tasks: [
              {
                todo: 'Check the prices as they are.',
                why: 'All four passed, and none of them left the device.',
                needs: [{ circuit: 'checkPrices' }],
              },
              {
                todo: 'Set one price to 0 and check again.',
                why: 'One bad price is enough to stop the whole call.',
                needs: [{ circuit: 'checkPrices', refused: 'Nothing is free' }],
              },
            ],
          },
        },
      ],
      kind: 'choice',
      prompt: 'n is an argument of the circuit. Why doesn’t this compile?',
      code: '  for (const i of 0 .. n) {',
      options: [
        'The number of rounds must be known when you compile',
        'Loops have to start at 1',
        'n needs disclose()',
        'Compact has no loops',
      ],
      explain: 'With a plain number in place of n, or a vector, the compiler can count.',
    },
    {
      kind: 'sort',
      prompt: 'Does the compiler know this number?',
      labels: ['Knows it', 'Doesn’t'],
      items: [
        ['The length of Vector<4, Uint<32>>', 0],
        ['An argument the caller sends', 1],
        ['A 10 written in the code', 0],
        ['What a witness returns', 1],
      ],
      explain: 'What’s written in the code is known early. What a user brings is known late.',
    },
    {
      learn: [
        {
          heading: 'fold carries something along',
          body: [
            'For a sum you have to remember what you have so far. fold does that. You give it a small circuit that says what happens with each value.',
          ],
          code: 'circuit add(sum: Uint<64>, price: Uint<32>): Uint<64> {\n  return sum + price as Uint<64>;\n}',
          notes: [
            ['sum', 'What has come together so far.'],
            ['price', 'The next value.'],
            ['return …', 'The new sum, handed on to the next round.'],
          ],
        },
      ],
      kind: 'fill',
      prompt: 'fold runs a circuit over all prices. Which one adds them up?',
      code: '  total = disclose(fold(____, 0, prices));',
      options: ['add', 'total', 'price', 'for'],
      explain: 'fold takes the circuit, the start value and the vector, in that order.',
    },
    {
      kind: 'choice',
      prompt: 'The prices are 3, 5, 2 and 4. What does the fold give?',
      code: '  total = disclose(fold(add, 0, prices));',
      options: ['14', '4', '120', '0'],
      explain: 'It starts at 0 and carries the sum along: 3, 8, 10, 14.',
    },
    {
      learn: [
        {
          heading: 'Pay at the till',
          body: ['checkout adds up the four prices with fold.'],
          run: {
            bench: 'basket',
            circuits: ['checkout'],
            tasks: [
              {
                todo: 'Check out with 3, 5, 2 and 4.',
                why: '14, just as you worked out. Only the total is on the ledger.',
                needs: [
                  {
                    circuit: 'checkout',
                    args: { 'price 1': 3, 'price 2': 5, 'price 3': 2, 'price 4': 4 },
                  },
                ],
              },
              {
                todo: 'Buy only two things: set the last two prices to 0.',
                why: 'It still goes through four places. The zeros don’t change the sum.',
                needs: [{ circuit: 'checkout', args: { 'price 3': 0, 'price 4': 0 } }],
              },
            ],
          },
        },
      ],
      kind: 'choice',
      prompt: 'A basket can hold ten items, and today there are three. How do you add them up?',
      options: [
        'Use ten places and leave seven of them at 0',
        'Change the contract for every basket',
        'Stop the loop after three',
        'Send ten transactions',
      ],
      explain: 'You always prove ten places. The empty ones add nothing to the sum.',
    },
    {
      learn: [
        {
          heading: 'Write the fold',
          body: [
            'Add up prices with add, starting at 0, and store the result in total. The total may be public.',
          ],
          type: {
            code: 'export circuit checkout(prices: Vector<4, Uint<32>>): [] {\n  ____\n}',
            answers: ['total = disclose(fold(add, 0, prices));'],
            explain:
              'Circuit, start value, vector. Then disclose(), because total is on the ledger.',
          },
        },
        {
          heading: 'Four checks in one line',
          body: [
            'You could write the same assert four times, once for each price. It would work, but if you change the rule one day, you have to change it in four places, and you’ll forget one.',
            'A loop says it once. for (const price of prices) takes one price after the other, and what’s between the braces happens to each.',
          ],
        },
      ],
      kind: 'write',
      prompt: 'Go through prices and make sure that every price is above 0',
      code: 'export circuit checkPrices(prices: Vector<4, Uint<32>>): [] {\n  ____\n}',
      answers: [
        'for (const price of prices) {\n  assert(price > 0, "Nothing is free");\n}',
        'for (const price of prices) { assert(0 < price, "Nothing is free"); }',
        'for (const price of prices) { assert(price != 0, "Nothing is free"); }',
        'for (const price of prices) { assert(0 != price, "Nothing is free"); }',
        'for (const price of prices) { assert(price >= 1, "Nothing is free"); }',
        'for (const price of prices) assert(price > 0, "Nothing is free");',
      ],
      explain: 'Four prices, four checks. The compiler writes all of them into the circuit.',
    },
  ],
});
