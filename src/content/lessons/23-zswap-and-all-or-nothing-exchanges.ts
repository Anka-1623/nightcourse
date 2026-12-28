import { defineLesson } from '../types';

export default defineLesson({
  id: 23,
  title: 'Zswap and all-or-nothing exchanges',
  summary: 'Both sides settle together, or nothing does.',
  steps: [
    {
      learn: [
        {
          heading: 'Who goes first?',
          body: [
            'Two strangers want to swap something. Whoever hands over their part first has to hope that the other one keeps their word. That’s why there are so often middlemen who hold both parts and charge for it.',
            'It would be nicer if both things changed hands in the very same moment, or not at all. Then nobody would have to go first.',
            'On Midnight, Zswap takes care of this, and it can keep the details private as well. This is the last of the main lessons, and a lot from the earlier ones comes together here.',
          ],
        },
      ],
      kind: 'read',
      heading: 'No half trades',
      body: [
        'The radio crew offers 3 equipment credits for 2 workshop credits. Atomic means both legs settle, or neither.',
      ],
      art: String.raw`
 RADIO CREW            ARTFORCE
     | --- 3 equipment --> |
     |                     |
     | <-- 2 workshop ---- |

         «both or neither»`,
    },
    {
      learn: [
        {
          heading: 'Close the deal',
          body: ['Ana offers 10 MOON for 4 SUN. You make Ben’s offer.'],
          toy: {
            id: 'swap',
            tasks: [
              {
                todo: 'Put the two offers together.',
                why: 'Something is missing, and a transaction that doesn’t add up isn’t accepted. Nobody is left standing with half a trade.',
                needs: ['refused'],
              },
              {
                todo: 'Make it add up.',
                why: 'Now both moved in the same moment.',
                needs: ['done'],
              },
            ],
          },
        },
      ],
      kind: 'choice',
      prompt: 'Only one leg of the trade is present. What should happen?',
      options: [
        'Nothing settles',
        'The first leg settles',
        'The missing leg is guessed',
        'The fee doubles',
      ],
      explain: 'That is what atomic means.',
    },
    {
      kind: 'sort',
      prompt: 'Atomic or confidential?',
      labels: ['Atomicity', 'Confidentiality'],
      items: [
        ['Both transfers settle together', 0],
        ['Outsiders can’t see the terms', 1],
        ['No one is left half paid', 0],
      ],
      explain: 'You can have one without the other.',
    },
    {
      kind: 'choice',
      prompt: 'A matcher paired the offers off-chain. Does on-chain privacy erase what it saw?',
      options: [
        'No. It already has its view of the terms',
        'Yes, once it settles',
        'Yes, after a week',
        'Only if both sides agree',
      ],
      explain: 'How it stores that data is a separate concern.',
    },
    {
      kind: 'choice',
      prompt: '3 equipment for 2 workshop credits. What has to balance?',
      options: [
        'Each asset on its own',
        'The total number of credits',
        'The price in dollars',
        'The number of wallets',
      ],
      explain: '3 out and 3 in, 2 out and 2 in. They never have to be equal units.',
      art: String.raw`
              crew   artforce
 equipment     -3      +3   = 0
 workshop      +2      -2   = 0`,
    },
  ],
});
