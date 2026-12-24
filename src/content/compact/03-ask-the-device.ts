import { defineLesson } from '../types';

export default defineLesson({
  id: 103,
  title: 'Ask the device, then check',
  summary: 'A witness brings private data into a circuit. Never trust it without a check.',
  docs: 'https://docs.midnight.network/compact/smart-contract-security',
  steps: [
    {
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
