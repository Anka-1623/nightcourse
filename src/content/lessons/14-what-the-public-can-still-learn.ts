import { defineLesson } from '../types';

export default defineLesson({
  id: 14,
  title: 'What the public can still learn',
  summary: 'A proof hides the witness. The clues around it are your job.',
  steps: [
    {
      learn: [
        {
          heading: 'The proof is perfect, and still everyone knows',
          body: [
            'Imagine you go to a masked ball in a perfect costume, but you arrive in your own car. Nobody has seen your face, and everyone knows who you are.',
            'It’s the same with private apps. The proof hides what’s inside it. The time, the amount or a counter that moves can still give you away.',
            'No tool closes these gaps for you. You have to look for them yourself, and this lesson trains your eye for it.',
          ],
        },
      ],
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
      learn: [
        {
          heading: 'Private, and yet readable',
          body: ['This vote never writes down who chose what. Look at the ledger while you vote.'],
          run: {
            bench: 'vote',
            tasks: [
              {
                todo: 'Vote yes as Ana.',
                why: 'One counter moved in exactly this moment. Anybody watching knows Ana’s vote.',
                needs: [{ circuit: 'vote', who: 0, args: { choice: true } }],
              },
              {
                todo: 'Vote no as Ben.',
                why: 'Same leak. The proof was fine, the design wasn’t.',
                needs: [{ circuit: 'vote', who: 1, args: { choice: false } }],
              },
            ],
          },
        },
      ],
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
      learn: [
        {
          heading: 'Two lists side by side',
          body: ['One harmless list and another harmless list can tell a secret together.'],
          art: String.raw`
 the chain           the door camera
 18:02  ########     18:02  «Sam»
 18:07  ########     18:07  «Mia»
 18:31  ########     18:31  «Joe»`,
        },
      ],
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
