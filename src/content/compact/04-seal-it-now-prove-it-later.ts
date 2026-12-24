import { defineLesson } from '../types';

export default defineLesson({
  id: 104,
  title: 'Seal it now, prove it later',
  summary: 'A commitment hides a value with a random salt and still pins it down.',
  docs: 'https://docs.midnight.network/compact/smart-contract-security',
  steps: [
    {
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
