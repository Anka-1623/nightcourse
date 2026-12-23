import { defineLesson } from '../types';

export default defineLesson({
  id: 12,
  title: 'What a proof establishes',
  summary: 'The verifier learns that the statement holds, not why.',
  steps: [
    {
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
