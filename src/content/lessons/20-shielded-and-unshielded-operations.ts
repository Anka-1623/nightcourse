import { defineLesson } from '../types';

export default defineLesson({
  id: 20,
  title: 'Shielded and unshielded operations',
  summary: 'Shielding protects specific data. It isn’t an invisibility cloak.',
  steps: [
    {
      learn: [
        {
          heading: 'How do you cross off something you can’t see?',
          body: [
            'If payments are public, it’s easy to see whether a coin has been spent. If they’re hidden, there’s a problem: how does the network notice that somebody spends the same hidden coin twice?',
            'The solution consists of two marks. One says “there’s something here”, the other says “something has been used”, and nobody can tell which two belong together.',
            'You’ll use exactly this trick in your own contracts, for votes, coupons and tickets.',
          ],
        },
      ],
      kind: 'read',
      heading: 'Commit, then nullify',
      body: [
        'A commitment stands in for a hidden value. A nullifier marks it as used, without pointing at which one it was.',
      ],
      art: String.raw`
 UNSHIELDED
 output #12 --> spent   40 to Bob

 SHIELDED
 commitment   9f3c...
 commitment   02ab...
 commitment   e771...
 nullifier    «51d0...» which one?`,
    },
    {
      learn: [
        {
          heading: 'A stub without a name',
          body: [
            'Ana and Ben are both on the member list. used collects the stubs of those who came in, so nobody comes twice.',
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
                todo: 'Enter as Ben.',
                why: 'A stub turned up in used. It’s the nullifier. Can you tell from it whether it was Ana or Ben? Nobody can.',
                needs: [{ circuit: 'enter', who: 1 }],
              },
              {
                todo: 'Try it again as Ben.',
                why: 'The same secret gives the same stub, so it’s refused.',
                needs: [{ circuit: 'enter', who: 1, refused: 'Already entered' }],
              },
            ],
          },
        },
      ],
      kind: 'sort',
      prompt: 'Which one is it?',
      labels: ['Commitment', 'Nullifier'],
      items: [
        ['Stands in for a hidden value', 0],
        ['Shows a resource was used', 1],
        ['Stops the same note being spent twice', 1],
      ],
      explain: 'One hides the value, the other prevents reuse.',
    },
    {
      kind: 'choice',
      prompt: 'A treasury wants the community to audit its payments. What fits?',
      options: ['Unshielded operations', 'Shielded only', 'No records', 'A private spreadsheet'],
      explain: 'Here, visibility is the point.',
    },
    {
      kind: 'choice',
      prompt: 'A payment is shielded. Can anything still leak?',
      options: [
        'Yes. Public fields and off-chain records can give clues',
        'No, everything is hidden',
        'Only the private key',
        'Only on testnets',
      ],
      explain: 'Shielding covers the data it specifies.',
    },
  ],
});
