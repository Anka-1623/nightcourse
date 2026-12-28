import { defineLesson } from '../types';

export default defineLesson({
  id: 19,
  title: 'Kachina and shared versus private state',
  summary: 'Private inputs can justify a public change, if the shared state allows it.',
  steps: [
    {
      learn: [
        {
          heading: 'How can others check what they can’t see?',
          body: [
            'Normally everyone in the network runs the contract with the same data and compares the results. With secret data that’s impossible, because nobody else has it.',
            'So the work is divided. The secret part runs on your device, and the network only gets the change you want and a proof that it follows the rules.',
            'This division is the heart of Midnight. When you write contracts later, you’ll ask yourself for every value: which side is it on?',
          ],
        },
      ],
      kind: 'read',
      heading: 'Two states, one contract',
      body: [
        'In the Kachina model, a contract uses your private data to propose a change that everyone can check.',
      ],
      art: String.raw`
 YOUR DEVICE      SHARED LEDGER
 +-----------+    +-----------+
 | ######### |    | seats: 1  |
 | ######### |    |           |
 +-----------+    +-----------+
       |                ^
       +--- «proof» ------+`,
    },
    {
      learn: [
        {
          heading: 'Two proofs, one state',
          body: [
            'This contract counts visitors by reading a number and writing it back plus one. Ana and Ben each make a correct proof.',
          ],
          run: {
            bench: 'visits',
            race: true,
            tasks: [
              {
                todo: 'Send both at the same moment.',
                why: 'The shared state had moved on when Ben’s proof arrived. It was right, just not any more.',
                needs: [{ circuit: 'visit', who: 1, refused: 'late' }],
              },
            ],
          },
        },
      ],
      kind: 'choice',
      prompt: 'Two people have valid proofs, but one seat is left. What happens?',
      options: [
        'The first success takes it; the second fails the seat check',
        'Both get in',
        'Neither gets in',
        'The seat is split',
      ],
      explain: 'Each action is checked against the state it meets.',
    },
    {
      kind: 'choice',
      prompt: 'Does the person who missed out still qualify as a member?',
      options: [
        'Yes. Eligibility and seat availability are separate',
        'No, the proof is destroyed',
        'No, they lose membership',
        'Only if they pay again',
      ],
      explain: 'Their credential is fine. The room is full.',
    },
    {
      kind: 'choice',
      prompt: 'When must a proposed change satisfy the rules?',
      options: [
        'When it is accepted, against the relevant shared state',
        'Only when it is written',
        'Only when the user signs in',
        'Never, if there is a proof',
      ],
      explain: 'State may have moved since you prepared it.',
    },
    {
      learn: [
        {
          heading: 'Look into both boxes',
          body: ['Every call has a public and a private side.'],
          run: {
            bench: 'lock',
            circuits: ['set'],
            tasks: [
              {
                todo: 'Lock a number as Ana.',
                why: 'The number and the fingerprint are on the shared side. The secret key is only on Ana’s.',
                needs: [{ circuit: 'set', who: 0 }],
              },
            ],
          },
        },
      ],
      kind: 'sort',
      prompt: 'Where does it live?',
      labels: ['Shared state', 'Private state'],
      items: [
        ['Seat counter', 0],
        ['Membership credential', 1],
        ['Registration open or closed', 0],
        ['Your birth date', 1],
      ],
      explain: 'Everyone needs the counter. Nobody needs your birth date.',
    },
  ],
});
