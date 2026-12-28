import { defineLesson } from '../types';

export default defineLesson({
  id: 406,
  title: 'Open the show',
  summary: 'One person deploys the contract. Everyone else joins it by its address.',
  docs: 'https://docs.midnight.network/guides/browser-dapp',
  steps: [
    {
      learn: [
        {
          heading: 'Everyone has to meet in the same place',
          body: [
            'If every visitor deployed their own contract, each would have their own theatre with empty seats. Nobody could check anyone else’s ticket.',
            'So there must be one contract that all share, and everyone has to find it. That’s what the address is for.',
            'Two roles come from this: one who opens the show, and many who join it. You write code for both, and the difference between them is where most beginners’ mistakes happen.',
          ],
        },
      ],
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
      learn: [
        {
          heading: 'What a deploy needs',
          body: ['deployContract takes your six helpers and a few details.'],
          code: '    compiledContract: compiledShow,\n    privateStateId: SECRET_ID,\n    initialPrivateState: newSecret(),',
          notes: [
            ['compiledContract', 'What the compiler made, with your witnesses attached.'],
            ['privateStateId', 'The name of the drawer where the secret is kept.'],
            ['initialPrivateState', 'What’s in the drawer at first: a new key.'],
          ],
        },
        {
          heading: 'What’s still missing',
          body: [
            'Remember the constructor: it runs once, when the contract is deployed, and it needs the number of seats. In Compact you wrote what happens with that number. Here you decide what the number is.',
            'It goes into args as a list, even if there’s only one value, because other constructors take several.',
          ],
        },
      ],
      kind: 'write',
      prompt: 'The constructor wants the number of seats. Pass seats along',
      code: '  const show = await deployContract(providers, {\n    compiledContract: compiledShow,\n    privateStateId: SECRET_ID,\n    initialPrivateState: newSecret(),\n    ____\n  });',
      answers: ['args: [seats],', 'args: [seats]'],
      explain: 'args is a list, in the same order as in the contract’s constructor.',
    },
    {
      learn: [
        {
          heading: 'Give back the address',
          body: [
            'Guests need the address. You find it in show.deployTxData.public, under contractAddress. Return it.',
          ],
          type: {
            code: '    args: [seats],\n  });\n  ____\n}',
            answers: [
              'return show.deployTxData.public.contractAddress;',
              'return show.deployTxData.public.contractAddress',
            ],
            explain: 'public is the part everyone may know. The address belongs on your page.',
          },
        },
      ],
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
      learn: [
        {
          heading: 'First visit, second visit',
          body: [
            'The key is made once. If your page made a new one on every visit, a guest would come back as a stranger.',
          ],
          art: String.raw`
 FIRST VISIT
   drawer empty   --> «new key»

 SECOND VISIT
   drawer has key --> «leave it»

 a new key now   =   ticket lost`,
        },
      ],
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
