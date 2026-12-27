import { defineLesson } from '../types';

export default defineLesson({
  id: 120,
  title: 'Build with blocks',
  summary: 'Put a check you need often into a module, and reuse it.',
  docs: 'https://docs.midnight.network/compact/reference/compact-reference',
  steps: [
    {
      learn: [
        {
          heading: 'Why reuse instead of copy?',
          body: [
            'You’ve now written the owner check in several contracts. Imagine you find a mistake in it. In how many files do you have to repair it, and will you find them all?',
            'Real projects have this problem on a large scale. That’s why they put parts that everyone needs into one place, test those especially well, and use them everywhere.',
            'In Compact such a part is called a module. At the end, protecting a circuit takes you a single line.',
          ],
        },
      ],
      kind: 'read',
      heading: 'Don’t write it twice',
      body: [
        'The lock, the token, the tip jar: all of them ask “is this the owner?” Whoever copies this code ten times will make a mistake once.',
        'A module is a box for code. You write it once, test it well, and use it in every contract.',
      ],
      art: String.raw`
        +-----------+
        |  «Ownable»  |
        +-----------+
         |    |    |
         v    v    v
     notice  shop  tip jar`,
    },
    {
      learn: [
        {
          heading: 'What’s in the box?',
          body: [
            'A module can hold fields, witnesses and circuits, like a small contract. From outside you only see what has export in front of it.',
          ],
          code: 'module Ownable {\n  import CompactStandardLibrary;\n\n  export ledger owner: Bytes<32>;\n\n  witness secretKey(): Bytes<32>;',
          notes: [
            ['module Ownable', 'A box with a name.'],
            ['export ledger', 'Visible outside.'],
            ['witness', 'Stays inside, but your app still has to answer it.'],
          ],
        },
        {
          heading: 'Two tools to hand out',
          body: ['claim makes someone the owner. assertOwner stops everybody else.'],
          code: '  export circuit claim(): [] {\n    owner = disclose(ownerKey(secretKey()));\n  }\n\n  export circuit assertOwner(): [] {\n    assert(owner == ownerKey(secretKey()), "Not the owner");\n  }',
          notes: [
            ['claim', 'Notes down the hash of a key.'],
            ['assertOwner', 'Compares, and stops if it doesn’t fit.'],
          ],
        },
      ],
      kind: 'fill',
      prompt: 'Which word starts the box?',
      code: '____ Ownable {\n  import CompactStandardLibrary;',
      options: ['module', 'circuit', 'struct', 'import'],
      explain: 'Everything between the braces belongs to the module Ownable.',
    },
    {
      learn: [
        {
          heading: 'Take it out of the box',
          body: [
            'import makes the exported names usable. The prefix shows where a name comes from.',
            'A module can also have its own file: Ownable.compact. Then you write its name in quotes after import.',
          ],
          code: 'import Ownable prefix Ownable_;\n\nexport { Ownable_owner }',
          notes: [
            ['prefix Ownable_', 'owner becomes Ownable_owner.'],
            ['export { … }', 'Shows this field to your app as well.'],
          ],
        },
        {
          heading: 'Bring it in',
          body: ['Import the module Ownable, with the prefix Ownable_.'],
          type: {
            code: '____\n\nexport { Ownable_owner }',
            answers: ['import Ownable prefix Ownable_;'],
            explain: 'From now on it’s Ownable_claim() and Ownable_assertOwner().',
          },
        },
      ],
      kind: 'fill',
      prompt: 'Which word puts Ownable_ in front of every name?',
      code: 'import Ownable ____ Ownable_;',
      options: ['prefix', 'export', 'as', 'from'],
      explain:
        'Two modules may both have a field called owner. With a prefix they don’t get in each other’s way.',
    },
    {
      learn: [
        {
          heading: 'One line of protection',
          body: ['A notice board. Anyone may read it, only the owner writes.'],
          run: {
            bench: 'notice',
            tasks: [
              {
                todo: 'Post as Ana.',
                why: 'Ana deployed the contract, and the constructor called Ownable_claim().',
                needs: [{ circuit: 'post', who: 0 }],
              },
              {
                todo: 'Post as Ben.',
                why: 'The message comes from inside the module.',
                needs: [{ circuit: 'post', who: 1, refused: 'Not the owner' }],
              },
            ],
          },
        },
      ],
      kind: 'choice',
      prompt: 'Where does Ownable_claim() belong?',
      options: [
        'In the constructor, so only whoever deploys becomes the owner',
        'In an exported circuit, so anyone can call it',
        'Nowhere, it runs by itself',
        'Into the app’s TypeScript',
      ],
      explain:
        'If you exported claim from your contract, the next visitor could take the board away from you.',
    },
    {
      kind: 'choice',
      prompt: 'You find a ready-made module online. What do you do first?',
      options: [
        'Read it, and check whether someone has reviewed it',
        'Use it, others do too',
        'Rename it',
        'Copy half of it',
      ],
      explain:
        'Its mistakes become yours. OpenZeppelin has modules for Compact, and the Midnight docs note that this library has no security audit yet.',
    },
    {
      learn: [
        {
          heading: 'Use what you’ve built',
          body: [
            'Right now anyone can call post and replace the notice. You don’t have to write the owner check again: the module has it ready, under the name assertOwner.',
            'Because of the prefix you call it Ownable_assertOwner(). It needs nothing in the brackets, since it gets the key from the device by itself.',
          ],
        },
      ],
      kind: 'write',
      prompt: 'Let only the owner post',
      code: 'export circuit post(text: Opaque<"string">): [] {\n  ____\n  notice = disclose(text);\n}',
      start: 'assertOwner();',
      answers: ['Ownable_assertOwner();'],
      explain:
        'It stands above the change. A check that comes afterwards would still work here, but nobody would see it at a glance.',
    },
  ],
});
