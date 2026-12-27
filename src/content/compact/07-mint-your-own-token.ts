import { defineLesson } from '../types';

export default defineLesson({
  id: 107,
  title: 'Mint your own token',
  summary: 'A contract can create its own token. The contract and a label decide which one it is.',
  docs: 'https://docs.midnight.network/tokens/unshielded-token',
  steps: [
    {
      learn: [
        {
          heading: 'What do you need your own token for?',
          body: [
            'Loyalty points, entrance tickets, shares in a club: whenever something is counted, belongs to somebody and can be passed on, a token fits.',
            'The hard part isn’t making one. The hard part is that nobody else may make more of them, and that yours can’t be confused with a copy. Otherwise it’s worth nothing.',
            'Both are decided in a few lines of the contract, and those are what this lesson is about.',
          ],
        },
      ],
      kind: 'read',
      heading: 'Every token has a color',
      body: [
        'NIGHT comes from the protocol. Other tokens come from contracts, and each has a color: 32 bytes that say which token it is.',
        'This one is unshielded, so everyone can see its balances.',
      ],
      code: '  color = mintUnshieldedToken(\n    pad(32, "nightcourse:token"),\n    disclose(amount),\n    left<ContractAddress, UserAddress>(kernel.self()));',
      art: String.raw`
 contract address  --+
                     +--> «color»
 label               |
 "nightcourse:token" +

 other contract, same label
                     +--> another`,
    },
    {
      learn: [
        {
          heading: 'Making tokens',
          body: ['One call creates the tokens. It wants to know three things.'],
          code: '  color = mintUnshieldedToken(\n    pad(32, "nightcourse:token"),\n    disclose(amount),\n    left<ContractAddress, UserAddress>(kernel.self()));',
          notes: [
            ['pad(32, …)', 'Your label, filled up to 32 bytes.'],
            ['disclose(amount)', 'How many. Everyone may know that.'],
            ['left<…>(…)', 'Who gets them.'],
            ['color = …', 'The color comes back, and the contract remembers it.'],
          ],
        },
      ],
      kind: 'choice',
      prompt: 'Someone copies your contract, label included, and mints. Is it the same token?',
      options: [
        'No. Their contract has another address, so the color differs',
        'Yes, the label is the same',
        'Yes, if they mint first',
        'Only on Preprod',
      ],
      explain: 'The color is made from both, so nobody can mint your token from another contract.',
    },
    {
      learn: [
        {
          heading: 'Left for contracts, right for people',
          body: [
            'A receiver is either a contract or a user. left means contract, right means user.',
            'kernel.self() is the address of this very contract. Here tokens go to a user instead:',
          ],
          code: '  sendUnshielded(color, disclose(amount), «right<ContractAddress, UserAddress>(disclose(to))»);',
        },
      ],
      kind: 'choice',
      prompt: 'Who receives the new tokens here?',
      code: '    left<ContractAddress, UserAddress>(kernel.self()));',
      options: [
        'The contract itself',
        'Whoever called mint',
        'The Midnight Foundation',
        'Every wallet, in equal parts',
      ],
      explain: 'kernel.self() is the contract’s own address. transfer hands tokens out later.',
    },
    {
      learn: [
        {
          heading: 'Who may mint?',
          body: ['Ana deployed this contract. owner holds the fingerprint of Ana’s key.'],
          run: {
            bench: 'token',
            tasks: [
              {
                todo: 'Try to mint as Ben.',
                why: 'The first line of mint compares fingerprints. Ben isn’t the owner.',
                needs: [{ circuit: 'mint', who: 1, refused: 'Only the owner' }],
              },
              {
                todo: 'Mint as Ana.',
                why: 'The token exists, and color says which one it is.',
                needs: [{ circuit: 'mint', who: 0 }],
              },
            ],
          },
        },
      ],
      kind: 'fill',
      prompt: 'Keep strangers from minting',
      code: '  assert(owner == ownerKey(____()), "Only the owner can mint");',
      options: ['secretKey', 'ownPublicKey', 'mint', 'kernel'],
      explain:
        'The owner proves they know the secret. Without this line anyone could create more tokens.',
    },
    {
      learn: [
        {
          heading: 'Open or hidden',
          body: [
            'Unshielded tokens work like on most chains: everyone can look up who holds how much.',
            'Shielded tokens hide owner and amount. The chain only keeps commitments, which are sealed notes, and nullifiers, which mark a note as spent.',
          ],
          art: String.raw`
 unshielded    Ana    «120»
               Ben     «45»

 shielded      9f3c...  sealed
               51d0...  sealed
               e771...  spent`,
        },
      ],
      kind: 'sort',
      prompt: 'Which kind of token?',
      labels: ['Unshielded', 'Shielded'],
      items: [
        ['Anyone can look up a balance', 0],
        ['The chain stores commitments and nullifiers', 1],
        ['NIGHT', 0],
        ['A contract can’t read who holds how much', 1],
      ],
      explain: 'The choice decides what a contract has to keep track of itself.',
    },
    {
      learn: [
        {
          heading: 'One locked door isn’t enough',
          body: [
            'mint checks who’s calling. But the new tokens belong to the contract, and transfer hands them out. If transfer doesn’t check anything, a stranger can’t make tokens but can send all of them to themselves.',
            'Each exported circuit is a door of its own, and each door needs its own lock. So the same check belongs here, as the first line.',
          ],
        },
      ],
      kind: 'write',
      prompt: 'Only the owner may transfer. ownerKey() turns a secret key into the owner’s key',
      code: 'export circuit transfer(to: UserAddress, amount: Uint<128>): [] {\n  ____',
      answers: [
        'assert(owner == ownerKey(secretKey()), "Only the owner can transfer");',
        'assert(ownerKey(secretKey()) == owner, "Only the owner can transfer");',
        'assert(owner == disclose(ownerKey(secretKey())), "Only the owner can transfer");',
      ],
      explain:
        'Every circuit that moves tokens needs its own check. The one in mint doesn’t cover transfer.',
    },
  ],
});
