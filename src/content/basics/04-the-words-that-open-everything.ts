import { defineLesson } from '../types';

export default defineLesson({
  id: 504,
  title: 'The words that open everything',
  summary: 'Your recovery words are the wallet. Keep them safe, offline and to yourself.',
  steps: [
    {
      learn: [
        {
          heading: 'What if you lose your phone?',
          body: [
            'If you forget your bank password, you get a new one. With your own wallet nobody can do that for you, because nobody else has your key. That’s good protection, and it’s also a danger.',
            'So there has to be a backup that you can keep yourself, without a company and even without a device. That’s what the recovery words are.',
            'For the same reason they’re what every scammer is after. Here you’ll find out how to use them and how to keep them.',
          ],
        },
      ],
      kind: 'read',
      heading: 'A key you can write down',
      body: [
        'A secret key is a very long number. Nobody can copy that by hand without a mistake, so your wallet turns it into 12 or 24 simple words.',
        'Whoever has these words has the wallet, on any device, anywhere.',
      ],
      art: String.raw`
 river candle forest
 window silver garden ...
         |
         v
   secret key
         |
         v
   «your whole wallet»`,
    },
    {
      learn: [
        {
          heading: 'Lose a phone, for practice',
          body: [
            'This makes a practice wallet with six words. It can’t hold anything. Never type your real words into a website, not even this one.',
          ],
          toy: {
            id: 'words',
            tasks: [
              {
                todo: 'Make a wallet.',
                why: 'Six words, and an address made from them.',
                needs: ['made'],
              },
              {
                todo: 'Get one word wrong.',
                why: 'Another address, an empty wallet. So write the words down carefully and in order.',
                needs: ['other'],
              },
              {
                todo: 'Now use a new phone with the right words.',
                why: 'Your old address is back. Nobody had to help you.',
                needs: ['same'],
              },
            ],
          },
        },
      ],
      kind: 'choice',
      prompt: 'Your phone falls into the sea. You have your words on paper. What now?',
      options: [
        'Install the wallet on a new phone and type in the words',
        'The coins are lost',
        'You ask the network for a new key',
        'You wait until someone finds the phone',
      ],
      explain: 'Same words, same keys, same wallet.',
    },
    {
      kind: 'sort',
      prompt: 'A good place for the words?',
      labels: ['Good', 'Bad'],
      items: [
        ['On paper, in a safe place', 0],
        ['As a screenshot', 1],
        ['In an email to yourself', 1],
        ['A second copy in another place', 0],
        ['In a chat with a friend', 1],
      ],
      explain:
        'Whatever is on the internet can be found by others. Paper can’t be hacked, but it can burn, so make two.',
    },
    {
      kind: 'choice',
      prompt:
        '“Support” writes to you: “We need your 12 words to fix your account.” What do you do?',
      options: [
        'Send nothing and block them',
        'Send the first six words only',
        'Ask for their name first',
        'Send them, support has to know',
      ],
      explain: 'Real support never asks for them. Nobody ever has a good reason.',
    },
    {
      kind: 'choice',
      prompt: 'You typed your words into a fake website. What’s the first thing to do?',
      options: [
        'Make a new wallet and move everything there, right now',
        'Change the password of the app',
        'Delete the browser history',
        'Wait and see',
      ],
      explain: 'The words can’t be changed. A new wallet has new words, and speed matters.',
    },
    {
      kind: 'choice',
      prompt: 'What’s the difference between the app’s password and the words?',
      options: [
        'The password opens the app on this device, the words open the wallet anywhere',
        'There is none',
        'The password is the more important one',
        'The words are only for the first day',
      ],
      explain: 'You can choose a new password with the words. It doesn’t work the other way round.',
    },
  ],
});
