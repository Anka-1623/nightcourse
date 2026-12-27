import { defineLesson } from '../types';

export default defineLesson({
  id: 111,
  title: 'One row per player',
  summary: 'A Map keeps one value for each key, and everyone can read both.',
  docs: 'https://docs.midnight.network/compact/data-types/ledger-adt',
  steps: [
    {
      learn: [
        {
          heading: 'When one number isn’t enough',
          body: [
            'The counter knew one number, the lock knew one owner. But a game has a thousand players, and each has a score. You can’t write a thousand ledger lines, and you don’t know beforehand who will play.',
            'So you need a table that grows while people use it. In Compact that’s a Map.',
            'It’s handy, and that’s the danger: whatever is in the table is public, including the column you easily forget.',
          ],
        },
      ],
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
      learn: [
        {
          heading: 'How to declare a table',
          body: ['In the angle brackets you say what a row looks like.'],
          code: 'export ledger scores: Map<Bytes<32>, Uint<64>>;',
          notes: [
            ['Map<…, …>', 'A table: first the type of the key, then of the value.'],
            ['Bytes<32>', 'The key: whose score is it?'],
            ['Uint<64>', 'The value: how many points?'],
          ],
        },
        {
          heading: 'Writing a row',
          body: [
            'The key comes first, then the value. Both end up on the ledger, so both need disclose().',
          ],
          code: 'export circuit save(player: Bytes<32>, score: Uint<64>): [] {\n  «scores.insert(disclose(player), disclose(score));»\n}',
        },
      ],
      kind: 'fill',
      prompt: 'Write a score into the table',
      code: '  scores.____(disclose(player), disclose(score));',
      options: ['insert', 'lookup', 'member', 'increment'],
      explain: 'insert takes the key first, then the value.',
    },
    {
      learn: [
        {
          heading: 'Fill the table',
          body: ['Each row belongs to one player.'],
          run: {
            bench: 'scores',
            circuits: ['save'],
            tasks: [
              {
                todo: 'Save 40 points for Ana.',
                why: 'A new row: key Ana, value 40.',
                needs: [{ circuit: 'save', args: { player: 0, score: 40 } }],
              },
              {
                todo: 'Now save 55 points for Ana.',
                why: 'Look closely: there is still one row for Ana.',
                needs: [{ circuit: 'save', args: { player: 0, score: 55 } }],
              },
            ],
          },
        },
      ],
      kind: 'choice',
      prompt: 'Luna saves 40, and later 55. What does the map hold for Luna?',
      options: ['55', '95', '40', 'Both, one after the other'],
      explain: 'A key has one value. Writing again replaces it.',
    },
    {
      learn: [
        {
          heading: 'Look before you read',
          body: ['Only Ana has a score so far.'],
          run: {
            bench: 'scores',
            before: [{ who: 0, circuit: 'save', args: { player: 0, score: 120 } }],
            tasks: [
              {
                todo: 'Ask for Ben’s score.',
                why: 'There’s no row for Ben, and the contract says so in plain words.',
                needs: [{ circuit: 'scoreOf', args: { player: 1 }, refused: 'No score yet' }],
              },
              {
                todo: 'Save a score for Ben and ask again.',
                why: 'Now lookup has something to find, and the app gets the number.',
                needs: [
                  { circuit: 'save', args: { player: 1 } },
                  { circuit: 'scoreOf', args: { player: 1 } },
                ],
              },
            ],
          },
        },
      ],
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
      learn: [
        {
          heading: 'Keys are public too',
          body: [
            'It’s easy to think only of the values. But the key stands right next to it, and everyone reads both.',
          ],
          art: String.raw`
 what everyone sees

 key          value
 «Ana»             55
 «Ben»            120`,
        },
      ],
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
      learn: [
        {
          heading: 'Write the check first',
          body: [
            'Stop with a message if scores has no row for player. member() tells you whether there is one.',
            'Why not simply read it? If there’s no row, lookup() has nothing to give back, and the call fails with a technical error. With your own check the user learns what’s actually missing.',
          ],
          type: {
            code: 'export circuit scoreOf(player: Bytes<32>): Uint<64> {\n  ____\n  return scores.lookup(disclose(player));\n}',
            answers: ['assert(scores.member(disclose(player)), "No score yet");'],
            explain: 'Asking for player shows player, so disclose() belongs here as well.',
          },
        },
        {
          heading: 'Now give the score back',
          body: [
            'Until now your circuits changed something. This one only answers a question: how many points does this player have? For that there’s return.',
            'After the check you know that the row exists. So you can look it up and hand the number to the app.',
          ],
        },
      ],
      kind: 'write',
      prompt: 'Return the score saved for player',
      code: '  assert(scores.member(disclose(player)), "No score yet");\n  ____',
      answers: ['return scores.lookup(disclose(player));'],
      explain: 'Reading needs disclose() too: everyone can see which row you looked up.',
    },
  ],
});
