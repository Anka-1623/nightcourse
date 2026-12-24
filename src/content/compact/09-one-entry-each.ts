import { defineLesson } from '../types';

export default defineLesson({
  id: 109,
  title: 'One entry each',
  summary: 'A nullifier marks your turn as used without showing whose turn it was.',
  docs: 'https://docs.midnight.network/guides/security-best-practices',
  steps: [
    {
      kind: 'read',
      heading: 'A ticket stub without a name',
      body: [
        'If nobody knows who entered, how do you stop someone entering twice? Their secret always makes the same stub.',
        'The contract keeps the stubs it has seen. That stub is called a nullifier.',
      ],
      code: 'circuit ticket(sk: Bytes<32>): Bytes<32> {\n  return persistentHash<Vector<2, Bytes<32>>>([pad(32, "nightcourse:ticket"), sk]);\n}',
      art: String.raw`
 secret  ####  -->  «51d0...»

 used
 [ 9f3c... ]
 [ «51d0...» ]   seen, refused
 [ e771... ]

 whose is it?  unknown`,
    },
    {
      kind: 'order',
      prompt: 'Put the entrance check in order',
      mono: true,
      lines: [
        'const nul = ticket(secretKey());',
        'assert(!used.member(disclose(nul)), "Already entered");',
        'used.insert(disclose(nul));',
      ],
      explain: 'Make the stub, check that it’s new, then keep it.',
    },
    {
      kind: 'choice',
      prompt: 'The compiler rejects this line. Why?',
      code: '  assert(!used.member(nul), "Already entered");',
      options: [
        'Looking something up in the ledger shows what you looked for',
        'member() only works on lists',
        'Nullifiers can’t be compared',
        'assert needs two conditions',
      ],
      explain: 'nul is made from your secret, so the compiler wants you to say it with disclose().',
    },
    {
      kind: 'choice',
      prompt: 'Your member entry and your ticket use different labels in the hash. Why?',
      options: [
        'With the same label both hashes would match and point to you',
        'Labels make hashes faster',
        'The compiler numbers them',
        'So that members can read them',
      ],
      explain: 'Same secret, same label, same hash. Anyone could connect the ticket to the member.',
    },
    {
      kind: 'choice',
      prompt: 'You want one entry per event, not one forever. What do you add to the hash?',
      options: [
        'The number of the event',
        'The member’s name',
        'A random value each time',
        'The transaction fee',
      ],
      explain:
        'Each event then gets its own stub. A random value would let people in again and again.',
    },
    {
      kind: 'write',
      prompt: 'Two lines: refuse nul if used already has it, then add it to used',
      code: '  const nul = ticket(secretKey());\n  ____',
      answers: [
        'assert(!used.member(disclose(nul)), "Already entered");\nused.insert(disclose(nul));',
        'assert(used.member(disclose(nul)) == false, "Already entered");\nused.insert(disclose(nul));',
        'assert(!(used.member(disclose(nul))), "Already entered");\nused.insert(disclose(nul));',
      ],
      explain:
        'Check first, then write it down. Leave out the second line and the ticket works forever.',
    },
  ],
});
