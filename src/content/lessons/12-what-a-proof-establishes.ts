import { defineLesson } from '../types';

export default defineLesson({
  id: 12,
  title: 'What a proof establishes',
  summary: 'The verifier learns that the statement holds, not why.',
  steps: [
    {
      learn: [
        {
          heading: 'Convince me without telling me',
          body: [
            'Usually you prove something by showing it: your ID, your bank statement, your password. The other person then knows more than they needed to.',
            'A zero-knowledge proof separates the two. The other person is sure that it’s true, and still doesn’t know the secret behind it.',
            'That sounds impossible, so don’t just believe it. In this lesson there’s a cave where you can try it for yourself. All of Midnight rests on this idea.',
          ],
        },
      ],
      kind: 'read',
      heading: 'Statement and witness',
      body: [
        'The statement is public. The witness is the private input that makes it true.',
        'The verifier checks a proof and never sees the witness.',
      ],
      art: String.raw`
 PRIVATE            PUBLIC
 witness            statement
 ##########    "is a member"
      |                |
      +---> PROOF ---->+
                       v
                  «verified»`,
    },
    {
      learn: [
        {
          heading: 'One statement, one secret',
          body: [
            'The statement: “Ana’s balance is above n.” The secret behind it stays on Ana’s device.',
          ],
          run: {
            bench: 'balance',
            tasks: [
              {
                todo: 'Ask with n = 20.',
                why: 'You’re sure of the statement and still don’t know the balance.',
                needs: [{ circuit: 'balanceExceeds', args: { n: 20 } }],
              },
            ],
          },
        },
      ],
      kind: 'choice',
      prompt: 'For the workshop, what is the witness?',
      options: [
        'The private credential and its fields',
        'The event name',
        'The list of approved issuers',
        'The verifier’s answer',
      ],
      explain: 'The private inputs the rule uses.',
    },
    {
      kind: 'read',
      heading: 'The room with two doors',
      body: [
        'A locked door joins two paths. Someone with the key can always leave by the exit you name.',
        'Without the key they have to guess. Ten correct guesses in a row: 1 in 1,024.',
      ],
      art: String.raw`
        +-----[«lock»]-----+
        |                |
        | A            B |
        |                |
        +------+  +------+
               |  |
              enter`,
    },
    {
      learn: [
        {
          heading: 'Stand in the cave',
          body: [
            'Inside, a door with a code connects both ways. You go in on one side, and I tell you on which side to come out.',
          ],
          toy: {
            id: 'cave',
            tasks: [
              {
                todo: 'You know the code. Pass five rounds.',
                why: 'A bluffer would get this far 1 time in 32. And you never said the code.',
                needs: ['known'],
              },
              {
                todo: 'Now bluff until you’re caught.',
                why: 'Luck helps for a round or two. With every round it gets harder.',
                needs: ['caught'],
              },
            ],
          },
        },
      ],
      kind: 'sort',
      prompt: 'Name the property',
      labels: ['Completeness', 'Soundness', 'Zero knowledge'],
      items: [
        ['An honest prover can convince you', 0],
        ['A false claim almost never passes', 1],
        ['You learn nothing extra about the witness', 2],
      ],
      explain: 'Three properties, three questions.',
    },
    {
      kind: 'choice',
      prompt: 'Someone ineligible got in with a valid proof. What do you check?',
      options: [
        'Soundness, and whether the rule left out a condition',
        'Only the proof’s file size',
        'The colour of the badge',
        'Whether the witness was published',
      ],
      explain: 'A sound system can faithfully prove a badly written rule.',
    },
  ],
});
