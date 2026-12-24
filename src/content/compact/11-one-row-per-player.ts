import { defineLesson } from '../types';

export default defineLesson({
  id: 111,
  title: 'One row per player',
  summary: 'A Map keeps one value for each key, and everyone can read both.',
  docs: 'https://docs.midnight.network/compact/data-types/ledger-adt',
  steps: [
    {
      kind: 'read',
      heading: 'A table on the ledger',
      body: [
        'One field holds one value. A Map holds as many as you need, and you find each one by its key.',
        'insert() writes a row, lookup() reads it, and member() tells you whether it’s there.',
      ],
      code: 'export ledger scores: Map<Bytes<32>, Uint<64>>;',
      art: String.raw`
 key          value
 +----------+--------+
 | 9f3c...  |     40 |
 | «51d0...»  |     «55» |
 | e771...  |     12 |
 +----------+--------+

 lookup(51d0...)  -->  «55»`,
    },
    {
      kind: 'fill',
      prompt: 'Write a score into the table',
      code: '  scores.____(disclose(player), disclose(score));',
      options: ['insert', 'lookup', 'member', 'increment'],
      explain: 'insert takes the key first, then the value.',
    },
    {
      kind: 'choice',
      prompt: 'Luna saves 40, and later 55. What does the map hold for Luna?',
      options: ['55', '95', '40', 'Both, one after the other'],
      explain: 'A key has one value. Writing again replaces it.',
    },
    {
      kind: 'choice',
      prompt: 'What does this line do for a player without a score?',
      code: '  assert(scores.member(disclose(player)), "No score yet");',
      options: [
        'It stops the call with a clear message',
        'It gives the player a zero',
        'It adds the player to the map',
        'It waits until there is a score',
      ],
      explain: 'Ask member() first, then look up. That way you never build on a missing row.',
    },
    {
      kind: 'choice',
      prompt: 'The compiler rejects this line. Why?',
      code: '  scores.insert(player, disclose(score));',
      options: [
        'The key ends up on the ledger too, so it needs disclose()',
        'The key has to be a number',
        'insert only takes one value',
        'The score has to come first',
      ],
      explain: 'In a Map the keys are as public as the values.',
    },
    {
      kind: 'choice',
      prompt: 'You want a score table that doesn’t name anyone. What makes a good key?',
      options: [
        'A hash of the player’s secret, with a label',
        'The player’s name',
        'The player’s secret key',
        'The score itself',
      ],
      explain: 'The player can prove the row is theirs, and the table never says who they are.',
    },
    {
      kind: 'write',
      prompt: 'Return the score saved for player',
      code: '  assert(scores.member(disclose(player)), "No score yet");\n  ____',
      answers: ['return scores.lookup(disclose(player));'],
      explain: 'Reading needs disclose() too: everyone can see which row you looked up.',
    },
  ],
});
