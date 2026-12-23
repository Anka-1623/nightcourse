import { defineLesson } from '../types';

export default defineLesson({
  id: 105,
  title: 'What does this leak?',
  summary: 'Code can compile and still reveal more than you wanted. Read it like an observer.',
  docs: 'https://docs.midnight.network/compact/reference/explicit-disclosure',
  steps: [
    {
      kind: 'read',
      heading: 'Read it like a stranger',
      body: [
        'disclose() records a decision. It doesn’t tell you if the decision was a good one.',
        'For every contract, ask what someone who only sees the chain can work out.',
      ],
      art: String.raw`
 what you wrote
   disclose(getBalance() > n)

 what they learn
   balance    ##########
   above n?   «yes»`,
    },
    {
      kind: 'choice',
      prompt: 'What becomes public here?',
      code: 'export circuit balanceExceeds(n: Uint<64>): Boolean {\n  return disclose(getBalance() > n);\n}',
      options: [
        'Whether the balance is above n',
        'The exact balance',
        'Nothing',
        'The owner’s secret key',
      ],
      explain: 'Only the comparison is disclosed. The balance stays on the device.',
    },
    {
      kind: 'choice',
      prompt: 'Someone asks again and again with different n. What then?',
      options: [
        'The answers narrow the balance down',
        'Nothing changes, each answer is private',
        'The contract locks itself',
        'The balance is reset',
      ],
      explain: 'Each yes or no is small. Together they can close in on the number.',
    },
    {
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
        ['The value an exported circuit returns', 0],
        ['A witness value nobody disclosed', 1],
      ],
      explain: 'If it reaches the ledger or a return value, count it as public.',
    },
  ],
});
