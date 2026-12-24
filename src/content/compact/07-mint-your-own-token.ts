import { defineLesson } from '../types';

export default defineLesson({
  id: 107,
  title: 'Mint your own token',
  summary: 'A contract can create its own token. The contract and a label decide which one it is.',
  docs: 'https://docs.midnight.network/tokens/unshielded-token',
  steps: [
    {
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
      kind: 'fill',
      prompt: 'Keep strangers from minting',
      code: '  assert(owner == ownerKey(____()), "Only the owner can mint");',
      options: ['secretKey', 'ownPublicKey', 'mint', 'kernel'],
      explain:
        'The owner proves they know the secret. Without this line anyone could create more tokens.',
    },
    {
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
