import { defineLesson } from '../types';

export default defineLesson({
  id: 109,
  title: 'One entry each',
  summary: 'A nullifier marks your turn as used without showing whose turn it was.',
  docs: 'https://docs.midnight.network/guides/security-best-practices',
  steps: [
    {
      learn: [
        {
          heading: 'Anonymous, but only once',
          body: [
            'In the last lesson a member proved to be on the list without saying who they are. That’s good for privacy, and it’s also an invitation: if nobody knows who came in, the same person can come in a hundred times.',
            'With votes, coupons and tickets that’s fatal. The obvious answer would be to write down who has been here. But then the anonymity is gone.',
            'So you need something that says “already used” without saying “by whom”. That’s the idea of this lesson, and Midnight’s private tokens use it too, so that no coin is spent twice.',
          ],
        },
      ],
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
      learn: [
        {
          heading: 'Making the stub',
          body: [
            'The stub is a hash of your secret. It’s yours alone, but it doesn’t show whose it is.',
          ],
          code: 'circuit ticket(sk: Bytes<32>): Bytes<32> {\n  return persistentHash<Vector<2, Bytes<32>>>([pad(32, "nightcourse:ticket"), sk]);\n}',
          notes: [
            ['sk', 'Your secret.'],
            ['pad(32, …)', 'A label: this hash is for tickets.'],
            ['persistentHash', 'Same secret, same stub. Every time.'],
          ],
        },
        {
          heading: 'A box for used stubs',
          body: [
            'The contract needs to remember which stubs it has seen. A Set is made for that: each value is in it once or not at all.',
          ],
          code: 'export ledger used: Set<Bytes<32>>;',
          notes: [
            ['used.member(x)', 'Is x already in it?'],
            ['used.insert(x)', 'Puts x in.'],
          ],
        },
        {
          heading: 'Enter twice',
          body: ['Ben is a member.'],
          run: {
            bench: 'members',
            circuits: ['enter'],
            before: [{ who: 0, circuit: 'add', args: { member: 1 } }],
            tasks: [
              {
                todo: 'Enter as Ben.',
                why: 'There’s a stub in used now. Nothing about it says Ben.',
                needs: [{ circuit: 'enter', who: 1 }],
              },
              {
                todo: 'Enter as Ben once more.',
                why: 'Same secret, same stub, and it’s already in the box.',
                needs: [{ circuit: 'enter', who: 1, refused: 'Already entered' }],
              },
            ],
          },
        },
      ],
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
      learn: [
        {
          heading: 'Asking gives something away',
          body: [
            'To check whether your stub is in the box, the transaction has to name it. A question to the ledger is as public as an entry.',
            'So the compiler wants disclose() here too, not only when you write.',
          ],
        },
      ],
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
      learn: [
        {
          heading: 'Two labels keep them apart',
          body: [
            'Your secret makes two hashes: one for the member list, one for the ticket. Thanks to the labels nobody can see that they belong together.',
          ],
          art: String.raw`
 secret + "member" --> 9f3c...
 secret + "ticket" --> «51d0...»

 same person?  «nobody can tell»`,
        },
      ],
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
      learn: [
        {
          heading: 'First, only the check',
          body: [
            'Refuse nul if used already contains it. A ! in front of a condition means “not”.',
          ],
          type: {
            code: '  const nul = ticket(secretKey());\n  ____\n  used.insert(disclose(nul));',
            answers: [
              'assert(!used.member(disclose(nul)), "Already entered");',
              'assert(used.member(disclose(nul)) == false, "Already entered");',
              'assert(!(used.member(disclose(nul))), "Already entered");',
            ],
            explain: 'Read it aloud: make sure that used does not contain nul.',
          },
        },
        {
          heading: 'Check, then remember',
          body: [
            'Now you write both lines together. The first asks whether the stub was used before. The second puts it into the box, so that the next question gets a different answer.',
            'nul is made from your secret, and both lines show it to everyone. So disclose() belongs in both. That’s fine here: a stub tells nobody whose it is.',
          ],
        },
      ],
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
