import { defineLesson } from '../types';

export default defineLesson({
  id: 202,
  title: 'Fill a test wallet',
  summary: 'A faucet gives you tNIGHT. Register it, and it starts making tDUST.',
  docs: 'https://docs.midnight.network/guides/acquire-tokens',
  steps: [
    {
      kind: 'read',
      heading: 'Practice money',
      body: [
        'Test networks have a faucet: a page that sends you free tNIGHT. The t stands for test.',
        'Holding it isn’t enough. You register it once, and from then on it generates tDUST for fees.',
      ],
      art: String.raw`
 faucet
   |
   |  5,000 tNIGHT
   v
 your wallet
   |
   |  «Generate tDUST»
   v
 [ ####........ ]  tDUST`,
    },
    {
      kind: 'order',
      prompt: 'From empty to ready',
      lines: [
        'Copy your unshielded address',
        'Paste it into the faucet',
        'Wait for the tNIGHT to arrive',
        'Select Generate tDUST in Lace',
        'Watch the tDUST tank fill',
      ],
      explain: 'It takes a few minutes, and then you can try out apps.',
    },
    {
      kind: 'choice',
      prompt: 'The faucet refuses your address. What’s the likely reason?',
      options: [
        'You pasted a shielded or DUST address',
        'You have too little DUST',
        'Your wallet is too new',
        'Faucets only work at night',
      ],
      explain: 'tNIGHT is unshielded, so it needs the address that starts with mn_addr_.',
    },
    {
      learn: [
        {
          heading: 'Why registering is needed',
          body: [
            'NIGHT doesn’t know where its DUST should go. When you register, you tell it: to this address.',
          ],
          art: String.raw`
 tNIGHT arrives
        |
        |   nothing happens
        |
   «register once»
        |
        v
 tDUST  [#...........]
 tDUST  [####........]
 tDUST  [########....]`,
        },
      ],
      kind: 'choice',
      prompt: 'Your tNIGHT arrived an hour ago, and you still have no tDUST. What’s missing?',
      options: [
        'You haven’t registered it yet',
        'You need to buy some first',
        'tDUST comes once a month',
        'You need a second wallet',
      ],
      explain: 'Registering is a transaction of its own. In Lace it’s the Generate tDUST button.',
    },
    {
      kind: 'choice',
      prompt: 'What are 5,000 tNIGHT worth?',
      options: [
        'Nothing. They are for testing',
        'The same as 5,000 NIGHT',
        'Half as much as NIGHT',
        'It depends on the day',
      ],
      explain: 'If somebody wants to sell you test tokens, walk away. The faucet is free.',
    },
  ],
});
