import { defineLesson } from '../types';

export default defineLesson({
  id: 114,
  title: 'Loops that always end',
  summary: 'A circuit has a fixed size, so every loop has a fixed length.',
  docs: 'https://docs.midnight.network/compact/reference/compact-reference',
  steps: [
    {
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
