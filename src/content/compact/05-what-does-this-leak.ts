import { defineLesson } from '../types';

export default defineLesson({
  id: 105,
  title: 'What does this leak?',
  summary: 'Code can compile and still reveal more than you wanted. Read it like an observer.',
  docs: 'https://docs.midnight.network/compact/reference/explicit-disclosure',
  steps: [
    {
      learn: [
        {
          heading: 'It compiles. Is it safe?',
          body: [
            'The compiler asks “did you mean it?”. It can’t ask “was that wise?”. You can write disclose() everywhere, and the code compiles and tells the world everything.',
            'That happens to experienced people as well, because you look at your own code from the inside. An observer has only the outside: what changes on the ledger, when, and how often.',
            'In this lesson you change sides. You’ll find out a balance and a vote, although the contract never shows either.',
          ],
        },
      ],
      kind: 'read',
      heading: 'Read it like a stranger',
      body: [
        'disclose() records a decision. It doesn’t tell you if the decision was a good one.',
        'Ask what leaves the circuit, who receives it, and what they can work out from it.',
      ],
      art: String.raw`
 what you wrote
   disclose(getBalance() > n)

 what leaves the circuit
   balance    ##########
   above n?   «yes»`,
    },
    {
      learn: [
        {
          heading: 'Three questions for every line',
          body: [
            'Take this circuit. What leaves it? A yes or no.',
            'Who gets it? The app that asked. It isn’t stored on the ledger.',
            'What can they work out? That the balance is above n, or that it isn’t.',
          ],
          code: 'export circuit balanceExceeds(n: Uint<64>): Boolean {\n  return «disclose(getBalance() > n)»;\n}',
        },
      ],
      kind: 'choice',
      prompt: 'What leaves the circuit here?',
      code: 'export circuit balanceExceeds(n: Uint<64>): Boolean {\n  return disclose(getBalance() > n);\n}',
      options: [
        'Whether the balance is above n',
        'The exact balance',
        'Nothing',
        'The owner’s secret key',
      ],
      explain:
        'Only the comparison, and only to the app or contract that called. It isn’t written to the chain.',
    },
    {
      learn: [
        {
          heading: 'Be the spy',
          body: [
            'Ana’s balance is between 1 and 100. Each answer is harmless. Keep asking until you know the number.',
          ],
          run: {
            bench: 'balance',
            tasks: [
              {
                todo: 'Find two neighbours: yes for one number, no for the next.',
                why: 'The balance is 73. Seven good questions are enough to find any number up to 100.',
                needs: [
                  { circuit: 'balanceExceeds', args: { n: 72 }, gives: 'true' },
                  { circuit: 'balanceExceeds', args: { n: 73 }, gives: 'false' },
                ],
              },
            ],
          },
        },
      ],
      kind: 'choice',
      prompt: 'An app asks again and again with different n. What then?',
      options: [
        'The answers narrow the balance down',
        'Nothing changes, each answer is private',
        'The contract locks itself',
        'The balance is reset',
      ],
      explain: 'Each yes or no is small. Together they can close in on the number.',
    },
    {
      learn: [
        {
          heading: 'A branch talks too',
          body: [
            'This contract never writes down who chose what. But it has to pick one of two counters, and everyone sees which.',
          ],
          code: 'export circuit vote(choice: Boolean): [] {\n  if («disclose(choice)») {\n    yes.increment(1);\n  } else {\n    no.increment(1);\n  }\n}',
        },
        {
          heading: 'Watch the counters',
          body: [
            'Forget the buttons for a moment and look only at the ledger, like a stranger would.',
          ],
          run: {
            bench: 'vote',
            tasks: [
              {
                todo: 'Vote yes as Ana.',
                why: 'yes went up in exactly this call. So that was the vote.',
                needs: [{ circuit: 'vote', who: 0, args: { choice: true } }],
              },
              {
                todo: 'Vote no as Ben.',
                why: 'Same thing. Two counters, and each vote gives itself away.',
                needs: [{ circuit: 'vote', who: 1, args: { choice: false } }],
              },
            ],
          },
        },
      ],
      kind: 'choice',
      prompt: 'Is this vote secret?',
      code: '  if (disclose(choice)) {\n    yes.increment(1);\n  } else {\n    no.increment(1);\n  }',
      options: [
        'No. Everyone sees which counter went up',
        'Yes, choice is a private argument',
        'Yes, counters are encrypted',
        'Only if you vote yes',
      ],
      explain:
        'Which branch ran is visible on the ledger. That’s why the compiler asked for disclose().',
    },
    {
      kind: 'sort',
      prompt: 'Can an observer see it?',
      labels: ['Visible', 'Hidden'],
      items: [
        ['A ledger field that changed', 0],
        ['A salt used in a commitment', 1],
        ['Which circuit you called', 0],
        ['A witness value nobody disclosed', 1],
      ],
      explain: 'Ledger changes and calls are public. So is the moment they happen.',
    },
    {
      learn: [
        {
          heading: 'Why does the compiler want disclose() at an if?',
          body: [
            'Nothing is stored in this line, so you might think there’s nothing to allow. But the if decides which counter goes up, and everyone sees the counters. So the choice gets out through a side door.',
            'With disclose() you admit this. For a show of hands that’s fine. For a secret ballot you’d have to build the contract differently, and you’ll do that in the first project.',
          ],
        },
      ],
      kind: 'write',
      prompt: 'Which counter goes up will be public. Say so, and it compiles',
      code: 'export circuit vote(choice: Boolean): [] {\n  ____\n    yes.increment(1);\n  } else {\n    no.increment(1);\n  }\n}',
      start: 'if (choice) {',
      answers: ['if (disclose(choice)) {', 'if (disclose(choice) == true) {'],
      explain:
        'It compiles now, but the vote is still not secret. disclose() is an admission, not a shield.',
    },
  ],
});
