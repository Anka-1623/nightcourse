import { defineLesson } from '../types';
import { js } from './js';

export default defineLesson({
  id: 404,
  title: 'Meet the wallet',
  summary: 'Your page asks, the wallet decides. The keys never leave it.',
  docs: 'https://docs.midnight.network/guides/browser-dapp',
  steps: [
    {
      kind: 'read',
      heading: 'Your page has no keys',
      body: [
        'A wallet like Lace puts itself into window.midnight. Your page finds it there and asks to connect to a network.',
        'The user says yes or no. After that your page can ask for addresses, proofs and transactions, and the wallet does the rest.',
      ],
      art: String.raw`
 YOUR PAGE           WALLET

 connect(network) -> «Allow this?»
                  <- yes

 has a button        has the keys`,
    },
    {
      kind: 'choice',
      prompt: 'Under which name does Lace appear in window.midnight?',
      options: [
        'A random one, new on every page load',
        'Always “lace”',
        'The user’s address',
        'The name of the network',
      ],
      explain:
        'So go through all entries and look at rdns and apiVersion. Lace says io.lace.wallet there.',
    },
    {
      kind: 'write',
      prompt: 'Ask the wallet to connect to NETWORK and keep the answer as api',
      code: 'export async function connect(wallet: InitialAPI): Promise<ConnectedAPI> {\n  ____\n  const status = await api.getConnectionStatus();',
      answers: js(
        'const api = await wallet.connect(NETWORK);',
        'let api = await wallet.connect(NETWORK);',
      ),
      explain:
        'The wallet opens a window now. It can take a while until someone clicks, so you wait.',
    },
    {
      kind: 'choice',
      prompt: 'Your app runs on Preprod, the wallet is set to Preview. What should your page do?',
      options: [
        'Ask the user to switch the wallet',
        'Carry on, the addresses are the same',
        'Switch the wallet by itself',
        'Send the transaction to both',
      ],
      explain: 'These are separate networks. A contract on one doesn’t exist on the other.',
    },
    {
      kind: 'choice',
      prompt: 'Two wallets are installed. Which one do you take?',
      options: [
        'The one the user picks',
        'The first one in the list',
        'The one with more NIGHT',
        'Both at once',
      ],
      explain: 'The wallet standard asks for it. A fake wallet might push itself to the front.',
    },
    {
      kind: 'choice',
      prompt: 'What will the wallet never give your page?',
      options: [
        'The recovery phrase',
        'An address to receive tokens',
        'The network it’s on',
        'The address of its indexer',
      ],
      explain: 'If a page asks for the recovery phrase, close it. An honest one doesn’t need it.',
    },
  ],
});
