import { defineLesson } from '../types';

export default defineLesson({
  id: 20,
  title: 'Shielded and unshielded operations',
  summary: 'Shielding protects specific data. It isn’t an invisibility cloak.',
  steps: [
    {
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
