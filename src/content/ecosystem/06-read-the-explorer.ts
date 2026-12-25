import { defineLesson } from '../types';

export default defineLesson({
  id: 206,
  title: 'Read the explorer',
  summary: 'An explorer shows what everyone can see. Learn to spot what’s missing.',
  docs: 'https://docs.midnight.network/guides/security-best-practices',
  steps: [
    {
      kind: 'read',
      heading: 'The public side of a private call',
      body: [
        'A block explorer is a website that shows every transaction. You don’t need an account to look.',
        'For a contract call you see which contract, which circuit and when. What went into it stays hidden, unless the contract discloses it.',
      ],
      art: String.raw`
 transaction    7c1e...
 time           14:02:11
 contract       02ab...
 circuit        «enter»
 proof          valid
 inputs         ########`,
    },
    {
      learn: [
        {
          heading: 'Look at it like an explorer',
          body: [
            'An explorer shows the left box and never the right one. Ana and Ben are members here.',
          ],
          run: {
            bench: 'members',
            circuits: ['enter'],
            before: [
              { who: 0, circuit: 'add', args: { member: 0 } },
              { who: 0, circuit: 'add', args: { member: 1 } },
            ],
            tasks: [
              {
                todo: 'Enter as Ben, then cover the right box with your hand.',
                why: 'You see that enter was called and that there’s a new stub. You don’t see who it was.',
                needs: [{ circuit: 'enter', who: 1 }],
              },
            ],
          },
        },
      ],
      kind: 'sort',
      prompt: 'Can a visitor see it?',
      labels: ['Visible', 'Hidden'],
      items: [
        ['Which contract was called', 0],
        ['Which circuit was called', 0],
        ['A secret that was only checked', 1],
        ['When the block was made', 0],
      ],
      explain: 'The call is public. The private inputs aren’t.',
    },
    {
      kind: 'choice',
      prompt: 'Somebody sends unshielded NIGHT. What does the explorer show?',
      options: [
        'The addresses and the amount',
        'Only the amount',
        'Only that something happened',
        'The names of both people',
      ],
      explain: 'Unshielded transfers are as open as on most other chains.',
    },
    {
      kind: 'choice',
      prompt: 'Somebody sends you a shielded token. What does the chain keep?',
      options: [
        'A commitment and encrypted details',
        'Your address and the amount',
        'The amount, but not your address',
        'Nothing at all',
      ],
      explain: 'Your wallet can open the details. Everyone else sees that a coin exists.',
    },
    {
      kind: 'choice',
      prompt:
        'A contract has two circuits, voteYes and voteNo. Their inputs are hidden. What leaks?',
      options: [
        'The vote, because the circuit’s name is public',
        'Nothing, the inputs are hidden',
        'The voter’s seed',
        'The votes of everyone else',
      ],
      explain: 'Privacy is more than hidden inputs. What you call can say it all.',
    },
  ],
});
