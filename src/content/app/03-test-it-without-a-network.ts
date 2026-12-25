import { defineLesson } from '../types';
import { js } from './js';

export default defineLesson({
  id: 403,
  title: 'Test it without a network',
  summary: 'The compiled contract runs on your computer, so a test takes milliseconds.',
  docs: 'https://docs.midnight.network/guides/compact-javascript-runtime',
  steps: [
    {
      kind: 'read',
      heading: 'A theatre in memory',
      body: [
        'Midnight’s runtime can run your circuits right on your computer. You open a show, call buy and look at the ledger.',
        'The most useful tests try what isn’t allowed. If the contract refuses, it does its job.',
      ],
      code: "it('stops when the seats are gone', async () => {\n  await call('buy', ana);\n  await expect(call('buy', ben)).rejects.toThrow('Sold out');\n  expect(ledger(state).sold).toBe(1n);\n});",
      art: String.raw`
 one seat

 Ana  buy     ok       sold 1
 Ben  buy     «Sold out» sold 1

 4 tests, under a second`,
    },
    {
      kind: 'choice',
      prompt: 'What do you need for a test like this?',
      options: [
        'The compiled contract and the runtime',
        'A wallet with tNIGHT',
        'A proof server',
        'An account on Preprod',
      ],
      explain: 'The lab on this site works the same way, only in your browser.',
    },
    {
      kind: 'write',
      prompt: 'One ticket was sold. Check that the ledger says so',
      code: "it('sells a ticket', async () => {\n  await call('buy', ana);\n  ____\n});",
      answers: js(
        'expect(ledger(state).sold).toBe(1n);',
        'expect(ledger(state).sold).toEqual(1n);',
        'expect(ledger(state).sold).toStrictEqual(1n);',
        'expect(ledger(state).sold).toBe(BigInt(1));',
        'expect(ledger(state).sold).toEqual(BigInt(1));',
      ),
      explain: 'The n matters: sold is a bigint, and 1 isn’t the same as 1n.',
    },
    {
      kind: 'write',
      prompt: 'Ben has no ticket. Check that enter refuses him with “No ticket”',
      code: "it('keeps strangers out', async () => {\n  await call('buy', ana);\n  ____\n});",
      answers: js(
        "await expect(call('enter', ben)).rejects.toThrow('No ticket');",
        "await expect(call('enter', ben)).rejects.toThrowError('No ticket');",
        "await expect(() => call('enter', ben)).rejects.toThrow('No ticket');",
      ),
      explain: 'Always name the message. Otherwise the test also passes if something else breaks.',
    },
    {
      kind: 'choice',
      prompt: 'You forget the await in front of expect(...).rejects. What’s the danger?',
      options: [
        'The test can end before the check has run',
        'The contract sells two tickets',
        'The runtime sends a real transaction',
        'The error message gets translated',
      ],
      explain: 'Circuits return promises. A test that doesn’t wait can be green and prove nothing.',
    },
    {
      kind: 'choice',
      prompt: 'All tests are green. What have you still not tried?',
      options: [
        'Proofs, fees and the wallet',
        'Whether a second ticket is refused',
        'Whether the counter goes up',
        'Whether strangers stay out',
      ],
      explain: 'For that you need a network: first one on your own computer, then Preprod.',
    },
  ],
});
