import { defineLesson } from '../types';

export default defineLesson({
  id: 406,
  title: 'Open the show',
  summary: 'One person deploys the contract. Everyone else joins it by its address.',
  docs: 'https://docs.midnight.network/guides/browser-dapp',
  steps: [
    {
      kind: 'read',
      heading: 'Once for the theatre, once for each guest',
      body: [
        'deployContract puts a new contract on the network and tells you its address. The theatre does this once.',
        'Guests use findDeployedContract with that address. Nobody has to deploy anything to buy a ticket.',
      ],
      art: String.raw`
 THEATRE   deployContract
              |
              v
           «address»
            |  |  |
            v  v  v
 GUESTS    findDeployedContract`,
    },
    {
      kind: 'write',
      prompt: 'The constructor wants the number of seats. Pass seats along',
      code: '  const show = await deployContract(providers, {\n    compiledContract: compiledShow,\n    privateStateId: SECRET_ID,\n    initialPrivateState: newSecret(),\n    ____\n  });',
      answers: ['args: [seats],', 'args: [seats]'],
      explain: 'args is a list, in the same order as in the contract’s constructor.',
    },
    {
      kind: 'choice',
      prompt: 'The theatre approves the deploy and closes the tab right away. What can happen?',
      options: [
        'The contract is there, but the key to maintain it was never saved',
        'The contract gets deleted',
        'The seats are sold twice',
        'The wallet takes the fee back',
      ],
      explain:
        'The page saves the key only when the transaction is final. Say “Please keep this page open”.',
    },
    {
      kind: 'choice',
      prompt: 'What does a guest need to join the show?',
      options: [
        'The contract’s address',
        'The theatre’s secret key',
        'A copy of the ledger',
        'The theatre’s permission',
      ],
      explain: 'Most apps just write the address into the page.',
    },
    {
      kind: 'choice',
      prompt: 'Why does this line look at saved first?',
      code: '    ...(saved === null ? { initialPrivateState: newSecret() } : {}),',
      options: [
        'A new secret would replace the old one, and the ticket would be lost',
        'Two secrets would cost two fees',
        'The network allows one secret per person',
        'It makes the page load faster',
      ],
      explain:
        'Whatever you pass as initialPrivateState overwrites what’s stored. Pass it on the first visit only.',
    },
    {
      kind: 'choice',
      prompt:
        'findDeployedContract refuses, although the address is right. What’s the most likely reason?',
      options: [
        'Your compiled files belong to a different version of the contract',
        'The show is sold out',
        'The guest has no NIGHT',
        'The theatre is offline',
      ],
      explain:
        'It compares your keys with the ones on the network. So nobody calls the wrong contract by accident.',
    },
  ],
});
