import { defineLesson } from '../types';

export default defineLesson({
  id: 117,
  title: 'Before the clock strikes',
  summary: 'Let the network’s clock open and close things.',
  docs: 'https://docs.midnight.network/guides/security-best-practices',
  steps: [
    {
      learn: [
        {
          heading: '“Until Friday” is a rule as well',
          body: [
            'Ticket sales end, votes close, refunds open after 30 days. Many agreements depend on time, and people argue about it: whose watch counts?',
            'Your own computer’s clock is no help, because you could simply set it back. Everyone needs the same clock, and nobody may turn it alone.',
            'The network has one: every block carries a time. Here you’ll learn how a contract asks for it, and what happens in the one second that people love to argue about.',
          ],
        },
      ],
      kind: 'read',
      heading: 'A contract has no watch',
      body: [
        'A contract sleeps until someone calls it. It can’t wake up at 20:00 and close the box office.',
        'But when it’s called, it can ask: is it before 20:00 or after? Every block carries a time.',
      ],
      art: String.raw`
 18:00 ------- «20:00» ------- 22:00
                 |
   buy    ok     |   buy    no
   enter  no     |   enter  ok`,
    },
    {
      learn: [
        {
          heading: 'Time is a number',
          body: [
            'Computers count the seconds since 1 January 1970. This number is easy to compare, and it’s the same in every time zone.',
          ],
          art: String.raw`
 1 Jan 1970, 00:00               0
 1 Jan 2027, 20:00  «1798833600»
 one hour later     1798837200
                          +3600`,
        },
        {
          heading: 'Four questions',
          body: [
            'There’s no way to read the time itself. You can only ask how it compares to yours.',
            'Each one answers with true or false.',
          ],
          code: '  assert(blockTimeLt(deadline), "Sale is over");',
          notes: [
            ['blockTimeLt(t)', 'Is it before t?'],
            ['blockTimeLte(t)', 'Before t, or exactly t?'],
            ['blockTimeGt(t)', 'Is it after t?'],
            ['blockTimeGte(t)', 'Exactly t, or after?'],
          ],
        },
        {
          heading: 'Close the sale',
          body: ['Refuse everyone who comes at the deadline or later.'],
          type: {
            code: 'export circuit buy(): [] {\n  ____\n  sold.increment(1);\n}',
            answers: [
              'assert(blockTimeLt(deadline), "Sale is over");',
              'assert(!blockTimeGte(deadline), "Sale is over");',
            ],
            explain:
              '“Not at or after” is the same as “before”, so both ways of writing it are right.',
          },
        },
      ],
      kind: 'fill',
      prompt: 'Only before the deadline. Which question fits?',
      code: '  assert(____(deadline), "Sale is over");',
      options: ['blockTimeLt', 'blockTimeGte', 'blockTimeGt', 'blockTime'],
      explain: 'Lt is short for “less than”: the block’s time is smaller than the deadline.',
    },
    {
      learn: [
        {
          heading: 'Turn the clock',
          body: [
            'clock is the hour of the block that takes your call. Here you can change it, on a network nobody asks you.',
          ],
          run: {
            bench: 'deadline',
            tasks: [
              {
                todo: 'Buy at 18.',
                why: 'Before the deadline. sold went up.',
                needs: [{ circuit: 'buy', args: { clock: 18 } }],
              },
              {
                todo: 'Buy at 20.',
                why: 'Exactly on time is too late here.',
                needs: [{ circuit: 'buy', args: { clock: 20 }, refused: 'over' }],
              },
              {
                todo: 'Go in at 20.',
                why: 'The two circuits meet without a gap: one ends in the very second the other begins.',
                needs: [{ circuit: 'enter', args: { clock: 20 } }],
              },
            ],
          },
        },
      ],
      kind: 'choice',
      prompt: 'It’s exactly 20:00:00. blockTimeLt(deadline) says…',
      options: ['false', 'true', 'nothing until 20:01', 'It depends on the buyer’s clock'],
      explain:
        '20:00 isn’t smaller than 20:00. People will try exactly this second, so decide which side it belongs to.',
    },
    {
      kind: 'choice',
      prompt: 'Why is deadline a sealed field?',
      code: 'export sealed ledger deadline: Uint<64>;',
      options: [
        'So that nobody can move it after the sale has begun',
        'So that nobody can see it',
        'Because numbers have to be sealed',
        'To save a fee',
      ],
      explain:
        'Everyone can read it, but only the constructor could set it. A deadline that can move is only a suggestion.',
    },
    {
      kind: 'sort',
      prompt: 'Good use of the block’s time?',
      labels: ['Yes', 'No'],
      items: [
        ['Voting ends on Friday at noon', 0],
        ['The last digit of the time picks the winner', 1],
        ['Stop a race to the hundredth of a second', 1],
        ['Refunds open after 30 days', 0],
      ],
      explain:
        'Whoever makes a block has a little room with its time. For days and hours that doesn’t matter, for luck and split seconds it does.',
    },
    {
      learn: [
        {
          heading: 'The other side of the same line',
          body: [
            'buy works before the deadline, enter from the deadline on. Both look at the same moment, but from two sides.',
            'Which of the four questions fits? If you take “after”, nobody can do anything in the deadline second itself: sales are over and the doors still closed. So it has to include that second.',
          ],
        },
      ],
      kind: 'write',
      prompt: 'Let people in from the deadline on',
      code: 'export circuit enter(): [] {\n  ____\n  inside.increment(1);\n}',
      start: 'assert(blockTime() >= deadline, "Doors still closed");',
      answers: [
        'assert(blockTimeGte(deadline), "Doors still closed");',
        'assert(!blockTimeLt(deadline), "Doors still closed");',
      ],
      explain:
        'Gte includes the deadline itself, and buy excludes it. Together they cover every second exactly once.',
    },
  ],
});
