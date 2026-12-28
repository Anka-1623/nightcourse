import { defineLesson } from '../types';

export default defineLesson({
  id: 17,
  title: 'Designing disclosure into an application',
  summary: 'Decide fact by fact what is public. One unique detail can undo a proof.',
  steps: [
    {
      learn: [
        {
          heading: 'Hide everything? Show everything?',
          body: [
            'If everything is hidden, nobody can check whether the rules are kept. If everything is open, nobody wants to use your app for anything personal. The useful apps lie in between.',
            'Midnight lets you choose for each piece of information. That’s a freedom, and it’s work too, because nobody makes the decision for you.',
            'In this lesson you practise it with an example. You also see how Compact makes sure that you don’t publish anything by accident.',
          ],
        },
      ],
      kind: 'read',
      heading: 'Choose what everyone sees',
      body: [
        'Midnight apps can verify in public and protect the details. You decide which fact goes where.',
      ],
      art: String.raw`
 EVERYONE SEES
 workshop    Sat 14:00
 seats left  6 of 20
 member?     «proved»

 STAYS PRIVATE
 name        ##############
 serial      ##############`,
    },
    {
      learn: [
        {
          heading: 'Sealed or open?',
          body: [
            'Here someone decided that the bid stays with you and only a sealed envelope goes on the chain. Compare the two boxes after your call.',
          ],
          run: {
            bench: 'commitment',
            circuits: ['commitBid'],
            tasks: [
              {
                todo: 'Seal 40 as Ana.',
                why: 'Left: what everyone sees. Right: what stays. Drawing this line is your job as a designer.',
                needs: [{ circuit: 'commitBid', who: 0, args: { bid: 40 } }],
              },
            ],
          },
        },
      ],
      kind: 'sort',
      prompt: 'Workshop registration',
      labels: ['Public', 'Private'],
      items: [
        ['Start time', 0],
        ['Seats remaining', 0],
        ['Applicant’s name', 1],
        ['Credential serial number', 1],
        ['How many places were sponsored', 0],
      ],
      explain: 'Anything that points to one person stays private.',
    },
    {
      kind: 'choice',
      prompt: 'Which design is reasonable?',
      options: [
        'Publish capacity, keep the credential serial private',
        'Publish serials so anyone can check them',
        'Publish the applicant list',
        'Hide the workshop’s start time',
      ],
      explain: 'A serial number is unique, so it could identify its owner.',
    },
    {
      kind: 'choice',
      prompt: 'Who decides which rule the proof enforces?',
      options: [
        'The application’s policy and its implementation',
        'The network, automatically',
        'The user’s wallet',
        'Whoever reads the chain',
      ],
      explain: 'The network checks the proof. It doesn’t write your policy.',
    },
    {
      learn: [
        {
          heading: 'The other way round',
          body: ['This contract was made to publish. The word disclose in its code allows it.'],
          run: {
            bench: 'message',
            tasks: [
              {
                todo: 'Store a message.',
                why: 'Word for word on the ledger. Without disclose, the contract wouldn’t even compile.',
                needs: [{ circuit: 'storeMessage' }],
              },
            ],
          },
        },
      ],
      kind: 'fill',
      prompt: 'In Compact, publishing is explicit',
      code: 'export circuit storeMessage(\n  newMessage: Opaque<"string">\n): [] {\n  message = ____(newMessage);\n}',
      options: ['disclose', 'reveal', 'public', 'export'],
      explain:
        'disclose() marks a private value as deliberately public. Without it, the compiler refuses.',
    },
  ],
});
