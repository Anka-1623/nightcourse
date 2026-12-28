import { defineLesson } from '../types';
import { js } from './js';

export default defineLesson({
  id: 404,
  title: 'Meet the wallet',
  summary: 'Your page asks, the wallet decides. The keys never leave it.',
  docs: 'https://docs.midnight.network/guides/browser-dapp',
  steps: [
    {
      learn: [
        {
          heading: 'Why not simply ask for the key?',
          body: [
            'Your page needs someone who signs and pays. The simplest idea would be a field where people type in their recovery phrase. That’s exactly what thieves build.',
            'So the work is split. The keys stay in the wallet, a program people chose themselves. Your page only asks, and a person decides.',
            'For you as a developer that’s a relief too: what your page never sees, it can’t lose.',
          ],
        },
      ],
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
      learn: [
        {
          heading: 'Look who’s there',
          body: [
            'Each wallet leaves an entry in window.midnight. This finds the ones your app can talk to.',
          ],
          code: "export const findWallets = (): InitialAPI[] =>\n  Object.values(window.midnight ?? {}).filter((w) => w.apiVersion.startsWith('4.'));",
          notes: [
            [
              'window.midnight ?? {}',
              'Without a wallet it doesn’t exist. Then take an empty object.',
            ],
            ['Object.values(…)', 'All entries as a list. The names don’t matter.'],
            ['.filter(…)', 'Keep those that speak version 4 of the wallet interface.'],
          ],
        },
        {
          heading: 'No wallet, no crash',
          body: [
            'Many visitors have no wallet yet. Give Object.values the wallets, or an empty object if there are none.',
          ],
          type: {
            code: "export const findWallets = (): InitialAPI[] =>\n  Object.values(____).filter((w) => w.apiVersion.startsWith('4.'));",
            answers: ['window.midnight ?? {}', 'window.midnight || {}'],
            explain: 'If the list is empty, your page can say how to get a wallet.',
          },
        },
      ],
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
      learn: [
        {
          heading: 'Knock at the wallet’s door',
          body: [
            'Here you play both parts: the page that asks and the person who decides. It’s a model, no real wallet opens.',
          ],
          toy: {
            id: 'shop',
            tasks: [
              {
                todo: 'Ask to connect, and say no.',
                why: 'That’s allowed. Your page shouldn’t break, only offer the button again.',
                needs: ['no'],
              },
              {
                todo: 'Ask again, and say yes.',
                why: 'Now the page may ask questions. It still hasn’t seen a key.',
                needs: ['connected'],
              },
            ],
          },
        },
      ],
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
      learn: [
        {
          heading: 'Yes doesn’t mean right network',
          body: [
            'Someone can say yes with a wallet that’s on another network. So the app looks twice.',
          ],
          code: "  if (status.status !== 'connected' || status.networkId !== NETWORK) {",
          notes: [
            ['status.status', 'Is the connection there at all?'],
            ['||', 'Or. One of the two is enough to stop.'],
            ['status.networkId', 'Which network is the wallet on? NETWORK is yours.'],
          ],
        },
      ],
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
