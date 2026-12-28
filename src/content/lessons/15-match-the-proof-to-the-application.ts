import { defineLesson } from '../types';

export default defineLesson({
  id: 15,
  title: 'Match the proof to the application',
  summary: 'Correct math over the wrong data is still wrong.',
  steps: [
    {
      learn: [
        {
          heading: 'Proven, but is it true?',
          body: [
            '“Mathematically proven” sounds final. But a proof only says that a calculation was done correctly with certain numbers. Where the numbers come from is another matter.',
            'If someone enters a wrong age, you get a flawless proof about a wrong age.',
            'So before you build something with proofs, ask two things: what exactly do I need to know, and can a proof show that at all?',
          ],
        },
      ],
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
      learn: [
        {
          heading: 'What the proof can’t see',
          body: [
            'A proof shows that the calculation was done correctly. It doesn’t know if the number that went in was true.',
          ],
          art: String.raw`
 real age     15
 typed in     «25»
      |
      v
 25 >= 18  ?  yes
      |
      v
 proof        «valid»

 so who signed the 25?`,
        },
      ],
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
      learn: [
        {
          heading: 'Eligible, but how often?',
          body: [
            'Ben is on the list and can prove it. That alone wouldn’t stop Ben from coming back.',
          ],
          run: {
            bench: 'members',
            circuits: ['enter'],
            before: [{ who: 0, circuit: 'add', args: { member: 1 } }],
            tasks: [
              {
                todo: 'Enter as Ben.',
                why: 'Proven, and no name shown.',
                needs: [{ circuit: 'enter', who: 1 }],
              },
              {
                todo: 'Enter as Ben again.',
                why: 'A second rule did that: each member only once. The proof of membership didn’t include it.',
                needs: [{ circuit: 'enter', who: 1, refused: 'Already entered' }],
              },
            ],
          },
        },
      ],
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
