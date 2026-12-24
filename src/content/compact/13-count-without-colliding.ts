import { defineLesson } from '../types';

export default defineLesson({
  id: 113,
  title: 'Count without colliding',
  summary: 'Reading a value ties your proof to it. A Counter adds without reading.',
  docs: 'https://docs.midnight.network/compact/reference/compact-reference',
  steps: [
    {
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
      kind: 'write',
      prompt: 'Two visitors at once should both get through. Change the type of visits',
      code: '____\n\nexport circuit visit(): [] {\n  visits.increment(1);\n}',
      start: 'export ledger visits: Uint<64>;',
      answers: ['export ledger visits: Counter;'],
      explain: 'increment() only exists on a Counter. On a plain number the compiler stops you.',
    },
  ],
});
