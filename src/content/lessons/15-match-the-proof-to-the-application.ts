import { defineLesson } from '../types';

export default defineLesson({
  id: 15,
  title: 'Match the proof to the application',
  summary: 'Correct math over the wrong data is still wrong.',
  steps: [
    {
      kind: 'read',
      heading: 'Garbage in, proof out',
      body: [
        'A proof can confirm that an audit total was calculated correctly. It can’t notice a record that was left out beforehand.',
      ],
      art: String.raw`
 submitted          reality
  120                120
   80                 80
                    «450» missing
 -----              -----
  200  proof: OK     650`,
    },
    {
      kind: 'sort',
      prompt: 'Does the proof cover it?',
      labels: ['Proof can show', 'Needs other evidence'],
      items: [
        ['The total was added up correctly', 0],
        ['No record was left out', 1],
        ['The ballot came from an eligible voter', 0],
        ['Nobody was pressured to vote', 1],
      ],
      explain: 'Always ask what the proof was given.',
    },
    {
      kind: 'choice',
      prompt: 'Eligible voters can prove eligibility. What else does the vote need?',
      options: [
        'A way to stop anyone voting twice',
        'Public names',
        'A larger proof',
        'A token price',
      ],
      explain: 'Eligibility and one ballot per person are different rules.',
    },
    {
      kind: 'choice',
      prompt: 'A batch is proven correct. Is its data also private?',
      options: [
        'Not necessarily. Those are separate properties',
        'Yes, always',
        'Yes, if it’s fast',
        'Only on Fridays',
      ],
      explain: 'Correct execution and confidentiality come from different design choices.',
    },
  ],
});
