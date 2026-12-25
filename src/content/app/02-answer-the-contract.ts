import { defineLesson } from '../types';
import { js } from './js';

export default defineLesson({
  id: 402,
  title: 'Answer the contract',
  summary: 'A witness is a TypeScript function that hands private data to a circuit.',
  docs: 'https://docs.midnight.network/guides/private-state-witnesses',
  steps: [
    {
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
