import { defineLesson } from '../types';

export default defineLesson({
  id: 102,
  title: 'Private unless you say so',
  summary: 'The compiler stops private data from reaching the ledger until you write disclose().',
  docs: 'https://docs.midnight.network/compact/reference/explicit-disclosure',
  steps: [
    {
      learn: [
        {
          heading: 'How do secrets get out?',
          body: [
            'Most data leaks aren’t clever attacks. Somebody saved a field too many, and nobody noticed. On a blockchain that’s worse, because what’s written there can’t be deleted.',
            'Compact therefore turns it around. Everything that comes from the user is private to begin with, and you have to say so if something may become public. If you forget it, you get an error message and not a leak.',
            'You’ll now see that error, understand it, and fix it.',
          ],
        },
      ],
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
      learn: [
        {
          heading: 'What the compiler saw',
          body: [
            'Elsewhere you notice a leak when it’s too late. Compact looks for it before the contract ever runs: can something private get onto the ledger?',
          ],
          code: 'export circuit storeMessage(newMessage: Opaque<"string">): [] {\n  «message = newMessage;»\n}',
          notes: [
            ['newMessage', 'Comes from the caller, so it counts as private.'],
            [
              'Opaque<"string">',
              'A piece of text. The contract can store it, but can’t look inside.',
            ],
            ['message = …', 'The ledger, where everyone reads along.'],
          ],
        },
        {
          heading: 'Say that you mean it',
          body: [
            'disclose() tells the compiler: this may become public. It’s a permission and doesn’t send anything. The = in front of it does the publishing.',
          ],
          code: 'export circuit storeMessage(newMessage: Opaque<"string">): [] {\n  message = «disclose(newMessage)»;\n}',
        },
        {
          heading: 'Put it on the chain',
          body: ['Type any message and look at what everyone sees.'],
          run: {
            bench: 'message',
            tasks: [
              {
                todo: 'Store a message as Ana.',
                why: 'Your text is under “Everyone sees”, word for word. That’s what you allowed.',
                needs: [{ circuit: 'storeMessage', who: 0 }],
              },
              {
                todo: 'Overwrite it as Ben.',
                why: 'The ledger holds the new text now. The old one can still be found in the chain’s history.',
                needs: [{ circuit: 'storeMessage', who: 1 }],
              },
            ],
          },
        },
      ],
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
      learn: [
        {
          heading: 'Private rubs off',
          body: [
            'Calculate something from a private value, and the result is private too. Otherwise a secret could slip out in pieces.',
          ],
          code: '  return disclose(getBalance() > n);',
          notes: [
            ['getBalance()', 'From the device: private.'],
            ['… > n', 'Made from it: still private.'],
            ['disclose(…)', 'Only now may the answer get out.'],
          ],
        },
      ],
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
      learn: [
        {
          heading: 'Why you write this by hand',
          body: [
            'The compiler could add disclose() by itself. It doesn’t do that on purpose: only you know whether a message is meant for everyone or slipped in by accident.',
            'Here the case is clear. The contract is a public notice board, so the message is allowed to be seen. Put your permission around the value, right where it goes to the ledger.',
          ],
        },
      ],
      kind: 'write',
      prompt: 'The compiler stopped at this line. Fix it',
      code: 'export circuit storeMessage(newMessage: Opaque<"string">): [] {\n  ____\n}',
      start: 'message = newMessage;',
      answers: ['message = disclose(newMessage);'],
      explain: 'You’ll write this word in almost every contract.',
    },
  ],
});
