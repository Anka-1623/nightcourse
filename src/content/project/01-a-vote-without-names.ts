import { defineLesson } from '../types';

export default defineLesson({
  id: 301,
  title: 'A vote without names',
  summary: 'You planned a private vote: who proves what, what stays public, and who pays.',
  docs: 'https://docs.midnight.network/concepts/how-midnight-works/keeping-data-private',
  steps: [
    {
      learn: [
        {
          heading: 'Now you’re the one who decides',
          body: [
            'Up to now you’ve learned the parts one by one: proof, nullifier, public and private. In real life nobody tells you which one you need. Somebody just says: “We want to vote.”',
            'A show of hands is honest but not secret. A paper ballot is secret, but you have to trust those who count. This vote should be both, secret and checkable.',
            'This project needs no code. It’s about the questions you ask before the first line.',
          ],
        },
      ],
      kind: 'read',
      heading: 'The club needs a vote',
      body: [
        'Forty members of a chess club choose between two captains, Ana and Bo. Everyone should be able to check the count, and nobody should learn who picked whom.',
        'You decide how it works.',
      ],
      art: String.raw`
 40 members        the count

 ######  --+
 ######  --+-->    Ana  «??»
 ######  --+       Bo   «??»
 ...`,
    },
    {
      kind: 'sort',
      prompt: 'What should everyone see?',
      labels: ['Public', 'Private'],
      items: [
        ['The number of votes so far', 0],
        ['Who picked whom', 1],
        ['The day voting closes', 0],
        ['The secret a member votes with', 1],
      ],
      explain: 'The count and the rules are public. The link between a person and a vote isn’t.',
    },
    {
      kind: 'choice',
      prompt: 'What does each voter have to prove?',
      options: [
        'That they’re on the member list and haven’t voted yet',
        'Their name and their choice',
        'That they hold some NIGHT',
        'That they voted for the winner',
      ],
      explain: 'Exactly what the rules need, and nothing more.',
    },
    {
      kind: 'choice',
      prompt: 'How do you stop a second vote without writing down names?',
      options: [
        'With a one-time mark made from the member’s secret and this vote',
        'With a list of everyone who has voted',
        'With one vote per phone',
        'By asking nicely',
      ],
      explain:
        'That’s a nullifier. A second try gives the same mark, and the contract turns it away.',
    },
    {
      kind: 'choice',
      prompt: 'Every vote adds one to a public counter, Ana’s or Bo’s. What can an observer see?',
      options: [
        'Which captain each vote went to, but not whose vote it was',
        'Nothing until voting closes',
        'The names of Ana’s voters',
        'Only that somebody opened the app',
      ],
      explain:
        'If that’s too much, the club can collect sealed votes first and count them at the end.',
    },
    {
      kind: 'choice',
      prompt: 'Some members have no NIGHT and no DUST. How can they still vote?',
      options: [
        'The club sponsors their fees',
        'A friend sends them some DUST',
        'They can’t',
        'They pay after the vote',
      ],
      explain:
        'DUST can’t be sent to someone else, but a sponsor can pay the fee without changing the vote.',
    },
    {
      kind: 'order',
      prompt: 'Put the vote in order',
      lines: [
        'The club sets the member list and the closing day',
        'A member chooses a captain on their own device',
        'The device makes the proof',
        'The network checks the proof and counts the vote',
        'Everyone can read the result',
      ],
      explain: 'The choice and the secret never leave the device. Only the proof does.',
    },
  ],
});
