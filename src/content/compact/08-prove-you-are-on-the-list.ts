import { defineLesson } from '../types';

export default defineLesson({
  id: 108,
  title: 'Prove you’re on the list',
  summary: 'A Merkle tree lets a member prove membership without saying which member.',
  docs: 'https://docs.midnight.network/guides/security-best-practices',
  steps: [
    {
      kind: 'read',
      heading: 'A guest list nobody can read',
      body: [
        'Every member is a leaf in a tree on the ledger. A path leads from your leaf up to the root.',
        'You prove that you know a path. The chain sees the root, not your leaf.',
      ],
      code: 'export ledger members: HistoricMerkleTree<10, Bytes<32>>;',
      art: String.raw`
            «root»        public
           /    \
         ##      ##
        /  \    /  \
      ##   ##  ##   ##
            |
           you          private`,
    },
    {
      kind: 'choice',
      prompt: 'What does an observer learn from this check?',
      code: '  assert(members.checkRoot(disclose(merkleTreePathRoot<10, Bytes<32>>(path))), "Not a member");',
      options: [
        'That some member acted',
        'Which leaf was used',
        'The member’s secret key',
        'The names of all members',
      ],
      explain: 'Only the root is disclosed, and every member shares it.',
    },
    {
      kind: 'choice',
      prompt: 'Leave this line out. What goes wrong?',
      code: '  assert(path.leaf == memberId(secretKey()), "Not your place in the tree");',
      options: [
        'A stranger could use a member’s path',
        'The tree fills up faster',
        'Members lose their place',
        'The root becomes private',
      ],
      explain: 'Paths can be worked out from the ledger. This line ties the path to your secret.',
    },
    {
      kind: 'choice',
      prompt: 'Someone joins while you prepare your proof. Why does yours still work?',
      options: [
        'HistoricMerkleTree also accepts earlier roots',
        'New members wait for a day',
        'The proof updates itself',
        'The root never changes',
      ],
      explain: 'A plain MerkleTree only accepts the current root, so your proof would fail.',
    },
    {
      kind: 'choice',
      prompt: 'The list has three members. How well are you hidden?',
      options: [
        'Badly. An observer guesses right one time in three',
        'Perfectly, a proof is a proof',
        'Not at all, your name is public',
        'It depends on the fee',
      ],
      explain: 'You hide among the members. The more there are, the better it works.',
    },
    {
      kind: 'write',
      prompt: 'Add member to the tree called members',
      code: '  assert(admin == memberId(secretKey()), "Only the admin can add");\n  ____',
      answers: ['members.insert(disclose(member));'],
      explain: 'The entry is a hash, so it’s public without naming anyone.',
    },
  ],
});
