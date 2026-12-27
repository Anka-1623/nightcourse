import { defineLesson } from '../types';

export default defineLesson({
  id: 119,
  title: 'Take tokens, pay them out',
  summary: 'A contract can hold tokens. It asks for them, and the wallet pays.',
  docs: 'https://docs.midnight.network/tokens/overview',
  steps: [
    {
      learn: [
        {
          heading: 'Money in the hands of a program',
          body: [
            'When you give someone money to look after, you trust that person. A contract can do the same job, and its rules are there for everyone to read: who may pay in, who may take out, and when.',
            'That makes tip jars, escrow and shared cash boxes possible without a treasurer. It also makes this the most expensive place for mistakes: a missing check here isn’t a wrong number, but lost money.',
            'So look closely at the order in this lesson: who asks, who pays, and what’s checked before anything leaves.',
          ],
        },
      ],
      kind: 'read',
      heading: 'A jar with rules',
      body: [
        'Anyone can put something into this tip jar. Only the owner can take it out, and that’s in the code.',
        'The contract can’t reach into your wallet. It says how much it expects, and your wallet asks you.',
      ],
      art: String.raw`
 Ben’s wallet
    |
    |  tip(30)
    v
 [ JAR   «30» ]
    |
    |  payOut   only Ana’s key
    v
 Ana’s wallet`,
    },
    {
      learn: [
        {
          heading: 'Ask for a payment',
          body: [
            'This line moves nothing by itself. It’s a condition: the transaction is only valid if it pays the contract.',
          ],
          code: '  receiveUnshielded(nativeToken(), disclose(amount));',
          notes: [
            ['receive…', 'The contract receives.'],
            ['nativeToken()', 'Which token: NIGHT.'],
            ['disclose(amount)', 'Unshielded means public, so the amount is too.'],
          ],
        },
        {
          heading: 'Count in STAR',
          body: [
            'There are no decimals in Compact. That’s why NIGHT is counted in its smallest piece.',
          ],
          art: String.raw`
 1 NIGHT     «1,000,000» STAR
 0.5 NIGHT     500,000 STAR
 30 STAR       0.00003 NIGHT`,
        },
        {
          heading: 'Take the tip',
          body: ['Ask for amount in NIGHT.'],
          type: {
            code: '  assert(amount > 0, "Nothing in it");\n  ____\n  tips.increment(1);',
            answers: ['receiveUnshielded(nativeToken(), disclose(amount));'],
            explain:
              'Without disclose, the compiler would refuse: amount is private until you say otherwise.',
          },
        },
      ],
      kind: 'fill',
      prompt: 'The contract wants to be paid. Which call?',
      code: '  ____(nativeToken(), disclose(amount));',
      options: [
        'receiveUnshielded',
        'sendUnshielded',
        'mintUnshieldedToken',
        'unshieldedBalanceGte',
      ],
      explain: 'Always seen from the contract: it receives, you pay.',
    },
    {
      learn: [
        {
          heading: 'Is there enough?',
          body: [
            'The jar can check its own balance. Gte means “greater than or equal”, just like with the time.',
          ],
          code: '  assert(unshieldedBalanceGte(nativeToken(), disclose(amount)), "Not enough in the jar");\n  sendUnshielded(\n    nativeToken(),\n    disclose(amount),\n    right<ContractAddress, UserAddress>(disclose(to)));',
          notes: [
            ['unshieldedBalanceGte', 'Do I have at least this much?'],
            ['sendUnshielded', 'The contract pays.'],
            ['right<…>(…)', 'Right: a person. Left would be another contract.'],
          ],
        },
        {
          heading: 'Fill the jar and empty it',
          body: [
            'Ana made the contract. No real tokens move here, the lab does the sums that a network would do.',
          ],
          run: {
            bench: 'tip-jar',
            tasks: [
              {
                todo: 'Tip 30 as Ben.',
                why: 'The balance is 30.',
                needs: [{ circuit: 'tip', who: 1, args: { amount: 30 } }],
              },
              {
                todo: 'Try to pay out as Ben.',
                why: 'Ben’s tip, but Ana’s jar.',
                needs: [{ circuit: 'payOut', who: 1, refused: 'Not the owner' }],
              },
              {
                todo: 'Take out 50 as Ana.',
                why: 'Refused before anything was sent.',
                needs: [{ circuit: 'payOut', who: 0, args: { amount: 50 }, refused: 'Not enough' }],
              },
              {
                todo: 'Take out 30.',
                why: 'The balance is 0 again.',
                needs: [{ circuit: 'payOut', who: 0, args: { amount: 30 } }],
              },
            ],
          },
        },
      ],
      kind: 'choice',
      prompt: 'Ana takes out 50, but only 30 are in the jar. What should happen?',
      options: [
        'The contract notices it first and stops',
        'Ana gets 30',
        'The network lends 20',
        'The balance becomes -20',
      ],
      explain:
        'Check first, then send. The error comes on Ana’s device, with a message that makes sense.',
    },
    {
      kind: 'sort',
      prompt: 'Who does it?',
      labels: ['The contract', 'The wallet'],
      items: [
        ['Says how much has to be paid', 0],
        ['Picks the coins that pay', 1],
        ['Checks who may take it out', 0],
        ['Asks you to agree', 1],
      ],
      explain: 'Your app only calls tip(30). It doesn’t have to know which coins you own.',
    },
    {
      kind: 'choice',
      prompt: 'It works on Preprod. Why might the same jar refuse a tip on Mainnet today?',
      options: [
        'Most NIGHT there is still held on Cardano, so the wallet has none to pay with',
        'Mainnet has no contracts',
        'Tips are forbidden there',
        'The compiler is different',
      ],
      explain:
        'The docs warn about this as of December 2026. NIGHT on Cardano makes DUST for fees, but it can’t be paid into a contract. Check again before you launch.',
    },
    {
      learn: [
        {
          heading: 'Before the money leaves',
          body: [
            'The first line has made sure that Ana is calling. But even the owner can’t take out more than there is.',
            'Without your line the network would refuse the payment later on, after time and effort for a proof. With it, the circuit stops on Ana’s own device and says why.',
          ],
        },
      ],
      kind: 'write',
      prompt: 'Make sure the jar holds enough',
      code: '  assert(owner == ownerKey(secretKey()), "Not the owner");\n  ____\n  sendUnshielded(\n    nativeToken(),',
      start: 'assert(unshieldedBalanceGte(nativeToken(), amount), "Not enough in the jar");',
      answers: [
        'assert(unshieldedBalanceGte(nativeToken(), disclose(amount)), "Not enough in the jar");',
        'assert(!unshieldedBalanceLt(nativeToken(), disclose(amount)), "Not enough in the jar");',
      ],
      explain:
        'Owner first, then the balance, then the payment. Every payout has these three steps.',
    },
  ],
});
