import { defineLesson } from '../types';

export default defineLesson({
  id: 104,
  title: 'Seal it now, prove it later',
  summary: 'A commitment hides a value with a random salt and still pins it down.',
  docs: 'https://docs.midnight.network/compact/smart-contract-security',
  steps: [
    {
      learn: [
        {
          heading: 'How do you prove what you haven’t shown?',
          body: [
            'At an auction with sealed envelopes nobody may see the bids early, and nobody may change theirs later. With paper that works because the envelope is lying on the table.',
            'On a blockchain everyone sees everything at once. If you write 40, the next person bids 41. If you write nothing, you can claim anything afterwards.',
            'You need a digital envelope: closed for everyone, and yet fixed. That’s called a commitment. You’ll find it in votes, in games and in Midnight’s own private tokens.',
          ],
        },
      ],
      kind: 'read',
      heading: 'A sealed bid',
      body: [
        'You want to lock in a bid without showing it. persistentCommit mixes the bid with a random salt, and the result can sit on the ledger.',
      ],
      code: 'export circuit commitBid(bid: Uint<64>, salt: Bytes<32>): [] {\n  sealedBid = persistentCommit<Uint<64>>(bid, salt);\n}',
      art: String.raw`
 bid    ######  --+
                  +--> «9f3c...»
 salt   ######  --+     sealed

 same bid, new salt
                  +--> «02ab...»`,
    },
    {
      learn: [
        {
          heading: 'What goes into the envelope',
          body: ['Two things go in, one hash comes out. Whoever sees the hash learns neither.'],
          code: 'export circuit commitBid(bid: Uint<64>, salt: Bytes<32>): [] {\n  «sealedBid = persistentCommit<Uint<64>>(bid, salt);»\n}',
          notes: [
            ['bid', 'Your amount.'],
            ['salt', '32 random bytes that only your device knows.'],
            ['<Uint<64>>', 'The type of the value you seal.'],
            ['sealedBid = …', 'Only the hash goes to the ledger.'],
          ],
        },
        {
          heading: 'Seal a bid',
          body: ['Your device picks the salt for you.'],
          run: {
            bench: 'commitment',
            circuits: ['commitBid'],
            tasks: [
              {
                todo: 'Seal 40 as Ana.',
                why: 'The ledger shows a hash. The amount and the salt stayed with Ana.',
                needs: [{ circuit: 'commitBid', who: 0, args: { bid: 40 } }],
              },
              {
                todo: 'Now seal 41 and compare the hash.',
                why: 'Just one more, and nothing in the hash looks alike. Nobody can tell how close the bids are.',
                needs: [{ circuit: 'commitBid', who: 0, args: { bid: 41 } }],
              },
            ],
          },
        },
      ],
      kind: 'choice',
      prompt: 'Why is there no disclose() here?',
      code: '  sealedBid = persistentCommit<Uint<64>>(bid, salt);',
      options: [
        'The compiler treats a salted commitment as hidden enough',
        'Bids are public anyway',
        'sealedBid is not on the ledger',
        'The compiler forgot',
      ],
      explain: 'That holds only if the salt really is random.',
    },
    {
      learn: [
        {
          heading: 'Why a plain hash isn’t enough',
          body: [
            'Nobody can calculate backwards from a hash, but anybody can guess. They hash 1, 2, 3 and so on until one matches. For bids, a computer needs seconds.',
            'The salt puts an end to that. 32 random bytes can’t be guessed.',
          ],
          art: String.raw`
 on the chain   «7c41...»

 hash(38)  -->  05fd...
 hash(39)  -->  e09a...
 hash(40)  -->  «7c41...»  found!`,
        },
      ],
      kind: 'choice',
      prompt: 'The compiler rejects this version. What is the risk?',
      code: 'export circuit commitBid(bid: Uint<64>): [] {\n  sealedBid = persistentHash<Uint<64>>(bid);\n}',
      options: [
        'Anyone can hash likely bids and find the match',
        'Hashes are too slow',
        'The bid can be changed later',
        'Uint<64> is too small for a bid',
      ],
      explain: 'Without a salt, easy-to-guess values can be found by trying them all.',
    },
    {
      learn: [
        {
          heading: 'Prove it without opening it',
          body: [
            'To prove your bid, the circuit seals it a second time and compares. Same bid and same salt give the same hash.',
          ],
          code: 'export circuit proveBid(bid: Uint<64>, salt: Bytes<32>): [] {\n  assert(«sealedBid» == «persistentCommit<Uint<64>>(bid, salt)», "Not the bid you sealed");\n}',
        },
        {
          heading: 'Try to cheat',
          body: ['Ana has already sealed 40.'],
          run: {
            bench: 'commitment',
            circuits: ['proveBid'],
            before: [{ who: 0, circuit: 'commitBid', args: { bid: 40 } }],
            tasks: [
              {
                todo: 'Prove 50 as Ana.',
                why: 'Another amount, another hash. After sealing, the bid is fixed.',
                needs: [{ circuit: 'proveBid', who: 0, args: { bid: 50 }, refused: 'Not the bid' }],
              },
              {
                todo: 'Ben guessed it. Prove 40 as Ben.',
                why: 'The amount is right, but Ana’s salt is missing.',
                needs: [{ circuit: 'proveBid', who: 1, args: { bid: 40 }, refused: 'Not the bid' }],
              },
              {
                todo: 'Prove 40 as Ana.',
                why: 'It’s proven, and the amount still isn’t on the chain.',
                needs: [{ circuit: 'proveBid', who: 0, args: { bid: 40 } }],
              },
            ],
          },
        },
      ],
      kind: 'fill',
      prompt: 'Prove it is the bid you sealed',
      code: '  ____(sealedBid == persistentCommit<Uint<64>>(bid, salt), "Not the bid you sealed");',
      options: ['assert', 'disclose', 'return', 'ledger'],
      explain: 'The circuit repeats the commitment and compares. The bid itself never appears.',
    },
    {
      kind: 'choice',
      prompt: 'You use the same salt for every bid. What goes wrong?',
      options: [
        'Your commitments can be linked to each other',
        'The contract stops working',
        'Salts can’t be reused, so nothing compiles',
        'Nothing. One good salt is enough',
      ],
      explain: 'Use a fresh random value every time.',
    },
    {
      learn: [
        {
          heading: 'Write the check',
          body: [
            'Compare sealedBid with a fresh commitment from bid and salt. If they differ, stop with a message.',
          ],
          type: {
            code: 'export circuit proveBid(bid: Uint<64>, salt: Bytes<32>): [] {\n  ____\n}',
            answers: [
              'assert(sealedBid == persistentCommit<Uint<64>>(bid, salt), "Not the bid you sealed");',
              'assert(persistentCommit<Uint<64>>(bid, salt) == sealedBid, "Not the bid you sealed");',
            ],
            explain: 'assert(condition, "message"). You’ll need this shape all the time.',
          },
        },
        {
          heading: 'First seal it',
          body: [
            'Every check needs something to compare with. That’s this line: it puts the envelope on the table, before anyone else has bid.',
            'persistentCommit takes the value and the salt. The result goes into sealedBid. You don’t need disclose(), because the salt already hides the bid.',
          ],
        },
      ],
      kind: 'write',
      prompt: 'Seal bid with salt and store it in sealedBid',
      code: 'export circuit commitBid(bid: Uint<64>, salt: Bytes<32>): [] {\n  ____\n}',
      answers: [
        'sealedBid = persistentCommit<Uint<64>>(bid, salt);',
        'sealedBid = disclose(persistentCommit<Uint<64>>(bid, salt));',
      ],
      explain: 'The type in angle brackets is the type of the value you seal.',
    },
  ],
});
