import { defineLesson } from '../types';

export default defineLesson({
  id: 102,
  title: 'Private unless you say so',
  summary: 'The compiler stops private data from reaching the ledger until you write disclose().',
  docs: 'https://docs.midnight.network/compact/reference/explicit-disclosure',
  steps: [
    {
      kind: 'read',
      heading: 'This contract does not compile',
      body: [
        'Circuit arguments count as private. Writing one to the ledger would publish it, so the compiler stops and asks if you meant it.',
      ],
      code: 'export circuit storeMessage(newMessage: Opaque<"string">): [] {\n  message = newMessage;\n}',
      art: String.raw`
 newMessage          message
 «private»    --X-->  public

 potential witness-value
 disclosure must be declared
 but is not`,
    },
    {
      kind: 'fill',
      prompt: 'Make it compile',
      code: 'export circuit storeMessage(newMessage: Opaque<"string">): [] {\n  message = ____(newMessage);\n}',
      options: ['disclose', 'publish', 'export', 'witness'],
      explain: 'disclose() tells the compiler this value is meant to be public.',
    },
    {
      kind: 'choice',
      prompt: 'What does disclose() do on its own?',
      options: [
        'Nothing is published. It only allows the value to become public',
        'It sends the value to the chain right away',
        'It encrypts the value',
        'It asks the user for permission',
      ],
      explain:
        'It only lets the value leave the circuit. Writing it to the ledger is what everyone sees.',
    },
    {
      kind: 'choice',
      prompt: 'Best place for disclose()?',
      options: [
        'As close as possible to where the value becomes public',
        'At the very top, around every input',
        'Only in the user interface',
        'In a comment',
      ],
      explain: 'Disclosed too early, a value can slip out along a path you didn’t think of.',
    },
    {
      kind: 'sort',
      prompt: 'Does the compiler treat it as private?',
      labels: ['Private', 'Public'],
      items: [
        ['An argument of an exported circuit', 0],
        ['A value returned by a witness', 0],
        ['A ledger field', 1],
        ['A number calculated from a secret', 0],
      ],
      explain: 'Anything derived from private data stays private too.',
    },
    {
      kind: 'write',
      prompt: 'The compiler stopped at this line. Fix it',
      code: 'export circuit storeMessage(newMessage: Opaque<"string">): [] {\n  ____\n}',
      start: 'message = newMessage;',
      answers: ['message = disclose(newMessage);'],
      explain: 'You’ll write this word in almost every contract.',
    },
  ],
});
