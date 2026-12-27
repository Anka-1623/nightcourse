import { defineLesson } from '../types';

export default defineLesson({
  id: 103,
  title: 'Ask the device, then check',
  summary: 'A witness brings private data into a circuit. Never trust it without a check.',
  docs: 'https://docs.midnight.network/compact/smart-contract-security',
  steps: [
    {
      learn: [
        {
          heading: 'Where do secrets come from?',
          body: [
            'A lock has to know your key, a payment has to know your balance. But neither may be on the ledger, because everyone reads that. So how does a circuit get at it?',
            'It asks your device. The answer stays there, and the proof is made there too. In Compact such a question is called a witness.',
            'There’s a catch: the device belongs to the user, and users can cheat. That’s why this lesson has two parts, asking and checking.',
          ],
        },
      ],
      kind: 'read',
      heading: 'A witness has no body',
      body: [
        'The contract only declares it. The code that answers is TypeScript, running in the app on the user’s own device.',
        'Every user can run a different version of that code.',
      ],
      code: 'witness secretKey(): Bytes<32>;',
      art: String.raw`
 YOUR DEVICE         CIRCUIT
 +-----------+    +-----------+
 | secretKey | -> |  «assert»   |
 | ######### |    |  the rule |
 +-----------+    +-----------+
                       |
                       v
                     proof`,
    },
    {
      learn: [
        {
          heading: 'Someone has to answer',
          body: [
            'The contract knows the name of the witness and what kind of answer it gets. How the answer comes about is up to the app.',
          ],
          code: 'witness getBalance(): Uint<64>;',
          notes: [
            ['witness', 'No { } after it: the code isn’t here.'],
            ['getBalance()', 'The question.'],
            ['Uint<64>', 'The kind of answer: a whole number, 0 or more.'],
          ],
          art: String.raw`
 circuit   "getBalance?"
               |
 app       looks it up  «64»
               |
 circuit   64 > 20 ?    «yes»`,
        },
        {
          heading: 'Ask Ana’s device',
          body: [
            'You are an app. You don’t get to see Ana’s balance, only whether it’s above a number you choose.',
          ],
          run: {
            bench: 'balance',
            tasks: [
              {
                todo: 'Ask with n = 20.',
                why: 'The device brought the balance, the circuit compared, and you got one word. The number itself is hidden behind ######.',
                needs: [{ circuit: 'balanceExceeds', args: { n: 20 } }],
              },
              {
                todo: 'Now find a number where the answer is no.',
                why: 'Still no balance in sight. But you do know a little more than before.',
                needs: [{ circuit: 'balanceExceeds', gives: 'false' }],
              },
            ],
          },
        },
      ],
      kind: 'choice',
      prompt: 'Why can’t a contract trust what a witness returns?',
      options: [
        'Users can run any code they like behind it',
        'Witnesses are always wrong',
        'The network edits the answer',
        'Witness answers are public',
      ],
      explain: 'The proof covers the circuit. The code behind the witness is outside it.',
    },
    {
      learn: [
        {
          heading: 'So the circuit checks',
          body: [
            'Anything can come back from a device. The contract stays safe because it tests the answer before it uses it.',
          ],
          code: '  const pk = publicKey(round as Field, secretKey());\n  «assert(authority == pk, "Not the owner");»',
          notes: [
            ['secretKey()', 'The device’s answer. It may be a lie.'],
            ['publicKey(…)', 'Turns the answer into a fingerprint.'],
            ['assert(…)', 'Compares it with the stored one. If they differ, the call ends here.'],
          ],
        },
        {
          heading: 'Let the device lie',
          body: [
            'This contract shares an amount between people. The device divides, the circuit checks the result.',
          ],
          run: {
            bench: 'split',
            tasks: [
              {
                todo: 'Split 17 between 5, honestly.',
                why: 'each and rest came from the device, and they passed the check.',
                needs: [{ circuit: 'split', cheat: false, args: { total: 17, people: 5 } }],
              },
              {
                todo: 'Set the device to “Lying” and split again.',
                why: 'The device claimed something wrong, and an assert caught it. That’s how you work with witnesses.',
                needs: [{ circuit: 'split', cheat: true, refused: '' }],
              },
            ],
          },
        },
      ],
      kind: 'choice',
      prompt: 'Which line does the checking?',
      code: '  const pk = publicKey(round as Field, secretKey());\n  assert(authority == pk, "Not the owner");',
      options: [
        'assert(authority == pk, …)',
        'const pk = publicKey(…)',
        'secretKey()',
        'round as Field',
      ],
      explain: 'With the wrong key the comparison fails, and there is no valid proof to submit.',
    },
    {
      learn: [
        {
          heading: 'A witness in disguise',
          body: [
            'Compact has ownPublicKey(). It sounds like a safe way to learn who’s calling. But the user’s device answers this one too, and it can say what it likes.',
            'If it matters who’s calling, ask for a secret key and compare fingerprints.',
          ],
        },
      ],
      kind: 'choice',
      prompt: 'Can ownPublicKey() prove who is calling?',
      options: [
        'No. It is a witness too, so check the caller another way first',
        'Yes, it is built in',
        'Yes, if the user is online',
        'Only on test networks',
      ],
      explain: 'The docs warn against using it to verify the caller.',
    },
    {
      kind: 'sort',
      prompt: 'Who runs it?',
      labels: ['User’s device', 'Checked by the network'],
      items: [
        ['The TypeScript behind a witness', 0],
        ['The proof that the rule was followed', 1],
        ['Looking up the secret key', 0],
      ],
      explain:
        'Private work happens locally. The network only sees the proof and the public result.',
    },
    {
      learn: [
        {
          heading: 'What exactly may get out?',
          body: [
            'An app wants to know if somebody has enough money, for example before renting out a car. It doesn’t have to know how much it is.',
            'So the circuit compares on the device and returns only the result. But the result comes from a secret, so it counts as secret too. You have to allow it to leave.',
            'Mind where you put disclose(): around getBalance() it would release the whole balance, around the comparison only a yes or no.',
          ],
        },
      ],
      kind: 'write',
      prompt: 'This returns a comparison with a secret balance. Say that the answer may be public',
      code: 'export circuit balanceExceeds(n: Uint<64>): Boolean {\n  ____\n}',
      start: 'return getBalance() > n;',
      answers: [
        'return disclose(getBalance() > n);',
        'return disclose(n < getBalance());',
        'return disclose((getBalance() > n));',
        'return disclose(getBalance()) > n;',
        'return n < disclose(getBalance());',
      ],
      explain:
        'Around the comparison is best: then only the yes or no is declared public, not the balance.',
    },
  ],
});
