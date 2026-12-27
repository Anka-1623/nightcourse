import { defineLesson } from '../types';

export default defineLesson({
  id: 108,
  title: 'Prove you’re on the list',
  summary: 'A Merkle tree lets a member prove membership without saying which member.',
  docs: 'https://docs.midnight.network/guides/security-best-practices',
  steps: [
    {
      learn: [
        {
          heading: 'Members only, without a name tag',
          body: [
            'A club wants to let only members in. The easy way: everyone says their name, and somebody looks at the list. But then the club knows who came when, and on a blockchain everybody would know.',
            'Do you really have to say who you are? The door only needs to know that you’re one of them.',
            'A Merkle tree makes that possible. It’s also behind private votes, private tickets and Midnight’s private tokens, so it’s worth taking your time here.',
          ],
        },
      ],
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
      learn: [
        {
          heading: 'From the leaves to the root',
          body: [
            'Every member is a hash at the very bottom. Two neighbours are hashed together, then the results of those, until one hash is left: the root.',
            'Change a single leaf, and the root changes too.',
          ],
          art: String.raw`
 «root»  =  hash( A , B )

 A  =  hash( 1 , 2 )
 B  =  hash( 3 , 4 )

 1 Ana  2 «you»  3 Cem  4 empty`,
        },
        {
          heading: 'Your path is the evidence',
          body: [
            'You need only the neighbours on the way up. From those the circuit calculates the root itself.',
          ],
          code: '  assert(members.checkRoot(disclose(merkleTreePathRoot<10, Bytes<32>>(path))), "Not a member");',
          notes: [
            ['merkleTreePathRoot', 'Calculates the root from your path.'],
            ['disclose(…)', 'The root may be public, because all members share it.'],
            ['checkRoot(…)', 'Does the tree on the ledger have this root?'],
          ],
          art: String.raw`
 you         2
 neighbour   1  -->  A
 neighbour   B  -->  «root»

 the ledger’s root?   «yes»`,
        },
        {
          heading: 'Get past the door',
          body: ['Ana runs the list. It’s still empty.'],
          run: {
            bench: 'members',
            tasks: [
              {
                todo: 'Try to enter as Cem.',
                why: 'Cem isn’t in the tree, so no path leads to the root.',
                needs: [{ circuit: 'enter', who: 2, refused: 'Not a member' }],
              },
              {
                todo: 'As Ana, add Cem. Then enter as Cem.',
                why: 'Everyone sees that a member came in. Which one it was isn’t there. (What used is for comes at 01:30.)',
                needs: [
                  { circuit: 'add', who: 0, args: { member: 2 } },
                  { circuit: 'enter', who: 2 },
                ],
              },
            ],
          },
        },
      ],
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
      learn: [
        {
          heading: 'A path alone proves little',
          body: [
            'The ledger is public, so anyone can work out the path to your leaf. That’s why the circuit wants your secret as well.',
          ],
          code: '  assert(path.leaf == memberId(secretKey()), "Not your place in the tree");',
          notes: [
            ['path.leaf', 'The leaf where the path begins.'],
            ['memberId(secretKey())', 'Made from your secret. Only you can produce it.'],
          ],
        },
      ],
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
      learn: [
        {
          heading: 'The root keeps moving',
          body: [
            'Each new member changes the root. If someone joins while you’re making your proof, you arrive with an old root.',
            'HistoricMerkleTree remembers earlier roots and accepts them. That’s what Historic stands for.',
          ],
          art: String.raw`
 10:00  root «7c41...»  your proof
 10:01  root  b2e8...   Cem joins
 10:02  you arrive with «7c41...»

 MerkleTree           refused
 HistoricMerkleTree   «accepted»`,
        },
      ],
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
      learn: [
        {
          heading: 'Plant the tree',
          body: [
            'Declare members on the ledger, readable for your app. It’s a HistoricMerkleTree with 10 levels and leaves of type Bytes<32>.',
            'Why this tree and not a plain list? With a list you’d have to show which entry is yours. And why Historic? Otherwise each new member would spoil the proofs others are just making.',
          ],
          type: {
            code: '____\nexport ledger used: Set<Bytes<32>>;',
            answers: ['export ledger members: HistoricMerkleTree<10, Bytes<32>>;'],
            explain: '10 levels give room for 1,024 members: 2, multiplied by itself ten times.',
          },
        },
        {
          heading: 'How does somebody get onto the list?',
          body: [
            'The tree is empty at first, and only the admin may add someone. The first line already checks that.',
            'What’s added is member, a hash that the new member made from their own secret and sent to the admin. So not even the admin knows the secret. member came in from outside, so the compiler wants your permission before it goes on the ledger.',
          ],
        },
      ],
      kind: 'write',
      prompt: 'Add member to the tree called members',
      code: '  assert(admin == memberId(secretKey()), "Only the admin can add");\n  ____',
      answers: ['members.insert(disclose(member));'],
      explain: 'The entry is a hash, so it’s public without naming anyone.',
    },
  ],
});
