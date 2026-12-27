import { defineLesson } from '../types';

export default defineLesson({
  id: 101,
  title: 'Read your first contract',
  summary: 'The ledger is what everyone sees. Circuits are the rules for changing it.',
  docs: 'https://docs.midnight.network/compact/reference/writing',
  steps: [
    {
      learn: [
        {
          heading: 'Why does Midnight have its own language?',
          body: [
            'On most blockchains, every computer in the network runs a contract again and sees all of its inputs. That’s simple, but nothing can stay secret.',
            'On Midnight the contract runs on your own device. The network only gets a proof that you followed the rules. Compact is made for this: from the same code it builds both the rules and what’s needed to prove them.',
            'So when you read Compact, one question comes back again and again: who sees this? Three parts of the language answer it, and you meet them now.',
          ],
        },
      ],
      kind: 'read',
      heading: 'This is a whole contract',
      body: [
        'Compact is Midnight’s contract language. This contract keeps one public number and lets anyone add one to it.',
      ],
      code: 'import CompactStandardLibrary;\n\nexport ledger round: Counter;\n\nexport circuit increment(): [] {\n  round.increment(1);\n}',
      art: String.raw`
 ledger     «on the chain»
            everyone sees it

 circuit    «proves the change»
            runs with your inputs

 witness    «on your device»
            brings private data`,
    },
    {
      learn: [
        {
          heading: 'The state: ledger',
          body: ['One line says what the contract remembers.'],
          code: 'export ledger round: Counter;',
          notes: [
            ['export', 'Lets your app read it by its name.'],
            ['ledger', 'It lives on the chain, so everyone can see it.'],
            ['round', 'The name. You choose it.'],
            ['Counter', 'The type: a number that counts up and down.'],
          ],
        },
        {
          heading: 'The rule: circuit',
          body: [
            'Nobody can simply write to the ledger. They have to call a circuit, and every call brings a proof that the rule was followed.',
            'Why the detour? If anyone could write to the ledger, anyone could set the number to a million. The circuit is the only door, and it only lets through “one more”.',
          ],
          code: 'export circuit increment(): [] {\n  round.increment(1);\n}',
          notes: [
            [
              'increment()',
              'The name. Inputs would go between the brackets, but this one needs none.',
            ],
            [': []', 'What comes back: nothing.'],
            ['round.increment(1)', 'Adds one to round.'],
          ],
        },
        {
          heading: 'Now run it',
          body: ['This is the real contract, running in your browser. The ledger is next to it.'],
          run: {
            bench: 'counter',
            tasks: [
              {
                todo: 'Add one as Ana.',
                why: 'round went up. That’s all the network needs to know.',
                needs: [{ circuit: 'increment', who: 0 }],
              },
              {
                todo: 'Now add one as Ben.',
                why: 'That works too. No line in this contract asks who’s calling.',
                needs: [{ circuit: 'increment', who: 1 }],
              },
            ],
          },
        },
        {
          heading: 'The third part: witness',
          body: [
            'Some contracts need something private, like a secret key. A witness gets it from the user’s device.',
            'The counter doesn’t need one. You’ll meet your first witness at 00:30.',
          ],
        },
      ],
      kind: 'sort',
      prompt: 'Where does it belong?',
      labels: ['ledger', 'circuit', 'witness'],
      items: [
        ['A number everyone can read', 0],
        ['The rule for changing that number', 1],
        ['Fetching a secret key from your device', 2],
      ],
      explain: 'State, rules, private input. Every Compact contract is built from these.',
    },
    {
      kind: 'choice',
      prompt: 'What does export do in front of circuit increment?',
      code: 'export circuit increment(): [] {\n  round.increment(1);\n}',
      options: [
        'It makes the circuit an entry point users can call',
        'It publishes the caller’s name',
        'It copies the contract to another chain',
        'It makes the circuit free',
      ],
      explain: 'Circuits without export are helpers that only the contract itself can use.',
    },
    {
      kind: 'choice',
      prompt: 'What does [] after the brackets mean?',
      code: 'export circuit increment(): [] {',
      options: [
        'The circuit returns nothing',
        'The circuit returns a list',
        'The circuit is empty',
        'The result is encrypted',
      ],
      explain: '[] is the empty tuple: this circuit changes state and hands nothing back.',
    },
    {
      kind: 'order',
      prompt: 'Rebuild the contract',
      mono: true,
      lines: [
        'pragma language_version 0.29;',
        'import CompactStandardLibrary;',
        'export ledger round: Counter;',
        'export circuit increment(): [] {',
        'round.increment(1);',
      ],
      explain: 'Language version, library, state, then the rule that changes it.',
    },
    {
      learn: [
        {
          heading: 'Write the first line yourself',
          body: [
            'The circuit is there, but its counter is missing. Declare round as a Counter on the ledger, and let your app read it.',
            'Without this line the circuit would have nothing to add to: a circuit forgets everything when it’s done. Only what’s on the ledger is still there at the next call.',
          ],
          type: {
            code: '____\n\nexport circuit increment(): [] {\n  round.increment(1);\n}',
            answers: ['export ledger round: Counter;'],
            explain: 'export, ledger, name, type. Nearly every contract starts like this.',
          },
        },
        {
          heading: 'And now the rule',
          body: [
            'The counter exists, but so far nobody can change it. For that you write the line that does the work, inside the circuit.',
            'You say what should happen, in this form: name of the counter, a dot, the action, and in brackets by how much. Every line ends with a semicolon, so that the compiler knows where it stops.',
          ],
        },
      ],
      kind: 'write',
      prompt: 'Your turn. Make this circuit add one to round',
      code: 'export circuit increment(): [] {\n  ____\n}',
      answers: ['round.increment(1);', 'round += 1;'],
      explain: 'A Counter also takes +=, which does the same.',
    },
  ],
});
