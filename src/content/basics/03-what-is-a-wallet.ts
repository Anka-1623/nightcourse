import { defineLesson } from '../types';

export default defineLesson({
  id: 503,
  title: 'What is a wallet?',
  summary: 'A wallet holds keys and no coins. Whoever has the key can move them.',
  steps: [
    {
      learn: [
        {
          heading: 'How does the network know it’s you?',
          body: [
            'At a bank you show your ID or log in with a password, and an employee can help you. A blockchain has no counter and no employees. It doesn’t know your name either.',
            'Still, only you should be able to spend your coins. So the network needs another way to recognise the owner: whoever can sign with the right key is the owner.',
            'Most people who lose coins lose them here, because they didn’t know what to keep secret. That’s why this lesson comes before you send anything.',
          ],
        },
      ],
      kind: 'read',
      heading: 'A key ring, not a purse',
      body: [
        'The name is misleading. Your coins are on the chain, and the wallet app keeps the key that moves them.',
        'It also shows your address. You give that to people so they can send you something, like an IBAN.',
      ],
      art: String.raw`
 YOUR WALLET

 address      «give it to others»
              like an IBAN

 secret key   «never show it»
              signs for you

 coins        not in here!
              they’re on the chain`,
    },
    {
      kind: 'sort',
      prompt: 'Show it or keep it?',
      labels: ['You can show it', 'Keep it secret'],
      items: [
        ['Your address', 0],
        ['Your secret key', 1],
        ['Your recovery words', 1],
        ['The number of a transaction', 0],
      ],
      explain: 'Anyone who sees the key or the words can take everything.',
    },
    {
      learn: [
        {
          heading: 'Sign something',
          body: ['Your browser just made a real key for this exercise. Use it.'],
          toy: {
            id: 'sign',
            tasks: [
              {
                todo: 'Sign the message.',
                why: 'Everyone can check that it fits, and nobody has seen your key.',
                needs: ['signed'],
              },
              {
                todo: 'Now cheat: change the amount in the message.',
                why: 'The signature doesn’t fit any more. It belonged to the old text only.',
                needs: ['forged'],
              },
            ],
          },
        },
      ],
      kind: 'choice',
      prompt: 'Your wallet signs a payment. What does the signature prove?',
      options: [
        'That the owner of the key agreed to exactly this',
        'That you are over 18',
        'Your name and address',
        'That the receiver is honest',
      ],
      explain:
        'The key itself is never sent. That’s the trick: you prove that you have it without showing it.',
    },
    {
      kind: 'choice',
      prompt: 'You delete the wallet app. Where are your coins?',
      options: [
        'Still on the chain. With your recovery words you get back to them',
        'Deleted with the app',
        'Sent back to whoever gave them to you',
        'At the company that made the app',
      ],
      explain: 'The app is only a tool. What matters are the words, and that’s the next lesson.',
    },
    {
      kind: 'choice',
      prompt: 'You keep coins at an exchange and never got a key. Who can move them?',
      options: [
        'The exchange. You have to trust it, like a bank',
        'Only you',
        'Nobody',
        'Anyone who knows your address',
      ],
      explain:
        'That can be fine, but it’s a different thing. If the exchange closes, you’re waiting in line.',
    },
    {
      kind: 'choice',
      prompt: 'A website asks to connect to your wallet. What does it get when you say yes?',
      options: [
        'Your address, and permission to ask you things',
        'Your secret key',
        'All your coins',
        'Your recovery words',
      ],
      explain:
        'It still has to ask for each payment. Read what the wallet shows you before you agree.',
    },
  ],
});
