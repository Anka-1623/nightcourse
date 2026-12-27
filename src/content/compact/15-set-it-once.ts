import { defineLesson } from '../types';

export default defineLesson({
  id: 115,
  title: 'Set it once',
  summary: 'A sealed field is written at launch. No circuit can change it afterwards.',
  docs: 'https://docs.midnight.network/compact/smart-contract-security',
  steps: [
    {
      learn: [
        {
          heading: 'Can you trust a rule that may change?',
          body: [
            'You buy one of 100 tickets because only 100 exist. A week later the organiser raises the number to 1,000, and your rare ticket is ordinary.',
            'On a normal website you can’t prevent that. In a contract you can see beforehand whether it’s possible, provided that the contract says so clearly.',
            'That’s what the word sealed is for. It’s a promise that even the author of the contract can’t break.',
          ],
        },
      ],
      kind: 'read',
      heading: 'A rule that stays put',
      body: [
        'The constructor runs once, when the contract is deployed. That’s where you set the values it starts with.',
        'Mark a field as sealed, and no circuit can write to it after that.',
      ],
      code: 'export sealed ledger capacity: Uint<32>;\nexport ledger sold: Counter;\n\nconstructor(seats: Uint<32>) {\n  capacity = disclose(seats);\n}',
      art: String.raw`
 deploy            later calls
   |                   |
 constructor         buy()
   |                   |
   v                   v
 capacity «100»      sold  41
 «sealed»            can change`,
    },
    {
      learn: [
        {
          heading: 'Once, at the very beginning',
          body: ['The constructor isn’t a circuit. Nobody can call it later.'],
          code: 'constructor(seats: Uint<32>) {\n  capacity = disclose(seats);\n}',
          notes: [
            ['constructor', 'Runs when the contract is deployed, and then never again.'],
            ['seats', 'Whoever deploys the contract decides.'],
            ['capacity = …', 'The first value on the ledger.'],
          ],
        },
        {
          heading: 'One word makes it final',
          body: [
            'Without sealed, any circuit you write could change capacity later. With it, the compiler refuses such a circuit.',
            'People can check that in the code before they buy a ticket.',
          ],
          code: 'export «sealed» ledger capacity: Uint<32>;\nexport ledger sold: Counter;',
        },
      ],
      kind: 'fill',
      prompt: 'Lock the number of seats after launch',
      code: 'export ____ ledger capacity: Uint<32>;',
      options: ['sealed', 'private', 'const', 'final'],
      explain: 'sealed goes between export and ledger.',
    },
    {
      kind: 'choice',
      prompt: 'capacity is sealed. What happens to this circuit?',
      code: 'export circuit grow(seats: Uint<32>): [] {\n  capacity = disclose(seats);\n}',
      options: [
        'The compiler rejects it',
        'It works for the owner only',
        'It works once, then never again',
        'It costs twice the fee',
      ],
      explain: 'You find out before launch, not from an angry user.',
    },
    {
      learn: [
        {
          heading: 'Selling a ticket',
          body: ['Two lines are enough: check, then count.'],
          code: 'export circuit buy(): [] {\n  assert(sold.lessThan(capacity), "Sold out");\n  sold.increment(1);\n}',
          notes: [
            ['lessThan(capacity)', 'Is sold still smaller than capacity?'],
            ['"Sold out"', 'What the buyer’s app gets to hear if not.'],
            ['increment(1)', 'One more ticket sold.'],
          ],
        },
        {
          heading: 'Sell out',
          body: ['Whoever deployed this one chose 2 seats.'],
          run: {
            bench: 'event',
            tasks: [
              {
                todo: 'Buy a ticket as Ana and one as Ben.',
                why: 'sold has caught up with capacity.',
                needs: [
                  { circuit: 'buy', who: 0 },
                  { circuit: 'buy', who: 1 },
                ],
              },
              {
                todo: 'Now Cem wants one too.',
                why: '2 isn’t less than 2. And nobody can add a seat any more.',
                needs: [{ circuit: 'buy', who: 2, refused: 'Sold out' }],
              },
            ],
          },
        },
      ],
      kind: 'choice',
      prompt: 'capacity is 100 and 100 tickets are sold. What does buy() do?',
      code: '  assert(sold.lessThan(capacity), "Sold out");',
      options: [
        'It fails with “Sold out”',
        'It sells ticket 101',
        'It raises the capacity',
        'It resets the counter',
      ],
      explain: '100 isn’t less than 100, so the check fails.',
    },
    {
      learn: [
        {
          heading: 'Set the starting value',
          body: [
            'Inside the constructor, store seats in capacity. It’s an input, so think of the compiler.',
          ],
          type: {
            code: 'constructor(seats: Uint<32>) {\n  ____\n}',
            answers: ['capacity = disclose(seats);'],
            explain: 'Constructor inputs count as private too, until you say otherwise.',
          },
        },
      ],
      kind: 'sort',
      prompt: 'Sealed or not?',
      labels: ['Sealed', 'Open'],
      items: [
        ['The number of seats in the hall', 0],
        ['Tickets sold so far', 1],
        ['The day voting closes', 0],
        ['The highest bid right now', 1],
      ],
      explain: 'Seal what people rely on when they join. Leave open what has to move.',
    },
    {
      kind: 'choice',
      prompt: 'What does sealed say about who can read the field?',
      options: [
        'Nothing. It’s on the ledger, so everyone can read it',
        'Only the owner can read it',
        'Nobody can read it',
        'Members can read it',
      ],
      explain: 'sealed is about writing, not about hiding.',
    },
    {
      learn: [
        {
          heading: 'Why the order matters',
          body: [
            'First ask whether a seat is left, then count the ticket. If you count first, sold is already one higher when you compare: with 100 seats, the 100th buyer would be turned away.',
            'And without the check, nobody is ever turned away. The sealed capacity alone sells nothing and stops nothing, it’s only a number. The assert turns it into a rule.',
          ],
        },
      ],
      kind: 'write',
      prompt: 'Two lines for buy: stop if sold has reached capacity, then add one to sold',
      code: 'export circuit buy(): [] {\n  ____\n}',
      answers: [
        'assert(sold.lessThan(capacity), "Sold out");\nsold.increment(1);',
        'assert(sold.lessThan(capacity), "Sold out");\nsold += 1;',
        'assert(sold < capacity, "Sold out");\nsold.increment(1);',
        'assert(sold < capacity, "Sold out");\nsold += 1;',
        'assert(sold.read() < capacity, "Sold out");\nsold.increment(1);',
        'assert(sold.read() < capacity, "Sold out");\nsold += 1;',
        'assert(capacity > sold.read(), "Sold out");\nsold.increment(1);',
        'assert(capacity > sold.read(), "Sold out");\nsold += 1;',
      ],
      explain: 'The check comes first. The other way round you’d lose the last seat.',
    },
  ],
});
