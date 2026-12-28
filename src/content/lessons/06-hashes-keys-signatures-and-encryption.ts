import { defineLesson } from '../types';

export default defineLesson({
  id: 6,
  title: 'Hashes, keys, signatures, and encryption',
  summary: 'Hashes detect change, signatures show approval, encryption controls who can read.',
  steps: [
    {
      learn: [
        {
          heading: 'Three words that people mix up',
          body: [
            '“It’s encrypted, so it’s safe.” “It’s hashed, so it’s secret.” You read sentences like these every day, and many of them are wrong.',
            'Hash, signature and encryption are three tools with three jobs. If you use the wrong one, everything looks protected and nothing is.',
            'Later lessons use all three without explaining them again. So try them out here until you feel what each one can do and what it can’t.',
          ],
        },
      ],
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
      learn: [
        {
          heading: 'A fingerprint for anything',
          body: ['This is SHA-256, the hash that Bitcoin uses. Type and watch.'],
          toy: {
            id: 'hash',
            tasks: [
              {
                todo: 'Change one letter.',
                why: 'Another fingerprint altogether.',
                needs: ['other'],
              },
              {
                todo: 'Write Hello again.',
                why: 'The same as at the start. No key, no secret: everyone gets this result.',
                needs: ['same'],
              },
              {
                todo: 'Write a sentence of 30 letters or more.',
                why: 'Still 64 characters. You can’t tell the length from it, and there’s no way back to the text.',
                needs: ['long'],
              },
            ],
          },
        },
      ],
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
      learn: [
        {
          heading: 'Sign, then forge',
          body: [
            'Your browser made a pair of keys for you. The secret one signs, the public one checks.',
          ],
          toy: {
            id: 'sign',
            tasks: [
              {
                todo: 'Sign the message.',
                why: 'Anyone with your public key can check it.',
                needs: ['signed'],
              },
              {
                todo: 'Change one character of the message.',
                why: 'The check fails.',
                needs: ['forged'],
              },
              {
                todo: 'Sign the new text.',
                why: 'It fits again. A signature belongs to one text and one key.',
                needs: ['again'],
              },
            ],
          },
        },
      ],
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
      learn: [
        {
          heading: 'Guessing beats calculating',
          body: [
            'There’s no way back from a hash. But if there are only a few possible texts, you can simply try all of them.',
          ],
          art: String.raw`
 hash of your PIN     «c1f3...»

 hash(0000)   9af1...
 hash(0001)   888d...
 hash(0002)   04e7...
   ...
 hash(4821)   «c1f3...»   got it

 10,000 tries: under a second`,
        },
      ],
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
