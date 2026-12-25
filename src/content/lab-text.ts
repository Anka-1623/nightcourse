import type { Lang } from '../i18n';
import { LAB_IDS, type LabId } from './labs';
import { LAB_TEXT_TR } from './tr/labs';

/** `todo` is what to try, `why` is what it showed. */
export type LabText = { title: string; intro: string; tasks: { todo: string; why: string }[] };

const LAB_TEXT_EN: Record<LabId, LabText> = {
  message: {
    title: 'The message board',
    intro: 'One public line of text. Whoever calls the contract can change it.',
    tasks: [
      {
        todo: 'Store a message as Ana.',
        why: 'The contract says disclose(newMessage), so the text is on the ledger for everyone.',
      },
      {
        todo: 'Now replace it as Ben.',
        why: 'No line in this contract asks who is calling. If that matters, you have to write the check yourself.',
      },
    ],
  },
  commitment: {
    title: 'The sealed bid',
    intro: 'Ana bids in an auction without showing the amount. The salt stays on each device.',
    tasks: [
      {
        todo: 'Seal a bid of 40 as Ana.',
        why: 'The ledger holds a hash of the bid and the salt. The number 40 never left the device.',
      },
      {
        todo: 'Ana regrets it. Try to prove a different bid.',
        why: 'Another number gives another hash. The bid was fixed the moment it was sealed.',
      },
      {
        todo: 'Ben guessed that it was 40. Try to prove it as Ben.',
        why: 'Even with the right number Ben fails, because Ben doesn’t have Ana’s salt.',
      },
      {
        todo: 'Prove the real bid as Ana.',
        why: 'The proof says “this is the bid I sealed”. The amount stays private even now.',
      },
    ],
  },
  vote: {
    title: 'The leaky vote',
    intro: 'It compiles and it counts correctly. It still has two problems. Find them.',
    tasks: [
      {
        todo: 'Vote yes as Ana.',
        why: 'The choice isn’t sent as a value, but the yes counter went up in that very call. Anyone can read Ana’s vote from it.',
      },
      {
        todo: 'Vote no as Ben.',
        why: 'Two different counters, so every vote shows its side.',
      },
      {
        todo: 'Vote twice as the same person.',
        why: 'Nothing marks a vote as used. A nullifier would, and you can try one in “The members’ door”.',
      },
    ],
  },
  lock: {
    title: 'The lock',
    intro:
      'Whoever sets a value locks it. Only the same person can clear it, and no name is stored.',
    tasks: [
      {
        todo: 'Set a value as Ana.',
        why: 'authority is a hash of Ana’s secret key and the round. The key itself stayed on the device.',
      },
      {
        todo: 'Try to clear it as Ben.',
        why: 'Ben’s key gives a different hash. The check failed on Ben’s own device, so nothing was sent.',
      },
      {
        todo: 'Clear it as Ana.',
        why: 'Ana proved that the hash belongs to a key Ana knows, without showing the key. And round went up.',
      },
      {
        todo: 'Set a value as Ana once more, and compare authority with the first time.',
        why: 'It’s the same person with the same key, but a new round makes a new hash. Nobody can link the two.',
      },
    ],
  },
  members: {
    title: 'The members’ door',
    intro: 'Ana runs a club. Members prove that they’re on the list without saying who they are.',
    tasks: [
      {
        todo: 'Add Ben to the list as Ana.',
        why: 'The tree now holds a hash that belongs to Ben. At this point everyone can see that a member was added.',
      },
      {
        todo: 'Try to add someone as Ben.',
        why: 'Only the key that deployed the contract may add members.',
      },
      {
        todo: 'Try to get in as Cem, who isn’t on the list.',
        why: 'Cem has no place in the tree, so the app could only send a made-up path. It doesn’t lead to a root the contract knows.',
      },
      {
        todo: 'Go in as Ben.',
        why: 'The network saw a root and a nullifier. The path, which would point to Ben’s place in the list, stayed on the device.',
      },
      {
        todo: 'Go in as Ben again.',
        why: 'The same secret gives the same nullifier, and that one is used.',
      },
    ],
  },
  scores: {
    title: 'The high scores',
    intro: 'A Map with one row per player. Can you trust the table?',
    tasks: [
      {
        todo: 'Save a score for Ana, as Ana.',
        why: 'A Map is public in both columns: everyone sees the player and the score.',
      },
      {
        todo: 'Ask for the score of someone who doesn’t have one.',
        why: 'The assert catches it. Without that line, lookup would fail with a message nobody understands.',
      },
      {
        todo: 'Cheat: change Ana’s score as Ben.',
        why: 'It worked, and it shouldn’t have. The player is just an argument here. A safe version derives it from a secret key, like the lock does.',
      },
    ],
  },
  split: {
    title: 'The untrusted calculator',
    intro: 'The device divides, the circuit checks. See what happens when the device lies.',
    tasks: [
      {
        todo: 'Split 17 between 5 people.',
        why: 'Only the share goes on the ledger. The total and the number of people stayed on the device.',
      },
      {
        todo: 'Switch the device to lying and try again.',
        why: 'It hands out less and calls the rest a remainder. The contract doesn’t need to trust the device, because it checks.',
      },
      {
        todo: 'Split something between 0 people.',
        why: 'No remainder is smaller than 0, so the same check covers this case too.',
      },
    ],
  },
  deadline: {
    title: 'The box office closes',
    intro:
      'Tickets are sold until 20:00, then the doors open. clock is the hour of the block, not something you send.',
    tasks: [
      { todo: 'Buy a ticket at 18.', why: '18:00 is before the deadline, so sold went up.' },
      {
        todo: 'Try to go in too early.',
        why: 'The same deadline, read the other way round: enter waits until it has passed.',
      },
      {
        todo: 'Buy one at exactly 20.',
        why: 'blockTimeLt means “before”. At 20:00 sharp it’s already too late.',
      },
      {
        todo: 'Go in once the doors are open.',
        why: 'Nobody had to flip a switch. The clock of the network did it.',
      },
    ],
  },
  auction: {
    title: 'The sealed auction',
    intro:
      'Ana is the host. Bids are sealed first and opened later. next moves the auction on by one phase.',
    tasks: [
      {
        todo: 'Bid as Ben and as Cem, with different amounts.',
        why: 'Two seals in bids, no amounts. Remember what each of them bid.',
      },
      {
        todo: 'Try to open a bid already.',
        why: 'reveal only works in the phase REVEALING. Otherwise the others could still react.',
      },
      {
        todo: 'Try to move it on as somebody who isn’t the host.',
        why: 'The phase is on the ledger, but only the host may change it.',
      },
      {
        todo: 'Move it on as Ana.',
        why: 'BIDDING became REVEALING. From now on bid is closed for good.',
      },
      {
        todo: 'Open a bid with a wrong amount.',
        why: 'The seal doesn’t fit. Nobody can change a bid after seeing the others.',
      },
      {
        todo: 'Open both bids with the right amounts.',
        why: 'highest and leader show the winner. Each opened bid left the map.',
      },
    ],
  },
  'tip-jar': {
    title: 'The tip jar',
    intro:
      'Anyone can put NIGHT in, only Ana can take it out. Amounts are in STAR: a million of them make 1 NIGHT.',
    tasks: [
      {
        todo: 'Tip 30 as Ben.',
        why: 'The contract asked for 30 and got it. On a network, Ben’s wallet would add the coins and ask first.',
      },
      {
        todo: 'Try to take something out as Ben.',
        why: 'Whoever put it in has no right to it any more. Only the key decides.',
      },
      {
        todo: 'Take out more than there is, as Ana.',
        why: 'unshieldedBalanceGte noticed it before anything was sent.',
      },
      {
        todo: 'Now take out what’s there.',
        why: 'The balance went down. The amount and the receiver are public, because these tokens are unshielded.',
      },
    ],
  },
  notice: {
    title: 'The notice board',
    intro:
      'The check for the owner comes from a module, a part that can be used again in other contracts.',
    tasks: [
      {
        todo: 'Post something as Ana.',
        why: 'Ana made the contract, and Ownable_claim noted down Ana’s key in the constructor.',
      },
      { todo: 'Try to post as Ben.', why: 'One line, Ownable_assertOwner(), did the whole check.' },
    ],
  },
  coupon: {
    title: 'Break the coupon',
    intro:
      'One coupon, one secret code from 1 to 9. Only its hash is on the ledger. Can you get in without knowing it?',
    tasks: [
      {
        todo: 'Find the code: call hashCode until the answer looks like codeHash.',
        why: 'Nine tries at most. hashCode runs on your own device, so nobody even notices.',
      },
      {
        todo: 'Redeem it.',
        why: 'A hash hides nothing when there are only a few possible values. A salt would have helped.',
      },
      {
        todo: 'Redeem it once more.',
        why: 'used says 2. Nobody checks whether the coupon is spent, so it works forever.',
      },
    ],
  },
  show: {
    title: 'The ticket office',
    intro:
      'The contract from the project, with two seats and three people who want to see the show.',
    tasks: [
      {
        todo: 'Buy a ticket as Ana.',
        why: 'The ledger got one ticket id and a higher count. It doesn’t say who bought it.',
      },
      {
        todo: 'Buy a second one with the same person.',
        why: 'The same secret key always makes the same id, and that one is already in the list.',
      },
      {
        todo: 'Go in without a ticket.',
        why: 'The check failed on the device. It cost no fee, because nothing was sent.',
      },
      {
        todo: 'Sell the show out, then try to buy one more.',
        why: 'capacity is sealed, so not even the theatre can add a seat.',
      },
      {
        todo: 'Go in twice with the same ticket.',
        why: 'The id is in used now. Look closely: it’s the same id as in tickets, so anyone can match the purchase with the visit.',
      },
    ],
  },
};

export const labText = (lang: Lang, id: LabId) => (lang === 'tr' ? LAB_TEXT_TR : LAB_TEXT_EN)[id];
export const labTitles = (lang: Lang) =>
  Object.fromEntries(LAB_IDS.map((id) => [id, labText(lang, id).title])) as Record<LabId, string>;
