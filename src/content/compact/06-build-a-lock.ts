import { defineLesson } from '../types';

export default defineLesson({
  id: 106,
  title: 'Build a lock',
  summary: 'State, a witness, a hashed key and a check: a complete private contract.',
  docs: 'https://docs.midnight.network/compact/reference/writing',
  steps: [
    {
      learn: [
        {
          heading: 'How do you own something without a name?',
          body: [
            'Suppose you leave something at a cloakroom and get a numbered tag. Whoever brings the tag gets the coat. Nobody asks for your name.',
            'A contract has the same task: tomorrow it has to recognise that the same person is back. If it stored your name or address, everyone could read who the owner is. If it stored your key, anyone could pretend to be you.',
            'The answer is a fingerprint of your key. You’ll meet this pattern in almost every Midnight contract that has an owner, and here you put it together from the parts of the last lessons.',
          ],
        },
      ],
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
      learn: [
        {
          heading: 'What the chain remembers',
          body: ['The contract keeps four things on the ledger. Everyone can read them.'],
          code: '«export ledger authority: Bytes<32>;\nexport ledger value: Uint<64>;\nexport ledger state: State;\nexport ledger round: Counter;»',
          notes: [
            ['value', 'The number someone stores.'],
            ['state', 'Whether the lock is empty (UNSET) or taken (SET).'],
            [
              'authority',
              'A fingerprint of the person who locked it. Not their name and not their key.',
            ],
            ['round', 'How often the lock has been opened again. It starts at 0.'],
          ],
        },
        {
          heading: 'Ask the device for the secret',
          body: [
            'The owner proves who they are with a secret key. It lives on their device, so the contract has to ask for it.',
          ],
          code: '«witness secretKey(): Bytes<32>;»',
          notes: [
            ['witness', 'Asks the app on the user’s device. That’s why there is no { } after it.'],
            ['secretKey()', 'The name you use to ask.'],
            [
              'Bytes<32>',
              'The answer: 32 bytes. They don’t end up on the chain unless you put them there.',
            ],
          ],
        },
        {
          heading: 'Make a fingerprint of it',
          body: [
            'The key itself must stay secret. So the contract turns it into a hash: the same input always gives the same 32 bytes, and nobody can work backwards from them.',
          ],
          code: 'circuit publicKey(round: Field, sk: Bytes<32>): Bytes<32> {\n  return persistentHash<Vector<3, Bytes<32>>>(\n    [pad(32, "nightcourse:lock:pk"), round as Bytes<32>, sk]);\n}',
          notes: [
            ['persistentHash', 'Makes the fingerprint.'],
            ['Vector<3, …>', 'Three things go in, all 32 bytes long.'],
            ['pad(32, "…")', 'A label. With it, the same key looks different in another contract.'],
            ['sk', 'The secret key.'],
          ],
          art: String.raw`
 secret key   ####  --+
 round        0     --+--> «7c41...»
 label        lock  --+

 same input,  same fingerprint
 no way back to the key`,
        },
        {
          heading: 'Lock it',
          body: ['set runs when someone stores a value. Read it from top to bottom.'],
          code: 'export circuit set(v: Uint<64>): [] {\n  «assert(state == State.UNSET, "Already set");»\n  «authority = disclose(publicKey(round as Field, secretKey()));»\n  value = disclose(v);\n  «state = State.SET;»\n}',
          notes: [
            ['assert(…)', 'Is the lock empty? If not, everything stops here and nothing changes.'],
            ['authority = …', 'Fetches the key, makes the fingerprint and stores only that.'],
            ['state = …', 'From now on the lock is taken.'],
          ],
        },
        {
          heading: 'Try the lock',
          body: [
            'Now it’s your turn. Watch what lands on the ledger and what stays on the device.',
          ],
          run: {
            bench: 'lock',
            circuits: ['set'],
            tasks: [
              {
                todo: 'Lock a number as Ana.',
                why: 'authority holds the fingerprint now. The key itself stayed with Ana.',
                needs: [{ circuit: 'set', who: 0 }],
              },
              {
                todo: 'Try to lock something as Ben.',
                why: 'The first assert stopped it on Ben’s device. Nothing was sent.',
                needs: [{ circuit: 'set', who: 1, refused: 'Already set' }],
              },
            ],
          },
        },
      ],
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
      learn: [
        {
          heading: 'How it recognises the owner',
          body: [
            'To open the lock you don’t show your key. The contract asks for it again, makes the fingerprint again and compares.',
            'So clear needs three things: a lock that is taken, the right fingerprint, and only then the change.',
          ],
          art: String.raw`
 stored             «7c41...»

 owner    ####  -->  7c41...  ok
 stranger ####  -->  e09a...  stop`,
        },
        {
          heading: 'Break in',
          body: ['Ana has locked the number 7.'],
          run: {
            bench: 'lock',
            circuits: ['clear'],
            before: [{ who: 0, circuit: 'set', args: { v: 7 } }],
            tasks: [
              {
                todo: 'Try to open it as Ben.',
                why: 'Ben’s key gives another fingerprint, so the check fails.',
                needs: [{ circuit: 'clear', who: 1, refused: 'Not the owner' }],
              },
              {
                todo: 'Open it as Ana.',
                why: 'Right key, same fingerprint. The key never left the device.',
                needs: [{ circuit: 'clear', who: 0 }],
              },
            ],
          },
        },
      ],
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
      learn: [
        {
          heading: 'What round is good for',
          body: [
            'Imagine the same person locks it again tomorrow. Same key, same label, so the same fingerprint would show up on the chain. Everyone could tell it’s the same person.',
            'clear therefore adds one to round, and round is part of the fingerprint.',
          ],
          art: String.raw`
 same person, same key

 round 0  -->  «7c41...»
 round 1  -->  «b2e8...»
 round 2  -->  «05fd...»`,
        },
        {
          heading: 'See it change',
          body: ['Ana has locked something. Remember the first characters of authority.'],
          run: {
            bench: 'lock',
            before: [{ who: 0, circuit: 'set', args: { v: 7 } }],
            tasks: [
              {
                todo: 'As Ana, open it and lock again.',
                why: 'Same person, same key, but another fingerprint, because round is one higher.',
                needs: [
                  { circuit: 'clear', who: 0 },
                  { circuit: 'set', who: 0 },
                ],
              },
            ],
          },
        },
      ],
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
      learn: [
        {
          heading: 'disclose is your OK',
          body: [
            'Whatever comes from a witness or into a circuit counts as private. If it would end up on the ledger, the compiler stops you.',
            'With disclose you say: I know this becomes public.',
          ],
          code: 'export circuit set(v: Uint<64>): [] {\n  assert(state == State.UNSET, "Already set");\n  authority = disclose(publicKey(round as Field, secretKey()));\n  «value = disclose(v);»\n  state = State.SET;\n}',
          notes: [
            ['v', 'Comes from the caller, so it’s private at first.'],
            ['disclose(v)', 'You allow it to become public.'],
            ['value = …', 'Now it’s on the ledger, for everyone to see.'],
          ],
        },
      ],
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
      learn: [
        {
          heading: 'The most important line of the lock',
          body: [
            'At this point the circuit has calculated a fingerprint from the caller’s key and put it in pk. On its own that does nothing: without a comparison, anyone could go on and open the lock.',
            'So compare it with authority, the fingerprint from locking. If they differ, stop. assert is made for this: nothing after it runs unless the condition is true.',
          ],
        },
      ],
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
