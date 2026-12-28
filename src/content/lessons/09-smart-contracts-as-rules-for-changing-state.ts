import { defineLesson } from '../types';

export default defineLesson({
  id: 9,
  title: 'Smart contracts as rules for changing state',
  summary: 'A contract checks conditions, then changes state or refuses.',
  steps: [
    {
      learn: [
        {
          heading: 'An agreement that carries itself out',
          body: [
            'A normal agreement is a piece of paper. If somebody doesn’t keep to it, you need a lawyer. A smart contract is a program that everyone can read, and it does what it says.',
            'That sounds like magic, but it’s quite simple: look at the rules, then change something, or don’t.',
            'This is the most important lesson before you write contracts yourself. Everything you’ll write in Compact follows this pattern.',
          ],
        },
      ],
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
      learn: [
        {
          heading: 'Be the visitor',
          body: [
            'A real contract with two seats. Every press is a request, and the contract checks before it changes anything.',
          ],
          run: {
            bench: 'event',
            tasks: [
              {
                todo: 'Buy as Ana and as Ben.',
                why: 'Request, check, change. Twice.',
                needs: [
                  { circuit: 'buy', who: 0 },
                  { circuit: 'buy', who: 1 },
                ],
              },
              {
                todo: 'Buy as Cem.',
                why: 'Request, check, and stop. Nothing changed.',
                needs: [{ circuit: 'buy', who: 2, refused: 'Sold out' }],
              },
            ],
          },
        },
      ],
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
      learn: [
        {
          heading: 'The last seat',
          body: ['Cem has bought one of the two seats. Ana and Ben both see “1 left”.'],
          run: {
            bench: 'event',
            before: [{ who: 2, circuit: 'buy', args: {} }],
            race: true,
            tasks: [
              {
                todo: 'Let both of them buy at the same moment.',
                why: 'The page showed the truth, but only as it was a moment ago.',
                needs: [{ circuit: 'buy', who: 1, refused: 'late' }],
              },
            ],
          },
        },
      ],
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
