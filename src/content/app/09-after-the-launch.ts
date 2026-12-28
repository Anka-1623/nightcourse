import { defineLesson } from '../types';

export default defineLesson({
  id: 409,
  title: 'After the launch',
  summary: 'Decide who may maintain the contract, and keep the versions together.',
  docs: 'https://docs.midnight.network/guides/deploy-and-operate',
  steps: [
    {
      learn: [
        {
          heading: 'Going live isn’t the end',
          body: [
            'A normal website you repair whenever you like. A contract that others rely on is different: if you could change everything, nobody would have to trust the rules, only you.',
            'But if nobody can change anything, a contract can also stop working one day, because the network around it goes on developing.',
            'So there’s something to decide, best before the launch and not after it: who may repair, and how do people know about it?',
          ],
        },
      ],
      kind: 'read',
      heading: 'Someone holds the spare key',
      body: [
        'Midnight’s proof system keeps developing, and one day a circuit may need a new key on the network.',
        'Whoever is the contract’s maintenance authority can swap it. That can be one person, several together, or nobody.',
      ],
      art: String.raw`
 «MAINTENANCE AUTHORITY»

 may      add a circuit’s key
          remove a circuit’s key
          hand over the job

 one key    quick, but risky
 several    sign together
 nobody     fixed for good`,
    },
    {
      learn: [
        {
          heading: 'The network keeps one key per circuit',
          body: [
            'When you deployed, a verifier key for buy and one for enter went to the network. With them it checks proofs.',
            'Maintenance means changing this list. Seats, tickets and secrets aren’t on it.',
          ],
          art: String.raw`
 ON THE NETWORK

 keys    buy     «key»   can be
         enter   «key»   swapped

 ledger  sold       2   only
         tickets  ...   circuits`,
        },
      ],
      kind: 'sort',
      prompt: 'Can the maintenance authority do this directly?',
      labels: ['Yes', 'No'],
      items: [
        ['Switch off a circuit', 0],
        ['Read a guest’s secret key', 1],
        ['Pass the job on to someone else', 0],
        ['Type a new number into sold', 1],
      ],
      explain:
        'It manages keys, not data. But whoever may add a circuit can bring in new rules, so choose carefully.',
    },
    {
      kind: 'choice',
      prompt:
        'You deploy with Midnight.js and don’t say anything about maintenance. Who gets the job?',
      options: [
        'A new key that is saved in your browser or on your server',
        'The Midnight Foundation',
        'Nobody',
        'The first person who buys a ticket',
      ],
      explain: 'Back it up. If you lose it, you can’t maintain the contract any more.',
    },
    {
      kind: 'choice',
      prompt: 'You promise that nobody can ever change the rules, not even you. What do you do?',
      options: [
        'Give up the maintenance authority',
        'Keep the key a secret',
        'Delete the source code',
        'Write it on the website',
      ],
      explain:
        'That’s final. If the proof system changes later, you’ll have to move to a new contract.',
    },
    {
      learn: [
        {
          heading: 'Get one particular version',
          body: [
            'compact update fetches the newest compiler, and that can be too new for your network. Add the version you need: 0.37.0.',
          ],
          type: {
            code: '$ ____',
            answers: ['compact update 0.37.0'],
            shell: true,
            explain: 'The number comes from the support matrix, not from memory.',
          },
        },
      ],
      kind: 'choice',
      prompt: 'A new compiler is out. Where do you check whether it fits your network?',
      options: [
        'In the support matrix in Midnight’s docs',
        'In the newest video',
        'You just try it on Mainnet',
        'In the wallet’s settings',
      ],
      explain:
        'The newest version isn’t always the right one. Compiler, runtime and Midnight.js belong together.',
    },
    {
      learn: [
        {
          heading: 'One last round of tests',
          body: [
            'Before each step to a bigger network, try once more what mustn’t happen. Ana has a ticket and is already inside.',
          ],
          run: {
            bench: 'show',
            before: [
              { who: 0, circuit: 'buy', args: {} },
              { who: 0, circuit: 'enter', args: {} },
            ],
            tasks: [
              {
                todo: 'Go in a second time as Ana.',
                why: 'Refused. A ticket works once.',
                needs: [{ circuit: 'enter', who: 0, refused: 'Already inside' }],
              },
              {
                todo: 'Buy a second ticket as Ana.',
                why: 'Refused as well. Now you may go one step further.',
                needs: [{ circuit: 'buy', who: 0, refused: 'One ticket' }],
              },
            ],
          },
        },
      ],
      kind: 'order',
      prompt: 'What’s a safe way to Mainnet?',
      lines: [
        'Tests in memory',
        'A network on your own computer',
        'Preprod, with test tokens',
        'Mainnet',
      ],
      explain: 'Each step finds different mistakes, and the early ones cost the least.',
    },
  ],
});
