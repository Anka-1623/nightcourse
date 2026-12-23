import { defineLesson } from '../types';

export default defineLesson({
  id: 21,
  title: 'From an action to an accepted transaction',
  summary: 'Submitted, included and succeeded are three different things.',
  steps: [
    {
      kind: 'read',
      heading: 'The path of a transaction',
      body: [
        'A transaction can be in a block and still fail to do what you wanted.',
        'Midnight separates guaranteed effects, such as fees, from the part that may fail.',
      ],
      art: String.raw`
 prepare --> prove --> submit
                         |
                         v
                      included
                       /    \
             guaranteed    fallible
                fee       «seat?»`,
    },
    {
      kind: 'order',
      prompt: 'Put the stages in order',
      lines: [
        'Prepare the operation',
        'Create the proof',
        'Submit to a node',
        'Get included in a block',
        'Check the operation’s result',
      ],
      explain: 'The result is the last thing you check, and the one that matters.',
    },
    {
      kind: 'choice',
      prompt: 'Your transaction is in a block, but the wallet still says pending. Why?',
      options: [
        'Its indexer may lag, or it waits for more confirmations',
        'The transaction is fake',
        'The fee was refunded',
        'Proofs expire',
      ],
      explain: 'The wallet’s view can trail the chain.',
    },
    {
      kind: 'choice',
      prompt: 'The fee was charged. Can the app show “Seat reserved”?',
      options: [
        'Not yet. Check the operation’s outcome separately',
        'Yes, paid means done',
        'Yes, after a refresh',
        'Only if DUST is left',
      ],
      explain: 'Fees and results are handled separately.',
    },
    {
      kind: 'choice',
      prompt: 'A remote service creates your proof. What does that change?',
      options: [
        'It may see your private inputs, so it is part of your privacy design',
        'Nothing at all',
        'The proof becomes public',
        'The fee disappears',
      ],
      explain: 'Local and remote proving are different trust choices.',
    },
  ],
});
