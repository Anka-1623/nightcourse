import { defineLesson } from '../types';

export default defineLesson({
  id: 10,
  title: 'Designing and reviewing contracts for security',
  summary: 'Write down what must always be true, then test the edges.',
  steps: [
    {
      learn: [
        {
          heading: 'The program did exactly what it said',
          body: [
            'Many large thefts from contracts weren’t break-ins. The attackers only pressed buttons that were there, in an order nobody had thought of.',
            'And a contract can’t simply be taken offline and repaired like a website. So you have to think of these things beforehand.',
            'There’s a method for that: first write down what must never happen, and then try to make it happen yourself.',
          ],
        },
      ],
      kind: 'read',
      heading: 'Start with invariants',
      body: [
        'An invariant is a rule that must hold no matter what happens.',
        'A program can follow its code perfectly and still miss one.',
      ],
      art: String.raw`
 ALWAYS TRUE

 [x] confirmed <= capacity
 [x] eligibility was checked
 [x] only admins reopen
 [ ] «what did we forget?»`,
    },
    {
      learn: [
        {
          heading: 'Break in, on purpose',
          body: [
            'Reviewing starts with bad manners. This contract sells tickets, one per person. Do what you shouldn’t.',
          ],
          run: {
            bench: 'show',
            tasks: [
              {
                todo: 'Buy two tickets as Ana.',
                why: 'The second one is refused: one ticket each.',
                needs: [
                  { circuit: 'buy', who: 0 },
                  { circuit: 'buy', who: 0, refused: 'One ticket' },
                ],
              },
              {
                todo: 'Go in as Ben without a ticket.',
                why: 'Refused. What must always be true, no matter who presses what, is called an invariant.',
                needs: [{ circuit: 'enter', who: 1, refused: 'No ticket' }],
              },
            ],
          },
        },
      ],
      kind: 'choice',
      prompt: 'Which one is an invariant for the workshop?',
      options: [
        'Confirmed reservations never exceed capacity',
        'The website is blue',
        'Most people arrive on time',
        'The fee is low today',
      ],
      explain: 'It must hold after every possible action.',
    },
    {
      kind: 'order',
      prompt: 'The defensive order for external calls',
      lines: ['Check the conditions', 'Update your own state', 'Call the external contract'],
      explain: 'Checks, effects, interactions.',
    },
    {
      kind: 'choice',
      prompt: 'Why update state before calling another contract?',
      options: [
        'It could call back in while your state is out of date',
        'It’s cheaper to read',
        'It hides the transaction',
        'It isn’t important',
      ],
      explain: 'That is reentrancy: control returns mid-operation.',
      art: String.raw`
  YOU              OTHER
   |---- pay ------->|
   |                 |
   |<--- pay me -----|
   |    «again!»       |
   |                 |
  balance not updated yet`,
    },
    {
      learn: [
        {
          heading: 'Test the stranger too',
          body: [
            'Ana locked this one. A good test checks two things: the right person gets in, and everyone else doesn’t.',
          ],
          run: {
            bench: 'lock',
            circuits: ['clear'],
            before: [{ who: 0, circuit: 'set', args: { v: 7 } }],
            tasks: [
              {
                todo: 'Try to open it as Ben.',
                why: 'If this had worked, the test would have found a hole.',
                needs: [{ circuit: 'clear', who: 1, refused: 'Not the owner' }],
              },
              {
                todo: 'Open it as Ana.',
                why: 'And this half matters as well. A door that never opens is broken too.',
                needs: [{ circuit: 'clear', who: 0 }],
              },
            ],
          },
        },
      ],
      kind: 'choice',
      prompt: 'How do you test that only admins can reopen registration?',
      options: [
        'Send a normal user’s request, see it refused, and check nothing changed',
        'Ask an admin to try it',
        'Read the website',
        'Reopen it and wait',
      ],
      explain: 'Test the refusal and the unchanged state.',
    },
  ],
});
