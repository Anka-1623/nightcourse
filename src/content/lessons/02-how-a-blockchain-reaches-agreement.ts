import { defineLesson } from '../types';

export default defineLesson({
  id: 2,
  title: 'How a Blockchain Reaches Agreement',
  summary: 'Validation checks the rules. Chain selection picks between valid histories.',
  steps: [
    {
      learn: [
        {
          heading: 'Who’s right when nobody’s in charge?',
          body: [
            'In the last lesson the bank disappeared, and thousands of computers took its place. That raises a new question: what if they don’t agree?',
            'Messages arrive late, two blocks turn up at once, and some participants cheat. Without a boss, there’s nobody to ask.',
            'So the network needs rules that lead everyone to the same result by themselves. You’ll meet two kinds: rules that say what’s allowed, and rules that choose between several allowed versions.',
          ],
        },
      ],
      kind: 'read',
      heading: 'Agreeing without a boss',
      body: [
        'Independent computers hear different messages at different times, and some may lie. That is the Byzantine Generals Problem.',
        'Consensus is how they still agree on one record.',
      ],
      art: String.raw`
        (A) -- attack --> (B)
         | \               |
         |   \             |
       attack  «retreat?»    |
         |         \       |
         v           \     v
        (C) <-- attack -- (D)`,
    },
    {
      kind: 'choice',
      prompt: 'What is the Byzantine Generals Problem about?',
      options: [
        'Agreeing even when some participants fail or mislead',
        'Encrypting messages between armies',
        'Choosing the richest participant',
        'Making blocks larger',
      ],
      explain: 'Honest participants need a way to coordinate despite conflicting information.',
    },
    {
      kind: 'sort',
      prompt: 'Which job is it?',
      labels: ['Validation', 'Chain selection'],
      items: [
        ['Is this input still unspent?', 0],
        ['Two valid blocks appeared. Which do we follow?', 1],
        ['Is the signature correct?', 0],
        ['Which history has the most work?', 1],
      ],
      explain: 'First check the rules, then choose between histories that pass.',
    },
    {
      kind: 'read',
      heading: 'Who gets to propose a block?',
      body: ['Every design answers this differently. In all of them, nodes still check the block.'],
      art: String.raw`
 PROOF OF WORK      «hash power»
 miners race for a low hash

 PROOF OF STAKE     «stake»
 stake weights who is eligible

 PROOF OF AUTHORITY «approval»
 a fixed set of operators`,
    },
    {
      learn: [
        {
          heading: 'Two blocks at once',
          body: [
            'A found a block, and everyone follows it. Now somebody on the other side of the world finds one too.',
          ],
          toy: {
            id: 'fork',
            tasks: [
              {
                todo: 'Let B find a block.',
                why: 'Both are valid. The network is split for a moment, and that’s normal.',
                needs: ['tie'],
              },
              {
                todo: 'Let B find the next one too.',
                why: 'More work, so everyone switches. A’s block isn’t wrong, it just no longer counts.',
                needs: ['switch'],
              },
            ],
          },
        },
      ],
      kind: 'choice',
      prompt: 'How does Bitcoin choose between valid histories?',
      options: [
        'The one with the most accumulated proof of work',
        'The one with the most transactions',
        'The one a majority of users like',
        'The oldest one',
      ],
      explain: 'Nodes apply the rules, then compare accumulated work.',
    },
    {
      kind: 'choice',
      prompt: 'How does Cardano pick who can produce a block?',
      options: [
        'Stake-weighted selection',
        'The fastest computer',
        'A company appoints them',
        'First come, first served',
      ],
      explain: 'Stake affects eligibility. The block still has to pass validation.',
    },
    {
      kind: 'choice',
      prompt: 'Who produces blocks under proof of authority?',
      options: [
        'Operators the network has approved',
        'Anyone with a graphics card',
        'Whoever holds the most tokens',
        'Random users',
      ],
      explain: 'So look at who can appoint or remove those operators.',
    },
    {
      kind: 'choice',
      prompt: 'Why wait for more confirmations?',
      options: [
        'Reversal risk falls as blocks stack on top',
        'The fee gets refunded',
        'The signature becomes valid',
        'The payment gets larger',
      ],
      explain: 'Rewriting older history means redoing all the work after it.',
      art: String.raw`
 [ block ]   3 confirmations
     |
 [ block ]
     |
 [«your tx»]
     |
 [ block ]`,
    },
  ],
});
