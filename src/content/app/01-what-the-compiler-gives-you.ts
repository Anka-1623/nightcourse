import { defineLesson } from '../types';

export default defineLesson({
  id: 401,
  title: 'What the compiler gives you',
  summary: 'One contract becomes JavaScript for your app and keys for the proofs.',
  docs: 'https://docs.midnight.network/guides/compact-javascript-runtime',
  steps: [
    {
      learn: [
        {
          heading: 'Why isn’t the contract enough?',
          body: [
            'Your contract has good rules, but nobody can press a rule. People see a page, and the page is written in a language that knows nothing about Compact.',
            'So something has to translate between the two, and it has to be exact: if the page and the contract disagree about a single detail, nothing works.',
            'You don’t write this translation by hand. The compiler makes it, and in this lesson you look at what comes out and who needs which part.',
          ],
        },
      ],
      kind: 'read',
      heading: 'A contract is half an app',
      body: [
        'You wrote a contract that sells tickets. People need a page with a button, and the button has to reach the contract.',
        'The compiler builds the bridge. It turns your file into a folder, and your app works with what’s inside.',
      ],
      art: String.raw`
 show.compact
      |
      |  compact compile
      v
 managed/show/
   «contract/»  JavaScript and types
   «keys/»      make and check proofs
   «zkir/»      circuits for proving
   «compiler/»  a list of what belongs
              together`,
    },
    {
      learn: [
        {
          heading: 'Compile it',
          body: [
            'Your contract is show.compact, and the result should go to managed/show. You know the command from the lock.',
          ],
          type: {
            code: '$ ____',
            answers: [
              'compact compile show.compact managed/show',
              'compact compile +0.37.0 show.compact managed/show',
            ],
            shell: true,
            explain:
              'First the file, then the folder. If the folder doesn’t exist yet, it’s made for you.',
          },
        },
        {
          heading: 'Open the folder',
          body: ['Four folders, and each has its own reader.'],
          notes: [
            ['contract/', 'For your app: the circuits as JavaScript functions, and their types.'],
            [
              'keys/',
              'Two for each circuit. One makes the proof, the other one checks it on the network.',
            ],
            ['zkir/', 'The circuit in the language of the prover.'],
            ['compiler/', 'A packing list. It says which files were made together.'],
          ],
        },
      ],
      kind: 'sort',
      prompt: 'Which folder is it in?',
      labels: ['contract/', 'keys/', 'zkir/'],
      items: [
        ['The code your app imports', 0],
        ['What the network needs to check a proof', 1],
        ['The TypeScript types', 0],
        ['The circuit, written for the prover', 2],
      ],
      explain: 'Your app imports the first folder. The other two are there for the proofs.',
    },
    {
      learn: [
        {
          heading: 'Two languages, one value',
          body: [
            'Compact and TypeScript have different types. The compiler translates, and you only need to know what comes out.',
          ],
          art: String.raw`
 COMPACT        TYPESCRIPT

 Boolean        boolean
 Uint<32>       «bigint»      40n
 Counter        «bigint»      0n
 Bytes<32>      «Uint8Array»  32 bytes
 Set<...>       member(x)`,
        },
      ],
      kind: 'choice',
      prompt: 'Your contract has a Uint<32>. What do you get in TypeScript?',
      options: ['A bigint, like 40n', 'A number, like 40', 'A string, like "40"', 'A Uint8Array'],
      explain:
        'Compact’s numbers can be larger than a JavaScript number can hold, so all of them arrive as bigint.',
    },
    {
      kind: 'choice',
      prompt: 'And a Bytes<32>?',
      options: [
        'A Uint8Array with 32 entries',
        'A string with 32 letters',
        'A bigint',
        'An array of 32 strings',
      ],
      explain:
        'Bytes stay bytes. If you want to show them on a page, turn them into text yourself.',
    },
    {
      learn: [
        {
          heading: 'Faster, for testing',
          body: [
            'Making the keys takes the longest. Put --skip-zk right after compile, and the compiler leaves them out.',
          ],
          type: {
            code: '$ ____',
            answers: ['compact compile --skip-zk show.compact managed/show'],
            shell: true,
            explain:
              'Good for trying things out. Compile again without it before you go to a network.',
          },
        },
      ],
      kind: 'choice',
      prompt: 'With --skip-zk the compiler is much faster. What can’t you do with the result?',
      options: [
        'Make real proofs',
        'Call the circuits in a test',
        'Use the TypeScript types',
        'Read the ledger in a test',
      ],
      explain: 'It leaves out the keys. That’s fine while you test, but not for a network.',
    },
    {
      kind: 'choice',
      prompt:
        'You change the contract and compile again. You copy the new keys/ to your website, but forget compiler/. What happens?',
      options: [
        'Midnight.js sees that the keys aren’t on the list and won’t use them',
        'The network accepts both versions',
        'The missing list is made in the browser',
        'Only the page looks out of date',
      ],
      explain:
        'It compares every key with the list in compiler/. Copy keys/, zkir/ and compiler/ together.',
    },
  ],
});
