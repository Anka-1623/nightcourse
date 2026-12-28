import { defineLesson } from '../types';

export default defineLesson({
  id: 208,
  title: 'Stay safe, ask well',
  summary: 'Nobody needs your recovery phrase. Good questions get good answers.',
  docs: 'https://docs.midnight.network/troubleshoot/getting-help',
  steps: [
    {
      learn: [
        {
          heading: 'The lock holds. What about you?',
          body: [
            'Hardly anyone breaks the cryptography of a wallet. It’s much easier to ask its owner nicely: a friendly message, a bit of hurry, a page that looks genuine.',
            'You’re most at risk when something doesn’t work and you’re looking for help. That’s when strangers write to you.',
            'So this last lesson has two parts: what you never give away, and how to ask so that the right people can help you.',
          ],
        },
      ],
      kind: 'read',
      heading: 'Your phrase is your wallet',
      body: [
        'Whoever has your recovery phrase has everything in the wallet. No support team, admin or website needs it.',
        'If you’re stuck, ask in the #support channel of the Midnight Discord, where others can read along.',
      ],
      art: String.raw`
 +------------------------------+
 | Midnight Support        now  |
 |                              |
 | Your wallet has a problem.   |
 | «Send me your 24 words.»       |
 +------------------------------+

 not support`,
    },
    {
      kind: 'sort',
      prompt: 'Share it or keep it?',
      labels: ['Fine to share', 'Keep it'],
      items: [
        ['Your shielded address', 0],
        ['Your recovery phrase', 1],
        ['The error message you got', 0],
        ['Your viewing key', 1],
      ],
      explain:
        'An address lets people send you something. The other two open your wallet or history.',
    },
    {
      kind: 'choice',
      prompt:
        'You ask a question, and an “admin” writes to you privately for your 24 words. What now?',
      options: [
        'Don’t answer, and report the account',
        'Send half of them',
        'Ask for proof, then send them',
        'Send them and change them later',
      ],
      explain: 'There’s no good reason to ask, so whoever asks isn’t helping.',
    },
    {
      learn: [
        {
          heading: 'The new address',
          body: [
            'A friend writes in a chat: “My wallet is new, send it here instead.” Play it through once with practice money.',
          ],
          toy: {
            id: 'send',
            tasks: [
              {
                todo: 'Send something to the address from the chat.',
                why: 'Your friend’s account had been stolen. The coins are with a stranger.',
                needs: ['lost'],
              },
              {
                todo: 'Try to take it back.',
                why: 'Nobody can. Call your friend before you pay to a new address.',
                needs: ['undo'],
              },
            ],
          },
        },
      ],
      kind: 'choice',
      prompt: 'Which question will get the best answer?',
      options: [
        'What you did, what you expected, the error and your versions',
        '“It doesn’t work, help”',
        'A photo of your screen without text',
        'The same line in five channels',
      ],
      explain: 'Versions matter: on Midnight, many errors are a version mismatch.',
    },
    {
      kind: 'choice',
      prompt: 'You find a security hole in Midnight’s software. Where does it go?',
      options: [
        'By email to Midnight’s support, not in public',
        'Into the support channel',
        'On X, so that everyone knows',
        'Nowhere, someone will notice',
      ],
      explain: 'Midnight’s docs ask for an email, so it can be fixed before others use it.',
    },
    {
      kind: 'choice',
      prompt: 'Someone offers NIGHT for your Nightcourse XP. What’s true?',
      options: [
        'XP is only points on this site',
        'You need 1,000 XP first',
        'It’s paid out every Monday',
        'You have to connect your wallet',
      ],
      explain: 'XP can’t be exchanged for anything, and this site never asks for a wallet.',
    },
  ],
});
