import { defineLesson } from '../types';
import { js } from './js';

export default defineLesson({
  id: 403,
  title: 'Test it without a network',
  summary: 'The compiled contract runs on your computer, so a test takes milliseconds.',
  docs: 'https://docs.midnight.network/guides/compact-javascript-runtime',
  steps: [
    {
      learn: [
        {
          heading: 'Why test if you can just try it?',
          body: [
            'You could deploy the contract and click around. But each click would take a proof, a fee and some patience, and after every change you’d have to start over.',
            'And above all, a deployed contract can’t simply be corrected. A mistake you find there has already happened.',
            'A test does the clicking for you, in milliseconds and as often as you like. You write down once what should happen, and from then on the computer keeps watch.',
          ],
        },
      ],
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
      learn: [
        {
          heading: 'First by hand',
          body: [
            'A test is nothing but this: press a button, look at the result. This theatre has two seats.',
          ],
          run: {
            bench: 'show',
            tasks: [
              {
                todo: 'Sell both seats, to Ana and to Ben.',
                why: 'sold is 2. A test would check exactly this number.',
                needs: [
                  { circuit: 'buy', who: 0 },
                  { circuit: 'buy', who: 1 },
                ],
              },
              {
                todo: 'Now try something that must not work: buy as Cem.',
                why: 'Refused, with the right message. That’s a passed test.',
                needs: [{ circuit: 'buy', who: 2, refused: 'Sold out' }],
              },
            ],
          },
        },
      ],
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
      learn: [
        {
          heading: 'How a test is built',
          body: ['Read it like a sentence: it sells a ticket.'],
          code: "it('sells a ticket', async () => {\n  await call('buy', ana);",
          notes: [
            ["it('…')", 'The name. You see it when the test fails, so say what should happen.'],
            ['async', 'There is something to wait for inside.'],
            ['await', 'Wait until it’s finished, then go on.'],
            ["call('buy', ana)", 'Our helper: the circuit, and whose key.'],
          ],
        },
        {
          heading: 'Now say what you expect',
          body: [
            'The first line buys a ticket. But a test that only does something proves nothing. It needs a sentence that can be wrong.',
            'That’s expect: what’s really there goes in the brackets, what should be there goes into toBe. If the two differ, the test fails and shows you both.',
          ],
        },
      ],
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
      learn: [
        {
          heading: 'Expecting a no',
          body: ['When a circuit refuses, it throws an error. In this test, that’s good news.'],
          code: "  await expect(call('buy', ben)).rejects.toThrow('Sold out');",
          notes: [
            ['expect(…)', 'What is being watched: the whole call.'],
            ['.rejects', 'It has to fail. If it goes through, the test fails.'],
            [".toThrow('Sold out')", 'And with this message.'],
          ],
        },
      ],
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
      learn: [
        {
          heading: 'Run them',
          body: ['The project has a script called test. npm starts it for you.'],
          type: {
            code: '$ ____',
            answers: ['npm test', 'npm run test', 'npm t'],
            shell: true,
            explain: 'Do it after every change. It takes a second and costs nothing.',
          },
        },
      ],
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
