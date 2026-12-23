import { defineLesson } from '../types';

export default defineLesson({
  id: 10,
  title: 'Designing and reviewing contracts for security',
  summary: 'Write down what must always be true, then test the edges.',
  steps: [
    {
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
