import { defineLesson } from '../types';

export default defineLesson({
  id: 121,
  title: 'Break it before others do',
  summary: 'Code that compiles can still be wide open. Attack a coupon, then repair it.',
  docs: 'https://docs.midnight.network/guides/security-best-practices',
  steps: [
    {
      learn: [
        {
          heading: 'Who finds the mistake first?',
          body: [
            'Your contract compiles, and all the examples work. So is it finished? You’ve only shown that it works for people who use it the way you meant.',
            'Others will use it differently. A contract is open to everyone day and night, its code can be read, and often there’s something to gain. A mistake is found, the only question is by whom.',
            'So in this last Compact lesson you attack first. You’ll break a coupon that looks quite reasonable, then repair it, and take the list of questions with you for your own contracts.',
          ],
        },
      ],
      kind: 'read',
      heading: 'Think like a thief',
      body: [
        'The compiler finds typing errors and forgotten disclose. It doesn’t know what you wanted.',
        'So ask the thief’s questions: who may call this? How often? With which values? What can I work out from the ledger?',
      ],
      art: String.raw`
 compiles            [x]
 does what I meant   «[?]»

   who?     anybody?
   how often?  forever?
   what values?  0? 9999?
   what leaks?   a guess?`,
    },
    {
      learn: [
        {
          heading: 'Looks safe',
          body: [
            'A coupon with a secret code. Only the hash of the code is on the ledger. What could go wrong?',
          ],
          code: 'export circuit redeem(code: Uint<8>): [] {\n  assert(hashCode(code) == codeHash, "Wrong code");\n  used.increment(1);\n}',
          notes: [
            ['codeHash', 'Public, everyone can copy it.'],
            ['hashCode(code)', 'Anyone can calculate this, on their own device.'],
            ['used', 'Counts, but does anybody look at it?'],
          ],
        },
        {
          heading: 'Break in',
          body: [
            'You don’t know the code, only that it’s a number from 1 to 9. hashCode costs nothing and nobody sees it.',
          ],
          run: {
            bench: 'coupon',
            tasks: [
              {
                todo: 'Compare hashes until you’ve found the code.',
                why: 'Found. The hash gave it away.',
                needs: [{ circuit: 'hashCode', args: { code: 7 } }],
              },
              {
                todo: 'Redeem the coupon with it.',
                why: 'In, without ever having been told.',
                needs: [{ circuit: 'redeem', args: { code: 7 } }],
              },
            ],
          },
        },
      ],
      kind: 'choice',
      prompt: 'The code is a number from 1 to 9, and its hash is public. How safe is it?',
      options: [
        'Not at all: hash all nine and compare',
        'Safe, hashes can’t be reversed',
        'Safe, if the hash is long',
        'Safe until someone calls redeem',
      ],
      explain:
        'You don’t reverse the hash, you guess forwards. Ages, votes, dates and PINs all fall like this.',
    },
    {
      kind: 'choice',
      prompt: 'And how often can one coupon be redeemed here?',
      code: '  assert(hashCode(code) == codeHash, "Wrong code");\n  used.increment(1);',
      options: [
        'As often as you like: used is counted but never checked',
        'Once',
        'Once per person',
        'Nine times',
      ],
      explain: 'Counting isn’t protecting. For every action, ask what happens the second time.',
    },
    {
      learn: [
        {
          heading: 'Add salt',
          body: [
            'The repaired coupon is sealed with a long random number. Whoever got the coupon got the salt too.',
            'Now a guess would need the right code and the right salt, and there are far too many salts.',
          ],
          code: 'export pure circuit sealCode(code: Uint<8>, salt: Bytes<32>): Bytes<32> {\n  return persistentCommit<Uint<8>>(code, salt);\n}',
          notes: [
            ['persistentCommit', 'A hash with a salt, made for hiding.'],
            ['salt', '32 random bytes. Never a fixed text.'],
          ],
        },
        {
          heading: 'Try again',
          body: ['The code is still 7, and you know that. But only Ana’s coupon has the salt.'],
          run: {
            bench: 'coupon-fixed',
            tasks: [
              {
                todo: 'Redeem it with 7 as Ben.',
                why: 'Right code, wrong salt. The guess is worth nothing now.',
                needs: [{ circuit: 'redeem', who: 1, args: { code: 7 }, refused: 'Wrong code' }],
              },
              {
                todo: 'Redeem it as Ana.',
                why: 'The real owner gets in.',
                needs: [{ circuit: 'redeem', who: 0, args: { code: 7 } }],
              },
              {
                todo: 'And again as Ana.',
                why: 'The second hole is closed as well.',
                needs: [{ circuit: 'redeem', who: 0, refused: 'Already used' }],
              },
            ],
          },
        },
        {
          heading: 'One hole is left',
          body: [
            'With the salt nobody can guess the code any more. But the rightful owner could still use the coupon again and again, because nothing stops the second time.',
            'The last line already sets redeemed to true. What’s missing is somebody who looks at it: a first line that stops if the coupon has been used. A ! in front of a value means “not”.',
          ],
        },
      ],
      kind: 'write',
      prompt: 'Let the coupon work only once',
      code: 'export circuit redeem(code: Uint<8>, salt: Bytes<32>): [] {\n  ____\n  assert(sealCode(code, salt) == codeSeal, "Wrong code");\n  redeemed = true;\n}',
      start: 'assert(not redeemed, "Already used");',
      answers: ['assert(!redeemed, "Already used");', 'assert(redeemed == false, "Already used");'],
      explain: 'Check it at the top, set it at the bottom. One without the other is useless.',
    },
    {
      learn: [
        {
          heading: 'Never believe the device',
          body: [
            'Everything that comes from outside can be made up: arguments, witnesses and ownPublicKey(). It only counts after an assert has checked it.',
          ],
          art: String.raw`
 from outside         worth
 code, amount         a claim
 secretKey()          a claim
 ownPublicKey()       a claim

 after «assert»         a fact`,
        },
      ],
      kind: 'choice',
      prompt: 'A contract uses ownPublicKey() to check who’s calling. What’s wrong?',
      options: [
        'The caller’s own device answers it, and a device can lie',
        'Nothing, that’s how it’s done',
        'It’s too slow',
        'It only works on Mainnet',
      ],
      explain:
        'It counts as a witness, so treat it like one. Let people prove a secret key instead, as the lock does.',
    },
    {
      kind: 'sort',
      prompt: 'Does the compiler catch it?',
      labels: ['The compiler does', 'You have to'],
      items: [
        ['disclose is missing on a secret', 0],
        ['Anyone can call a circuit meant for the owner', 1],
        ['The salt is always the same', 1],
        ['A text where a number belongs', 0],
        ['A coupon works twice', 1],
      ],
      explain:
        'That’s why you test with wrong people, wrong values and second tries. And have someone else read it before real money is involved.',
    },
  ],
});
