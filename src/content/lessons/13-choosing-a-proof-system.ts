import { defineLesson } from '../types';

export default defineLesson({
  id: 13,
  title: 'Choosing a proof system',
  summary: 'Compare size, proving time, checking time and setup on real devices.',
  steps: [
    {
      kind: 'read',
      heading: 'No single winner',
      body: ['Every family trades something. What matters is your circuit on your users’ devices.'],
      art: String.raw`
              setup       proof
 Groth16      per circuit short
 PLONK        reusable    short
 Bulletproofs none        compact
 STARK        none        larger`,
    },
    {
      kind: 'sort',
      prompt: 'What kind of setup?',
      labels: ['Transparent', 'Structured'],
      items: [
        ['Groth16', 1],
        ['STARK family', 0],
        ['Original PLONK', 1],
        ['Bulletproofs', 0],
      ],
      explain: 'Groth16 needs one per circuit. Original PLONK can reuse its setup.',
    },
    {
      kind: 'choice',
      prompt:
        'Proving takes two seconds on a laptop, but the phone runs out of memory. What do you look at?',
      options: [
        'The prover’s peak memory and generation time',
        'The verifier’s speed',
        'The logo',
        'The block explorer',
      ],
      explain: 'A fast verifier doesn’t help if users can’t create the proof.',
    },
    {
      kind: 'choice',
      prompt: 'A setup is reusable. Does that mean it needs no trust?',
      options: [
        'No. It can still depend on its ceremony',
        'Yes, reuse removes trust',
        'Yes, if the proofs are short',
        'Only for STARKs',
      ],
      explain: 'At least one participant must have destroyed their secret.',
      art: String.raw`
 ceremony

 (1) secret   kept
 (2) secret   kept
 (3) secret   «destroyed»
 (4) secret   kept

 one honest person is enough`,
    },
  ],
});
