import { defineLesson } from '../types';

export default defineLesson({
  id: 408,
  title: 'Let someone else pay',
  summary: 'A sponsor adds the DUST. The user stays in charge of the call.',
  docs: 'https://docs.midnight.network/guides/dust-sponsorship',
  steps: [
    {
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
