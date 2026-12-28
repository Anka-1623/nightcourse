import { defineLesson } from '../types';

export default defineLesson({
  id: 22,
  title: 'NIGHT and DUST',
  summary: 'NIGHT generates DUST. DUST pays the fees.',
  steps: [
    {
      learn: [
        {
          heading: 'Why two tokens instead of one?',
          body: [
            'On most chains you pay fees with the same token that people trade. If its price goes up, every click gets more expensive. And each time you pay, you have a little less of it.',
            'There’s also a privacy problem: whoever sees your fee payments sees a trail that leads to you.',
            'Midnight separates the two. You keep one token, and it produces the other, which is only there for fees. What that’s like in practice, you’ll try out in a moment.',
          ],
        },
      ],
      kind: 'read',
      heading: 'A battery, not a wallet',
      body: [
        'NIGHT is the public token. Holding it generates DUST, up to a cap.',
        'DUST is shielded, can’t be transferred, and is used up by fees.',
      ],
      art: String.raw`
  NIGHT              DUST
 +-------+      +--------------+
 |       | ---> | ########.... |]
 +-------+      +--------------+
  you keep it      «pays fees»`,
    },
    {
      learn: [
        {
          heading: 'Charge the battery',
          body: [
            'Choose how much NIGHT you have, then let time go by. A fee of 1 DUST is only an example, real fees vary.',
          ],
          toy: {
            id: 'dust',
            tasks: [
              {
                todo: 'Wait until it’s full.',
                why: '5 DUST for every NIGHT, after about seven days. Then it stops.',
                needs: ['full'],
              },
              {
                todo: 'Pay a fee.',
                why: 'Your NIGHT didn’t change. Only DUST was used, and it grows back.',
                needs: ['paid'],
              },
              {
                todo: 'Send your NIGHT away and wait.',
                why: 'Without NIGHT the DUST fades as fast as it grew.',
                needs: ['faded'],
              },
            ],
          },
        },
      ],
      kind: 'choice',
      prompt: 'Which one is consumed by transaction fees?',
      options: ['DUST', 'NIGHT', 'Both', 'Neither'],
      explain: 'You keep the NIGHT, and it keeps generating.',
    },
    {
      kind: 'calc',
      prompt: 'Double your NIGHT. Does DUST fill up faster?',
      options: [
        'No, it still takes about a week',
        'Yes, twice as fast',
        'Yes, instantly',
        'It never fills',
      ],
      explain: 'The rate and the cap grow together.',
    },
    {
      kind: 'sort',
      prompt: 'NIGHT or DUST?',
      labels: ['NIGHT', 'DUST'],
      items: [
        ['Unshielded', 0],
        ['Can’t be transferred', 1],
        ['Generates the other one', 0],
        ['Can decay', 1],
      ],
      explain: 'DUST decays when its backing NIGHT no longer supports it.',
    },
    {
      kind: 'choice',
      prompt: 'A sponsor covers a learner’s registration. What does the sponsor need?',
      options: [
        'A policy with limits on what it will cover',
        'The learner’s private key',
        'NIGHT from the learner',
        'Nothing at all',
      ],
      explain: 'The learner needs no NIGHT, but the sponsor’s DUST is finite.',
    },
  ],
});
