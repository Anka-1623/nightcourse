import { defineLesson } from '../types';

export default defineLesson({
  id: 9,
  title: 'Smart contracts as rules for changing state',
  summary: 'A contract checks conditions, then changes state or refuses.',
  steps: [
    {
      kind: 'read',
      heading: 'Request, check, change',
      body: [
        'A workshop contract stores its capacity and how many seats are taken. Every request is checked against the current state.',
      ],
      art: String.raw`
 request seat
      |
      v
 +-----------------+
 | open?  eligible?|
 | seats > 0?      |
 +-----------------+
   |            |
  yes           no
   v            v
 «seats - 1»    refused`,
    },
    {
      kind: 'order',
      prompt: 'Trace one reservation',
      lines: [
        'A caller requests a seat',
        'The contract checks its rules',
        'The state changes',
        'The app shows the reservation',
      ],
      explain: 'The screen comes last. It only reflects the state.',
    },
    {
      kind: 'choice',
      prompt: 'One seat is left and your page still shows it. Are you in?',
      options: [
        'Not until your action is accepted against the current state',
        'Yes, the page says so',
        'Yes, if you clicked first',
        'Yes, if you refresh',
      ],
      explain: 'Someone else may already have changed the state.',
    },
    {
      kind: 'choice',
      prompt: 'Where should the capacity limit be enforced?',
      options: [
        'In the rules that accept a reservation',
        'On the website only',
        'In the confirmation email',
        'In the wallet',
      ],
      explain: 'A website can be bypassed. The contract can’t.',
    },
    {
      kind: 'choice',
      prompt: 'A contract needs to know if it rained. Where does that come from?',
      options: [
        'An outside source the app can evaluate or trust',
        'The contract already knows',
        'The block hash',
        'The gas fee',
      ],
      explain: 'Contracts only see the data they are given.',
    },
    {
      kind: 'choice',
      prompt: 'On Midnight, what could observers learn from an eligibility proof?',
      options: [
        'The result of the check, depending on what the app outputs',
        'Every field of the credential',
        'The applicant’s private key',
        'Nothing, whatever the app publishes',
      ],
      explain: 'The proof hides the fields. The app still decides its public outputs.',
    },
  ],
});
