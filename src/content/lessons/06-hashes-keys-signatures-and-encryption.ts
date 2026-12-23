import { defineLesson } from '../types';

export default defineLesson({
  id: 6,
  title: 'Hashes, keys, signatures, and encryption',
  summary: 'Hashes detect change, signatures show approval, encryption controls who can read.',
  steps: [
    {
      kind: 'read',
      heading: 'Three tools, three jobs',
      body: ['They often work together, but each one answers a different question.'],
      art: String.raw`
 HASH        did it change?
 "hello"  -> 2cf24d...

 SIGNATURE   who approved it?
 private signs, public checks

 ENCRYPTION  who can read it?
 "hello"  -> «#########»`,
    },
    {
      kind: 'sort',
      prompt: 'Which tool fits?',
      labels: ['Hash', 'Signature', 'Encryption'],
      items: [
        ['Check a file wasn’t altered', 0],
        ['Show you approved a contract', 1],
        ['Send a confidential copy', 2],
        ['Compare two downloads', 0],
      ],
      explain: 'Change, approval, readability.',
    },
    {
      kind: 'choice',
      prompt: 'One character of a signed file changes. The signature?',
      options: ['Fails to verify', 'Still verifies', 'Signs itself again', 'Encrypts the file'],
      explain: 'It covers the exact bytes that were signed.',
    },
    {
      kind: 'choice',
      prompt: 'A partner needs a confidential copy. What do you use?',
      options: [
        'Encryption for that recipient',
        'A public hash',
        'A signature on its own',
        'A nonce',
      ],
      explain: 'Signed content can still be readable by anyone.',
    },
    {
      kind: 'choice',
      prompt: 'You publish the hash of a four-digit PIN. Is it safe?',
      options: [
        'No. Anyone can hash all the guesses',
        'Yes, hashes can’t be reversed',
        'Yes, if it’s on a blockchain',
        'Yes, because PINs are private',
      ],
      explain: 'Easy-to-guess inputs can be found by trying them all.',
      art: String.raw`
 0000 -> 9af1...   no
 0001 -> 888b...   no
 0002 -> 70b4...   no
  ...
 «4821 -> d1e0...   match»`,
    },
  ],
});
