import { defineLesson } from '../types';

export default defineLesson({
  id: 101,
  title: 'Read your first contract',
  summary: 'The ledger is what everyone sees. Circuits are the rules for changing it.',
  docs: 'https://docs.midnight.network/compact/reference/writing',
  steps: [
    {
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
      kind: 'write',
      prompt: 'Your turn. Make this circuit add one to round',
      code: 'export circuit increment(): [] {\n  ____\n}',
      answers: ['round.increment(1);', 'round += 1;'],
      explain: 'A Counter also takes +=, which does the same.',
    },
  ],
});
