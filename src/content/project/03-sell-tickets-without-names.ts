import { defineLesson } from '../types';

export default defineLesson({
  id: 303,
  title: 'Sell tickets without names',
  summary: 'A whole contract, and you wrote the parts that matter.',
  docs: 'https://docs.midnight.network/compact',
  result: String.raw`pragma language_version 0.29;

import CompactStandardLibrary;

export sealed ledger capacity: Uint<32>;
export ledger sold: Counter;
export ledger tickets: Set<Bytes<32>>;
export ledger used: Set<Bytes<32>>;

witness secretKey(): Bytes<32>;

constructor(seats: Uint<32>) {
  capacity = disclose(seats);
}

circuit ticketId(sk: Bytes<32>): Bytes<32> {
  return persistentHash<Vector<2, Bytes<32>>>([pad(32, "nightcourse:show"), sk]);
}

export circuit buy(): [] {
  assert(sold.lessThan(capacity), "Sold out");
  const id = disclose(ticketId(secretKey()));
  assert(!tickets.member(id), "One ticket each");
  tickets.insert(id);
  sold.increment(1);
}

export circuit enter(): [] {
  const id = disclose(ticketId(secretKey()));
  assert(tickets.member(id), "No ticket");
  assert(!used.member(id), "Already inside");
  used.insert(id);
}`,
  steps: [
    {
      learn: [
        {
          heading: 'From exercises to a real contract',
          body: [
            'So far you’ve filled in single lines, and each lesson had one topic. A real contract needs them together: a fixed number of seats, a counter, a list, a check at the door.',
            'You know each part. What’s new is thinking about the whole: what does the next line rely on, and what happens if one check is missing?',
            'A tip for every step: before you write, ask yourself what somebody could do if this line weren’t there.',
          ],
        },
      ],
      kind: 'read',
      heading: 'You’re writing this one',
      body: [
        'A small theatre sells tickets on Midnight. One ticket each, never more than there are seats, and no names on the ledger.',
        'You write the contract piece by piece. At the end you can take all of it with you.',
      ],
      art: String.raw`
 «LEDGER»
   capacity   how many seats
   sold       how many are gone
   tickets    who has one
   used       who came in

 «CIRCUITS»
   buy        get a ticket
   enter      use it once`,
    },
    {
      kind: 'write',
      prompt:
        'The number of seats is public and can’t change after launch. Declare it as capacity, a Uint<32>',
      code: '____\nexport ledger sold: Counter;',
      answers: ['export sealed ledger capacity: Uint<32>;'],
      explain: 'Buyers can check that the theatre won’t add seats later.',
    },
    {
      kind: 'write',
      prompt: 'The theatre passes in the number of seats when it deploys. Store it',
      code: 'constructor(seats: Uint<32>) {\n  ____\n}',
      answers: ['capacity = disclose(seats);'],
      explain: 'This is the only place that can write to a sealed field.',
    },
    {
      learn: [
        {
          heading: 'What if this line were missing?',
          body: [
            'The number of seats is stored, but nothing looks at it yet. Without a check, buy() would sell ticket 101 in a theatre with 100 seats.',
            'sold is a Counter, so it can compare itself: lessThan asks whether it’s still below a number.',
          ],
        },
      ],
      kind: 'write',
      prompt: 'Now buy(). Stop the sale when sold has reached capacity',
      code: 'export circuit buy(): [] {\n  ____\n  const id = disclose(ticketId(secretKey()));',
      answers: [
        'assert(sold.lessThan(capacity), "Sold out");',
        'assert(sold < capacity, "Sold out");',
        'assert(sold.read() < capacity, "Sold out");',
        'assert(capacity > sold.read(), "Sold out");',
      ],
      explain: 'If two people go for the last seat, the network lets only one of them through.',
    },
    {
      kind: 'write',
      prompt: 'One ticket each, in two lines: refuse id if tickets already has it, then add it',
      code: '  const id = disclose(ticketId(secretKey()));\n  ____\n  sold.increment(1);',
      answers: [
        'assert(!tickets.member(id), "One ticket each");\ntickets.insert(id);',
        'assert(tickets.member(id) == false, "One ticket each");\ntickets.insert(id);',
        'assert(!tickets.member(disclose(id)), "One ticket each");\ntickets.insert(disclose(id));',
      ],
      explain: 'id was disclosed the moment it was made, so you don’t need to do it again.',
    },
    {
      learn: [
        {
          heading: 'Three questions at the door',
          body: [
            'Does this person have a ticket? Has it been used already? And if everything’s fine: remember that it’s used now.',
            'Leave out the first, and anyone gets in. Leave out the second or the third, and one ticket is enough for a whole group of friends.',
          ],
        },
      ],
      kind: 'write',
      prompt:
        'At the door, in three lines: id must be in tickets, must not be in used, and then goes into used',
      code: 'export circuit enter(): [] {\n  const id = disclose(ticketId(secretKey()));\n  ____\n}',
      answers: [
        'assert(tickets.member(id), "No ticket");\nassert(!used.member(id), "Already inside");\nused.insert(id);',
        'assert(!used.member(id), "Already inside");\nassert(tickets.member(id), "No ticket");\nused.insert(id);',
        'assert(tickets.member(id), "No ticket");\nassert(used.member(id) == false, "Already inside");\nused.insert(id);',
        'assert(tickets.member(id) && !used.member(id), "No valid ticket");\nused.insert(id);',
      ],
      explain: 'Two checks and one note. That’s all a doorman does.',
    },
    {
      kind: 'choice',
      prompt: 'There’s no name on the ledger. What can an observer still connect?',
      options: [
        'The ticket that was bought with the one that came in',
        'The ticket with the buyer’s name',
        'The ticket with the buyer’s secret key',
        'Nothing at all',
      ],
      explain:
        'Both calls show the same id. A Merkle tree, like in “Prove you’re on the list”, would hide that link too.',
    },
  ],
});
