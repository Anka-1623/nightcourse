import { defineLesson } from '../types';

export default defineLesson({
  id: 118,
  title: 'One step at a time',
  summary: 'Give a contract phases, and allow each action only in its own.',
  docs: 'https://docs.midnight.network/compact/reference/compact-reference',
  steps: [
    {
      learn: [
        {
          heading: 'Right action, wrong moment',
          body: [
            'Opening an envelope is fine. Bidding is fine. But if somebody bids after they’ve seen an opened envelope, the auction is a fraud, although every single step was allowed.',
            'So for many contracts it isn’t enough to check who’s calling and with what. They also have to know what’s allowed right now.',
            'Votes, games, sales and escrow all have such phases. You build one with the enum from earlier and one assert per circuit.',
          ],
        },
      ],
      kind: 'read',
      heading: 'An auction has an order',
      body: [
        'First everyone bids, then the envelopes are opened, then it’s over. If someone could bid after the opening, the game would be unfair.',
        'So the contract remembers which phase it’s in, and every circuit asks for it first.',
      ],
      art: String.raw`
 «BIDDING»      bid
    |
    |  next
    v
 REVEALING    reveal
    |
    |  next
    v
 DONE         nothing any more`,
    },
    {
      learn: [
        {
          heading: 'Name the phases',
          body: [
            'You could write 0, 1 and 2. But in a year nobody will know what 1 was, so give them names.',
          ],
          code: 'export enum Phase { BIDDING, REVEALING, DONE }',
          notes: [
            ['enum', 'A list of all possible names.'],
            ['Phase', 'The name of the new type.'],
            ['BIDDING, …', 'In any order. The first one is where a new field starts.'],
          ],
        },
        {
          heading: 'Ask first, then act',
          body: ['The current phase is on the ledger. The first line of a circuit compares it.'],
          code: '  assert(phase == Phase.BIDDING, "Bidding is over");',
          notes: [
            ['phase', 'Where the contract is right now.'],
            ['Phase.BIDDING', 'The type, a dot, the name.'],
          ],
        },
        {
          heading: 'Guard the opening',
          body: ['Envelopes may only be opened in the phase REVEALING.'],
          type: {
            code: 'export circuit reveal(amount: Uint<64>): [] {\n  ____\n  const me = disclose(bidderId(secretKey()));',
            answers: [
              'assert(phase == Phase.REVEALING, "Not the time to reveal");',
              'assert(Phase.REVEALING == phase, "Not the time to reveal");',
            ],
            explain: 'One line at the top, and the whole circuit belongs to one phase.',
          },
        },
      ],
      kind: 'fill',
      prompt: 'Which word lists the phases?',
      code: 'export ____ Phase { BIDDING, REVEALING, DONE }',
      options: ['enum', 'struct', 'ledger', 'circuit'],
      explain: 'An enum is a list of names. A value of this type is always exactly one of them.',
    },
    {
      learn: [
        {
          heading: 'Run an auction',
          body: [
            'Ana is the host. Ben and Cem bid. Every bid is sealed with a salt that stays on the device.',
          ],
          run: {
            bench: 'auction',
            tasks: [
              {
                todo: 'Bid 40 as Ben and 55 as Cem.',
                why: 'Two seals, no numbers.',
                needs: [
                  { circuit: 'bid', who: 1, args: { amount: 40 } },
                  { circuit: 'bid', who: 2, args: { amount: 55 } },
                ],
              },
              {
                todo: 'Open Ben’s bid too early.',
                why: 'Not the right phase, so nothing happens.',
                needs: [{ circuit: 'reveal', who: 1, refused: 'Not the time' }],
              },
              {
                todo: 'Move on as Ana, then open Ben’s 40.',
                why: 'highest is 40 for now, and Ben leads.',
                needs: [
                  { circuit: 'next', who: 0 },
                  { circuit: 'reveal', who: 1, args: { amount: 40 } },
                ],
              },
              {
                todo: 'Open Cem’s 55.',
                why: 'Cem leads. The phase made sure that nobody could react to Ben’s 40.',
                needs: [{ circuit: 'reveal', who: 2, args: { amount: 55 } }],
              },
            ],
          },
        },
      ],
      kind: 'choice',
      prompt: 'Why can’t Ben open the bid while others are still bidding?',
      options: [
        'Whoever bids later could simply add 1',
        'The ledger has no room for it',
        'Ben’s salt isn’t ready',
        'A phase has to last an hour',
      ],
      explain: 'The seal protects the amount, and the phase protects the moment. You need both.',
    },
    {
      kind: 'order',
      prompt: 'Put the auction in order',
      lines: [
        'Everyone seals a bid',
        'The host moves on to REVEALING',
        'Everyone opens their own bid',
        'The host moves on to DONE',
      ],
      explain: 'There’s no way back. next only ever goes forward.',
    },
    {
      learn: [
        {
          heading: 'Who may turn the page?',
          body: [
            'Here only the host can. The question mark is a short “if”: when it’s BIDDING, go to REVEALING, otherwise to DONE.',
          ],
          code: '  assert(host == bidderId(secretKey()), "Not the host");\n  assert(phase != Phase.DONE, "Already done");\n  phase = phase == Phase.BIDDING ? Phase.REVEALING : Phase.DONE;',
          notes: [
            ['host == …', 'The same check as in the lock.'],
            ['!=', 'Not equal.'],
            ['a ? b : c', 'If a, then b, else c.'],
          ],
        },
      ],
      kind: 'choice',
      prompt: 'Ana, the host, disappears after the bidding. What happens?',
      options: [
        'The auction is stuck, unless a deadline can move it on too',
        'The network picks a new host',
        'It moves on after an hour',
        'The highest bid wins at once',
      ],
      explain:
        'In every phase, ask who can end it. With blockTimeGte, anyone could do it once the time is up.',
    },
    {
      learn: [
        {
          heading: 'Close the back door',
          body: [
            'reveal is guarded already. But if bid isn’t, someone waits until all envelopes are open, reads the highest amount and bids one more.',
            'So the first line of bid has to ask whether it’s still time for bids. Put it at the top, before anything is calculated or stored.',
          ],
        },
      ],
      kind: 'write',
      prompt: 'Only accept a bid in the right phase',
      code: 'export circuit bid(amount: Uint<64>): [] {\n  ____\n  const me = disclose(bidderId(secretKey()));',
      start: 'assert(phase == BIDDING, "Bidding is over");',
      answers: [
        'assert(phase == Phase.BIDDING, "Bidding is over");',
        'assert(Phase.BIDDING == phase, "Bidding is over");',
      ],
      explain: 'Forget this line in one circuit, and the order of the whole contract is gone.',
    },
  ],
});
