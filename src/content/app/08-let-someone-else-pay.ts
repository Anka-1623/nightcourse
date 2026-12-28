import { defineLesson } from '../types';

export default defineLesson({
  id: 408,
  title: 'Let someone else pay',
  summary: 'A sponsor adds the DUST. The user stays in charge of the call.',
  docs: 'https://docs.midnight.network/guides/dust-sponsorship',
  steps: [
    {
      learn: [
        {
          heading: 'The first step is the hardest',
          body: [
            'Imagine you invite friends to your app. Before the first click they’d have to get a wallet, get NIGHT and wait for DUST. How many of them are still there at the end?',
            'So it would be nice if you could pay for them. But then a question comes up at once: if you pay, can you also decide what they do?',
            'On Midnight those two things are separate. Here you’ll see how, and what the one who pays has to watch out for.',
          ],
        },
      ],
      kind: 'read',
      heading: 'New users have no DUST',
      body: [
        'Someone installs a wallet, opens your page and wants a ticket. Without DUST, nothing works.',
        'So the theatre can pay the fee. The guest makes the proof and seals the transaction, and the theatre only adds the DUST.',
      ],
      art: String.raw`
 GUEST  0 DUST       THEATRE

 proves
 signs and seals
          --------> adds «DUST»
                    sends it

 secret stays here   never sees it`,
    },
    {
      learn: [
        {
          heading: 'The theatre’s battery',
          body: [
            'Whoever pays for others needs DUST, and DUST comes from NIGHT. Try how it fills and empties.',
          ],
          toy: {
            id: 'dust',
            tasks: [
              {
                todo: 'Let days go by until it’s full.',
                why: 'About a week, with any amount of NIGHT. More NIGHT means a bigger battery.',
                needs: ['full'],
              },
              {
                todo: 'Pay a fee for a guest.',
                why: 'The guest needed nothing. The NIGHT is still there, only DUST was used.',
                needs: ['paid'],
              },
            ],
          },
        },
        {
          heading: 'Why the guest seals first',
          body: [
            'Handing a transaction to someone else sounds risky. The seal takes care of it: the theatre can add a fee, but can’t rewrite the letter.',
          ],
          art: String.raw`
 +---------------------+
 |  buy 1 ticket       |
 |  proof  ok          |
 |  «SEALED BY GUEST»    |
 +---------------------+
   + fee  1 DUST   theatre

 change the letter  -->  refused`,
        },
      ],
      kind: 'order',
      prompt: 'Put the sponsored purchase in order',
      lines: [
        'The guest makes the proof',
        'The guest signs and seals the transaction',
        'The theatre adds the DUST',
        'The theatre sends it to the network',
      ],
      explain:
        'Seal first, then hand it over. The other way round, the theatre could still change something.',
    },
    {
      kind: 'choice',
      prompt: 'What can the theatre change in the sealed transaction?',
      options: [
        'Nothing, it can only add the fee',
        'Who the ticket belongs to',
        'The number of tickets',
        'The guest’s secret key',
      ],
      explain: 'If someone changes the call afterwards, the network throws the transaction out.',
    },
    {
      learn: [
        {
          heading: 'The contract doesn’t ask who paid',
          body: ['Imagine that the theatre pays every fee here. Look for a payer on the ledger.'],
          run: {
            bench: 'show',
            tasks: [
              {
                todo: 'Buy a ticket as Ana.',
                why: 'tickets has one entry, from Ana’s key. There’s no payer anywhere.',
                needs: [{ circuit: 'buy', who: 0 }],
              },
              {
                todo: 'Go in as Ana.',
                why: 'The key opened the door, no matter who paid.',
                needs: [{ circuit: 'enter', who: 0 }],
              },
            ],
          },
        },
      ],
      kind: 'choice',
      prompt: 'The theatre pays. How does the contract know whose ticket it is?',
      options: [
        'From the secret key the guest proves to have',
        'From whoever paid the fee',
        'From the order of the transactions',
        'From the guest’s IP address',
      ],
      explain: 'Paying and being allowed to do something are two different things on Midnight.',
    },
    {
      kind: 'choice',
      prompt: 'Compact has ownPublicKey(). Why is it no good as proof of who is calling?',
      options: [
        'The caller’s device decides what it returns',
        'It only works on Mainnet',
        'It costs extra DUST',
        'It’s the same for everyone',
      ],
      explain:
        'It’s a witness like any other. Use it to send tokens to the caller, never to check permissions.',
    },
    {
      learn: [
        {
          heading: 'Many small batteries',
          body: [
            'Your NIGHT lies in the wallet in pieces, and each piece has its own DUST. A fee ties up one of them until the next block.',
          ],
          art: String.raw`
 one piece     [ 10,000 ]
   «1 fee» at a time

 five pieces   [ 2,000 ]
               [ 2,000 ]
               [ 2,000 ]
               [ 2,000 ]
               [ 2,000 ]
   «5 fees» at a time`,
        },
      ],
      kind: 'choice',
      prompt:
        'The theatre’s wallet holds its NIGHT in one piece. Five guests want to be sponsored at the same moment. What happens?',
      options: [
        'One at a time, because each fee ties up the DUST until the next block',
        'All five go into one transaction',
        'The guests pay for themselves',
        'The theatre loses its NIGHT',
      ],
      explain:
        'Every piece of NIGHT has its own DUST. Split it into several pieces and more fees can run at once.',
    },
  ],
});
