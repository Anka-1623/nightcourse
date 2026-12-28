import { defineLesson } from '../types';

export default defineLesson({
  id: 5,
  title: 'Tokenomics and incentives',
  summary: 'Ask what is scarce, who pays, who earns, and who can change the rules.',
  steps: [
    {
      learn: [
        {
          heading: 'Why does anyone keep a network running?',
          body: [
            'Computers cost electricity, and people cost time. A network without a boss can’t employ anyone. So why do strangers keep it alive?',
            'Because the rules make it worth their while. That’s what a token is for: it pays those who help, and it puts a price on limited space.',
            'We don’t talk about which token to buy. It’s about reading the rules behind it, so that you can tell a well-made system from an empty promise.',
          ],
        },
      ],
      kind: 'read',
      heading: 'Four questions for any token',
      body: [
        'Fees ration limited space. Rewards pay the people who run the network. Governance decides who may change either.',
      ],
      art: String.raw`
 what is scarce?     block space
 who pays?           users, sponsors
 who earns?          producers
 «who changes it?»     governance`,
    },
    {
      learn: [
        {
          heading: 'New ones in, old ones out',
          body: [
            'The total only changes in two ways. New units are issued, or existing ones are destroyed. Nothing else counts.',
          ],
          notes: [
            ['issue', 'Make new units, for example as a reward. The total goes up.'],
            ['burn', 'Destroy units, for example a part of the fee. The total goes down.'],
            ['lock', 'Put units aside for a while. They still exist.'],
          ],
          art: String.raw`
   1,000   start
 +   200   issued
 -    50   burned
 ---------
   «1,150»   total`,
        },
      ],
      kind: 'choice',
      prompt: 'A network has 10,000 units, issues 100 and burns 30. Total supply?',
      options: ['10,070', '10,130', '9,970', '10,100'],
      explain: 'Issuance adds, burning removes.',
      art: String.raw`
   10,000   start
 +    100   rewards issued
 -     30   fees burned
 ---------
   «??????»`,
    },
    {
      kind: 'choice',
      prompt: 'Someone locks 200 units for a month. Total supply?',
      options: ['Stays the same', 'Falls by 200', 'Rises by 200', 'Drops to zero'],
      explain: 'Locked units still exist and may become available later.',
    },
    {
      kind: 'choice',
      prompt: 'A vote passes. Does the change happen right away?',
      options: [
        'It depends on whether the rules execute votes automatically',
        'Always',
        'Never',
        'Only if the price rises',
      ],
      explain: 'Some systems need a separate approval or transaction.',
    },
    {
      learn: [
        {
          heading: 'The price is another matter',
          body: [
            'You have 100 to buy an invented coin with. Watch the number of coins as well as their worth.',
          ],
          toy: {
            id: 'price',
            tasks: [
              {
                todo: 'Buy, then wait a few days until you’re below 100.',
                why: 'The worth jumped around, the number of coins never moved. Price and supply are two things.',
                needs: ['bought', 'down'],
              },
            ],
          },
        },
      ],
      kind: 'sort',
      prompt: 'Does it change total supply?',
      labels: ['Yes', 'No'],
      items: [
        ['Burning fees', 0],
        ['Locking tokens', 1],
        ['Issuing rewards', 0],
        ['A treasury grant of existing units', 1],
      ],
      explain: 'Moving or locking units changes circulation, not the total.',
    },
  ],
});
