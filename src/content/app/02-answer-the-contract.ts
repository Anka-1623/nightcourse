import { defineLesson } from '../types';
import { js } from './js';

export default defineLesson({
  id: 402,
  title: 'Answer the contract',
  summary: 'A witness is a TypeScript function that hands private data to a circuit.',
  docs: 'https://docs.midnight.network/guides/private-state-witnesses',
  steps: [
    {
      learn: [
        {
          heading: 'Where does the secret come from?',
          body: [
            'In the Compact lessons the contract asked for a secret key, and the lab simply had one. In your own app nobody hands it over. You have to write the part that answers.',
            'It’s a short function, but a lot depends on it. If it gives a different key next time, the person loses their ticket. If the key is easy to guess, someone else can use it.',
            'So here you learn both: how to answer, and how to make a key that’s worth something.',
          ],
        },
      ],
      kind: 'read',
      heading: 'The contract asks, your app answers',
      body: [
        'The contract says witness secretKey(): Bytes<32>. It has no body, because the answer comes from your app.',
        'Your function gets the private state and returns two things: the private state from now on, and the value.',
      ],
      art: String.raw`
 CIRCUIT            YOUR APP

 secretKey()  --->  looks it up
              <---  [«state», «key»]

 state   gets saved
 key     goes into the proof`,
    },
    {
      learn: [
        {
          heading: 'What the app remembers',
          body: [
            'Before you answer, decide what your app keeps on the device. Here it’s one thing: a key.',
          ],
          code: 'export type Secret = { readonly key: Uint8Array };',
          notes: [
            ['Secret', 'The name of the private state. You choose it.'],
            ['readonly', 'Nobody overwrites the key by accident.'],
            ['Uint8Array', 'Bytes, as the contract’s Bytes<32> wants them.'],
          ],
        },
        {
          heading: 'Read the first line of the answer',
          body: ['It looks long, but it only says what comes in and what goes out.'],
          code: '  secretKey: ({ privateState }: WitnessContext<Ledger, Secret>): [Secret, Uint8Array] => {',
          notes: [
            ['secretKey', 'The same name as in the contract.'],
            ['{ privateState }', 'In: what your app has stored.'],
            [
              '[Secret, Uint8Array]',
              'Out: the state to keep, then the value the contract asked for.',
            ],
          ],
        },
      ],
      kind: 'write',
      prompt: 'Give the contract its key. The private state stays as it is',
      code: 'export const witnesses = {\n  secretKey: ({ privateState }: WitnessContext<Ledger, Secret>): [Secret, Uint8Array] => {\n    ____\n  },\n};',
      answers: js(
        'return [privateState, privateState.key];',
        'return [{ ...privateState }, privateState.key];',
      ),
      explain: 'First the state, then the value. TypeScript complains if you swap them.',
    },
    {
      kind: 'choice',
      prompt:
        'In the contract it’s called secretKey, in your app you wrote secret_key. What happens?',
      options: [
        'The contract object can’t even be created',
        'The key is filled with zeros',
        'The first call fails on the network',
        'Nothing, the order is what counts',
      ],
      explain: 'The names have to match exactly. You notice right away and not in front of a user.',
    },
    {
      learn: [
        {
          heading: 'The key is the person',
          body: [
            'The contract doesn’t know names. Whoever brings the same key is the same person.',
          ],
          run: {
            bench: 'show',
            tasks: [
              {
                todo: 'Buy a ticket as Ana.',
                why: 'tickets holds a hash of Ana’s key.',
                needs: [{ circuit: 'buy', who: 0 }],
              },
              {
                todo: 'Go in as Ben.',
                why: 'Another key, another hash, no ticket.',
                needs: [{ circuit: 'enter', who: 1, refused: 'No ticket' }],
              },
              {
                todo: 'Go in as Ana.',
                why: 'It only worked because the key was still the same.',
                needs: [{ circuit: 'enter', who: 0 }],
              },
            ],
          },
        },
      ],
      kind: 'choice',
      prompt:
        'Someone writes a witness that makes a new random key on every call. What goes wrong with the ticket?',
      options: [
        'At the door the key is a different one, so the ticket isn’t found',
        'The ticket gets more expensive',
        'Everyone sees the key',
        'Nothing, random is always safer',
      ],
      explain:
        'Make a key once, save it in the private state, and return the saved one from then on.',
    },
    {
      learn: [
        {
          heading: 'Where a good key comes from',
          body: [
            'A key has to be impossible to guess. Birthdays, names and the current time aren’t.',
            'The browser has a source of real chance: crypto.getRandomValues. You hand it an empty list of bytes, and it fills it.',
          ],
          art: String.raw`
 new Uint8Array(4)
   [ 0,   0,   0,   0 ]
           |
   getRandomValues
           v
   [ «201», «17», «94», «230» ]

 a key has 32 of them`,
        },
        {
          heading: 'One line, 32 random numbers',
          body: [
            'The line has two parts. new Uint8Array(32) makes an empty list with 32 places, exactly as many as the contract’s Bytes<32> expects. getRandomValues fills it.',
            'You call it once, on the first visit. After that the app keeps the key and always gives the same one.',
          ],
        },
      ],
      kind: 'write',
      prompt: 'Make that key once: 32 random bytes',
      code: 'export const newSecret = (): Secret => ({\n  ____\n});',
      answers: [
        'key: crypto.getRandomValues(new Uint8Array(32)),',
        'key: crypto.getRandomValues(new Uint8Array(32))',
      ],
      explain:
        'crypto is built into the browser. Math.random() can be predicted, so never use it for a key.',
    },
    {
      kind: 'choice',
      prompt: 'Who can change what a witness returns?',
      options: [
        'Whoever runs the app on their device',
        'Only you, the developer',
        'Only the network',
        'Nobody, the compiler locks it',
      ],
      explain:
        'That’s why the circuit has to check everything it gets. In the lab you can let the device lie.',
    },
  ],
});
