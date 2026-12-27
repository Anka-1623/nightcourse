import { defineLesson } from '../types';

export default defineLesson({
  id: 506,
  title: 'Coins, tokens and NFTs',
  summary: 'The chain has its own coin. Everything else is made by programs on top.',
  steps: [
    {
      learn: [
        {
          heading: 'Why do the names matter?',
          body: [
            'In the news it’s all just “coins”. But behind the word are very different things: the money a network runs on, points from a café, a ticket for one seat.',
            'Anyone can make a new token in a few minutes and give it any name. If you can’t tell these things apart, you buy a copy and think it’s the original.',
            'After this lesson you know which question to ask when somebody offers you a “coin”.',
          ],
        },
      ],
      kind: 'read',
      heading: 'Three words you hear all the time',
      body: [
        'A coin belongs to the chain itself. A token is made by a program that runs on the chain, and anyone can make one.',
        'An NFT is a token that exists only once, like seat 12 on Friday.',
      ],
      art: String.raw`
 «COIN»    made by the chain
         BTC on Bitcoin
         NIGHT on Midnight

 «TOKEN»   made by a program
         100 cinema points

 «NFT»     only one of it
         seat 12, Friday`,
    },
    {
      kind: 'sort',
      prompt: 'Which one is it?',
      labels: ['Coin', 'Token', 'NFT'],
      items: [
        ['BTC on Bitcoin', 0],
        ['Points that a café hands out on a blockchain', 1],
        ['The one ticket for seat 12', 2],
        ['NIGHT on Midnight', 0],
      ],
      explain: 'Is it part of the chain, one of many, or the only one? That’s all you need to ask.',
    },
    {
      kind: 'choice',
      prompt: 'Somebody makes a token and calls it NIGHT. Is that possible?',
      options: [
        'Yes. A name proves nothing, so check where it comes from',
        'No, names are protected',
        'Only with permission from the network',
        'Yes, and then it’s worth the same',
      ],
      explain:
        'Look for the token’s ID on the project’s official site. Fakes borrow names and logos.',
    },
    {
      kind: 'choice',
      prompt: 'What does a stablecoin try to do?',
      options: [
        'Stay at the price of something else, such as one dollar',
        'Double every year',
        'Hide who owns it',
        'Pay fees on every chain',
      ],
      explain: 'It tries. Some have lost their price before, so ask what stands behind it.',
    },
    {
      learn: [
        {
          heading: 'Trade without trust',
          body: ['Ana offers 10 MOON and wants 4 SUN for them. You are Ben.'],
          toy: {
            id: 'swap',
            tasks: [
              {
                todo: 'Put the offers together as they are.',
                why: 'It doesn’t add up. Nobody lost anything, it just didn’t happen.',
                needs: ['refused'],
              },
              {
                todo: 'Change Ben’s offer until it fits.',
                why: 'Both sides moved in a single step. Nobody had to go first.',
                needs: ['done'],
              },
            ],
          },
        },
      ],
      kind: 'choice',
      prompt:
        'You want to trade your MOON for Ben’s SUN. Neither of you wants to go first. What helps?',
      options: [
        'One transaction in which both sides move, or neither',
        'Sending half each time',
        'Trusting whoever has more followers',
        'Waiting for the weekend',
      ],
      explain: 'That’s called an atomic swap. It’s the subject of the lesson at 23:00.',
    },
    {
      kind: 'choice',
      prompt: 'A token you’ve never heard of turns up in your wallet, with a link. What do you do?',
      options: [
        'Leave it alone and don’t open the link',
        'Open the link to claim your prize',
        'Send it back at once',
        'Type in your words to unlock it',
      ],
      explain: 'Anyone can send you anything. The gift is the bait, and the link is the hook.',
    },
  ],
});
