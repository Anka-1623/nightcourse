import { defineLesson } from '../types';

export default defineLesson({
  id: 110,
  title: 'Put it on a network',
  summary: 'Test locally, then on Preprod. Keep the proof server and the versions under control.',
  docs: 'https://docs.midnight.network/guides/deploy-and-operate',
  steps: [
    {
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
