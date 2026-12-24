import { defineLesson } from '../types';

export default defineLesson({
  id: 203,
  title: 'Keep your DUST alive',
  summary: 'DUST follows the NIGHT behind it. Move the NIGHT, and it fades.',
  docs: 'https://docs.midnight.network/guides/manage-dust',
  steps: [
    {
      kind: 'read',
      heading: 'It grows, and it fades',
      body: [
        'DUST isn’t kept like coins in a box. The network works it out from your NIGHT and the time that has passed.',
        'Spend the NIGHT, and the DUST it made starts to shrink. You can still pay with it until it reaches zero.',
      ],
      art: String.raw`
 DUST
  |      ________
  |     /        \
  |    /          \
  |   /            \
  |  /              \
  +-----------------------> time
   about      «NIGHT»
   a week     «is spent»`,
    },
    {
      kind: 'choice',
      prompt: 'You send half of your NIGHT to a friend. What happens to the DUST it made?',
      options: [
        'It shrinks bit by bit, and pays fees until it’s gone',
        'It moves to your friend',
        'It’s gone at once',
        'It keeps growing',
      ],
      explain: 'The half you keep comes back as change and starts filling from zero.',
    },
    {
      kind: 'choice',
      prompt: 'You don’t touch your NIGHT for a month. How much DUST do you have?',
      options: [
        'As much as the cap allows',
        'Four times the cap',
        'None, it runs out',
        'As much as you have NIGHT',
      ],
      explain: 'It fills up in about a week and then waits at the cap.',
    },
    {
      kind: 'choice',
      prompt: 'A friend has no DUST. Can you send some?',
      options: [
        'No, but your NIGHT can generate DUST at their address',
        'Yes, like any other token',
        'Yes, but only on weekends',
        'No, and there’s no way to help',
      ],
      explain: 'DUST can’t be transferred. You choose which address your NIGHT fills.',
    },
    {
      kind: 'choice',
      prompt: 'An app pays the fee for you. What can the sponsor do with your transaction?',
      options: [
        'Pay for it, and nothing else',
        'Change the amount',
        'Read your secret key',
        'Sign the next one for you',
      ],
      explain: 'You finish and lock the transaction first. A change would make it invalid.',
    },
  ],
});
