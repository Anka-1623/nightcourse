import { defineLesson } from '../types';

export default defineLesson({
  id: 106,
  title: 'Build a lock',
  summary: 'State, a witness, a hashed key and a check: a complete private contract.',
  docs: 'https://docs.midnight.network/compact/reference/writing',
  steps: [
    {
      kind: 'read',
      heading: 'Only the owner can open it',
      body: [
        'Someone stores a value. Only the person who stored it can clear it, and nobody learns their secret key.',
      ],
      code: 'export ledger authority: Bytes<32>;\nexport ledger value: Uint<64>;\nexport ledger state: State;\nexport ledger round: Counter;',
      art: String.raw`
   UNSET  ---- set ---->  SET
     ^                     |
     |      «owner only»     |
     +------- clear -------+
              round + 1`,
    },
    {
      kind: 'choice',
      prompt: 'What does the ledger store about the owner?',
      code: '  authority = disclose(publicKey(round as Field, secretKey()));',
      options: [
        'A hash made from the round and their secret key',
        'Their secret key',
        'Their wallet address',
        'Their name',
      ],
      explain: 'publicKey here is just a hash. Finding the key from it isn’t practical.',
    },
    {
      kind: 'order',
      prompt: 'Put the clear circuit in order',
      mono: true,
      lines: [
        'assert(state == State.SET, "Nothing to clear");',
        'const pk = publicKey(round as Field, secretKey());',
        'assert(authority == pk, "Not the owner");',
        'state = State.UNSET;',
        'round.increment(1);',
      ],
      explain: 'Check the state, check the owner, then change things.',
    },
    {
      kind: 'choice',
      prompt: 'Why mix round into the hash?',
      options: [
        'So the same owner looks different in every round',
        'To make the hash longer',
        'To count the users',
        'Because Counter needs a reader',
      ],
      explain: 'Without it the same hash would show up each time and link the rounds together.',
    },
    {
      kind: 'fill',
      prompt: 'Refuse to overwrite a value',
      code: '  assert(state == State.____, "Already set");',
      options: ['UNSET', 'SET', 'OPEN', 'NONE'],
      explain: 'set only works while the lock is empty.',
    },
    {
      kind: 'choice',
      prompt: 'What is still public in this contract?',
      options: [
        'The stored value',
        'The secret key',
        'The code behind the witness',
        'Nothing at all',
      ],
      explain: 'value goes to the ledger through disclose(v). Only the owner’s key stays private.',
    },
    {
      kind: 'write',
      prompt: 'pk is the caller’s key. Let only the authority continue',
      code: '  const pk = publicKey(round as Field, secretKey());\n  ____\n  state = State.UNSET;',
      answers: [
        'assert(authority == pk, "Not the owner");',
        'assert(pk == authority, "Not the owner");',
        'assert(authority == disclose(pk), "Not the owner");',
        'assert(disclose(pk) == authority, "Not the owner");',
        'assert(disclose(authority == pk), "Not the owner");',
      ],
      explain: 'The words of the message are up to you. The check isn’t.',
    },
  ],
});
