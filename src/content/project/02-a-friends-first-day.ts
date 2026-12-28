import { defineLesson } from '../types';

export default defineLesson({
  id: 302,
  title: 'A friend’s first day',
  summary:
    'You took somebody from no wallet to a first transaction. Now try it with a real friend.',
  docs: 'https://docs.midnight.network/guides/acquire-tokens',
  steps: [
    {
      learn: [
        {
          heading: 'You only know it when you can explain it',
          body: [
            'You’ve set up a wallet, got tNIGHT and used an app. To you that seems simple by now. To someone doing it for the first time, every step is a riddle, and some are traps.',
            'That’s why this project puts you on the other side. A friend asks, you answer, and a wrong answer could cost them money.',
            'If you like, do it for real afterwards. It’s the best way to find out what you haven’t quite understood yet.',
          ],
        },
      ],
      kind: 'read',
      heading: 'Deniz needs your help',
      body: [
        'Your friend Deniz wants to try a Midnight app tonight and has never had a wallet.',
        'You know the way. Answer the messages as they come in.',
      ],
      art: String.raw`
 +------------------------------+
 | Deniz                 20:04  |
 |                              |
 | I want to try a Midnight app.|
 | «Where do I start?»            |
 +------------------------------+`,
    },
    {
      kind: 'choice',
      prompt: '“Which network should my wallet be on?”',
      options: [
        'Preprod. The tokens are free there, so mistakes cost nothing',
        'Mainnet, because it’s the real one',
        'testnet-02, like in the old guides',
        'It makes no difference',
      ],
      explain: 'The app has to be on the same network, so check that too.',
    },
    {
      kind: 'order',
      prompt: '“OK, and now?”',
      lines: [
        'Set up the wallet and write the phrase on paper',
        'Switch the wallet to Preprod',
        'Copy the unshielded address',
        'Ask the faucet for tNIGHT',
        'Select Generate tDUST',
        'Open the app and connect the wallet',
      ],
      explain: 'Six steps, and only the first one has something to keep secret.',
    },
    {
      kind: 'choice',
      prompt: '“Midnight Help says I have to verify my wallet on their website. Is that normal?”',
      options: [
        'No. Wallets don’t get verified. Block the account',
        'Yes, everyone does it once',
        'Only if the website looks good',
        'Yes, but use half of the phrase',
      ],
      explain: 'These sites want the recovery phrase. The rest of the page is decoration.',
    },
    {
      kind: 'choice',
      prompt: '“I pressed Generate tDUST a minute ago, and the app says I don’t have enough.”',
      options: [
        'Wait a little. The tank has only started filling',
        'Buy some DUST',
        'Set up a new wallet',
        'Send your tNIGHT to the app',
      ],
      explain: 'DUST grows with time. A full tank takes about a week, a first fee far less.',
    },
    {
      kind: 'sort',
      prompt: '“It worked! I’m going to post a screenshot.” What may be in it?',
      labels: ['Fine', 'Cover it'],
      items: [
        ['The name of the app', 0],
        ['The recovery phrase', 1],
        ['The word Preprod', 0],
        ['The viewing key', 1],
      ],
      explain: 'A viewing key can’t be cancelled, so a picture of it is out there for good.',
    },
    {
      kind: 'choice',
      prompt: '“So what can other people see of what I did?”',
      options: [
        'That the contract was called, when, and what the app makes public',
        'Nothing at all',
        'Everything you typed in',
        'Your name and your balance',
      ],
      explain: 'The rest stayed on Deniz’s own device.',
    },
  ],
});
