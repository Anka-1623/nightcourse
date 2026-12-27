import { defineLesson } from '../types';

export default defineLesson({
  id: 110,
  title: 'Put it on a network',
  summary: 'Test locally, then on Preprod. Keep the proof server and the versions under control.',
  docs: 'https://docs.midnight.network/guides/deploy-and-operate',
  steps: [
    {
      learn: [
        {
          heading: 'From your screen into the world',
          body: [
            'So far your contracts ran only in this browser. Nobody else could call them, and when you close the page they’re gone. A contract becomes useful when it’s on a network where everyone can reach it.',
            'This is also where beginners get stuck most often, and it’s seldom the code: a missing DUST balance, versions that don’t fit together, a server in the wrong place.',
            'That’s why this lesson is about the way there: what’s sent, what it costs, and what must never leave your computer.',
          ],
        },
      ],
      kind: 'read',
      heading: 'What gets deployed',
      body: [
        'Compiling gives you code and two keys for every circuit. One makes proofs, the other checks them.',
        'Deploying puts the starting state and the checking keys on the network. You get back an address.',
      ],
      art: String.raw`
 lock.compact
      |
   compile
      |
      +--> prover key    stays here
      +--> verifier key  --+
      +--> first state   --+
                           v
                       «address»`,
    },
    {
      learn: [
        {
          heading: 'Compile the lock',
          body: [
            'The command is compact compile. After it comes your file, then the folder for the result.',
            'Your file is lock.compact, the folder managed/lock. Type the whole command.',
            'Why compile at all? The network doesn’t understand Compact. The compiler turns your text into something a computer can run, and also into the keys for making and checking proofs.',
          ],
          type: {
            code: '$ ____',
            answers: [
              'compact compile lock.compact managed/lock',
              'compact compile +0.37.0 lock.compact managed/lock',
            ],
            shell: true,
            explain: 'With +0.37.0 after compile you can ask for one particular version.',
          },
        },
        {
          heading: 'What’s in the folder',
          body: [
            'contract/ is for your app. keys/ holds two keys for every circuit: the prover key makes proofs, the verifier key checks them.',
            'Only the verifier keys and the first state go to the network.',
          ],
          art: String.raw`
 managed/lock/
   contract/   JavaScript
   keys/       set.prover
               «set.verifier»
               clear.prover
               «clear.verifier»
   zkir/       for the prover`,
        },
        {
          heading: 'Without DUST nothing moves',
          body: [
            'Deploying is a transaction, and transactions cost DUST. You can’t buy it: NIGHT generates it.',
            'On Preprod a faucet gives you tNIGHT for free. Register it, wait until some DUST has come together, then deploy.',
          ],
        },
      ],
      kind: 'order',
      prompt: 'Your first contract on Preprod',
      lines: [
        'Ask the faucet for tNIGHT',
        'Register it to generate DUST',
        'Deploy and pay with DUST',
        'Save the contract address',
        'Call a circuit at that address',
      ],
      explain: 'No DUST, no transaction. That’s why the faucet comes first.',
    },
    {
      learn: [
        {
          heading: 'Three places to run',
          body: ['The same contract can run on all of them.'],
          notes: [
            ['Local', 'On your computer. Fast, and you can start over whenever you like.'],
            ['Preprod', 'A public test network. Its tokens are worth nothing.'],
            ['Mainnet', 'The real one. Mistakes cost money here.'],
          ],
        },
      ],
      kind: 'sort',
      prompt: 'Which network fits?',
      labels: ['Local', 'Preprod', 'Mainnet'],
      items: [
        ['Trying an idea twenty times in an hour', 0],
        ['A last check before launch', 1],
        ['Tokens with real value', 2],
        ['A wallet that has funds from the first block', 0],
      ],
      explain: 'Start locally, finish on Preprod, and treat Mainnet as a decision.',
    },
    {
      learn: [
        {
          heading: 'The one who proves sees everything',
          body: [
            'Making a proof takes your private inputs: the key, the bid, the salt. The program that does this is the proof server.',
            'The network never sees them, but the proof server does.',
          ],
          art: String.raw`
 key, bid, salt
       |
       v
 «proof server»   sees them
       |
     proof
       v
 network        sees only this`,
        },
      ],
      kind: 'choice',
      prompt: 'Where should the proof server run?',
      options: [
        'On the user’s own machine',
        'On any free public server',
        'On the block explorer',
        'Inside the contract',
      ],
      explain: 'It receives the private inputs, so whoever runs it can read them.',
    },
    {
      kind: 'choice',
      prompt: 'What does the network keep for each circuit?',
      options: [
        'The key that checks its proofs',
        'The key that makes its proofs',
        'The code behind the witnesses',
        'The users’ secret keys',
      ],
      explain: 'Nodes only need to check. Making proofs happens on the user’s side.',
    },
    {
      learn: [
        {
          heading: 'Which version do you have?',
          body: [
            'Before you deploy, compare your compiler with the support matrix in the docs. Put --version after compact compile.',
          ],
          type: {
            code: '$ ____',
            answers: ['compact compile --version'],
            shell: true,
            explain: 'The matrix lists which versions work together on each network.',
          },
        },
      ],
      kind: 'choice',
      prompt: 'It compiles, but the network rejects your transactions. What do you check first?',
      options: [
        'Whether your compiler, Midnight.js and the network belong together',
        'Whether the contract is long enough',
        'Whether the circuit names are in English',
        'Whether somebody else deployed today',
      ],
      explain: 'Midnight’s docs have a support matrix that lists versions tested together.',
    },
  ],
});
