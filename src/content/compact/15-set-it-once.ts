import { defineLesson } from '../types';

export default defineLesson({
  id: 115,
  title: 'Set it once',
  summary: 'A sealed field is written at launch. No circuit can change it afterwards.',
  docs: 'https://docs.midnight.network/compact/smart-contract-security',
  steps: [
    {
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
