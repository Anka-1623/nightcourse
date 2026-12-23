import { defineLesson } from '../types';

export default defineLesson({
  id: 14,
  title: 'What the public can still learn',
  summary: 'A proof hides the witness. The clues around it are your job.',
  steps: [
    {
      kind: 'read',
      heading: 'Hidden here, leaked there',
      body: [
        'A proof can hide a credential while the time, address, fee or a thank-you post points to the person.',
      ],
      art: String.raw`
 on-chain     member: ########
 time         14:02:11
 website      "«thanks @sam!»"
              posted 14:02
 ----------------------------
 the proof was perfect`,
    },
    {
      kind: 'sort',
      prompt: 'Three columns for a private design',
      labels: ['Verifier needs', 'Anyone can see', 'Stays with learner'],
      items: [
        ['Proof of membership', 0],
        ['Timestamp of the transaction', 1],
        ['The credential itself', 2],
        ['Workshop capacity', 1],
      ],
      explain: 'Do this before you choose where data is stored.',
    },
    {
      kind: 'choice',
      prompt: 'Registration is private, but an analytics tool logs user IDs. What now?',
      options: [
        'Review what the analytics collects and where it goes',
        'Nothing, the proof covers it',
        'Make the proof bigger',
        'Turn off the blockchain',
      ],
      explain: 'The proof says nothing about other data flows.',
    },
    {
      kind: 'choice',
      prompt: 'Why can a timestamp hurt privacy?',
      options: [
        'It can be matched with things people saw elsewhere',
        'It reveals the private key',
        'It breaks the proof',
        'It can’t',
      ],
      explain: 'Two harmless facts can combine into a name.',
    },
  ],
});
