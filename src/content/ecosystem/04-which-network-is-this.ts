import { defineLesson } from '../types';

export default defineLesson({
  id: 204,
  title: 'Which network is this?',
  summary: 'Three networks are for practice. On Mainnet the tokens are real.',
  docs: 'https://docs.midnight.network/guides/networks-and-environments',
  steps: [
    {
      learn: [
        {
          heading: 'Same wallet, different world',
          body: [
            'Your wallet looks the same on every network. The buttons are the same, and the numbers look the same too. But on one of them, a mistake costs real money, and on the others it costs nothing.',
            'The reverse causes trouble as well: people wait for tokens that they’ve sent on a different network.',
            'So get used to one small look before every click. This lesson shows you where to look.',
          ],
        },
      ],
      kind: 'read',
      heading: 'Three to practise, one for real',
      body: [
        'Developers start on a local network on their own computer. Preview and Preprod are public test networks.',
        'Mainnet is the real one. Before you confirm anything, check which one your wallet is on.',
      ],
      art: String.raw`
 local      your computer
 preview    public, early tests
 preprod    public, last tests
 -------------------------------
 «mainnet»    «real value»`,
    },
    {
      kind: 'sort',
      prompt: 'Where does it belong?',
      labels: ['Local', 'Test network', 'Mainnet'],
      items: [
        ['Runs on your own computer', 0],
        ['Preview and Preprod', 1],
        ['NIGHT with real value', 2],
        ['A public faucet gives you tokens', 1],
      ],
      explain: 'Practise where mistakes are free.',
    },
    {
      kind: 'choice',
      prompt: 'A site offers a Mainnet faucet with free NIGHT. What do you do?',
      options: [
        'Close it. Mainnet has no faucet',
        'Connect your wallet and see',
        'Send some NIGHT to unlock it',
        'Share it with friends',
      ],
      explain: 'Only test networks have faucets, because their tokens are worth nothing.',
    },
    {
      kind: 'choice',
      prompt: 'An old guide tells you to use testnet-02. What now?',
      options: [
        'Use Preview or Preprod, testnet-02 is gone',
        'Wait until it comes back',
        'Use Mainnet instead',
        'Install an older wallet',
      ],
      explain: 'Midnight retired it. If a guide mentions it, check the rest of it too.',
    },
    {
      learn: [
        {
          heading: 'The address tells you',
          body: [
            'Look at the beginning before you copy an address. It names the network, except on Mainnet.',
          ],
          notes: [
            ['mn_addr1…', 'Mainnet. There’s no network name in between.'],
            ['mn_addr_preprod1…', 'Preprod.'],
            ['mn_addr_preview1…', 'Preview.'],
            ['mn_addr_undeployed1…', 'A network on your own computer.'],
          ],
        },
      ],
      kind: 'choice',
      prompt: 'Can you receive Mainnet NIGHT at your Preprod address?',
      options: [
        'No, an address only works on its own network',
        'Yes, addresses work everywhere',
        'Yes, but it takes a week',
        'Only if it’s shielded',
      ],
      explain: 'The network is part of the address, so wallets can catch the mix-up.',
    },
  ],
});
