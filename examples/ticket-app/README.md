# Ticket app

The app side of the ticket contract from [Nightcourse](https://nightcourse.vercel.app). Every piece of
TypeScript in the lessons on building an app comes from this folder.

| File               | What it does                                                |
| ------------------ | ----------------------------------------------------------- |
| `src/witnesses.ts` | Makes a secret once and hands it to the contract            |
| `src/show.test.ts` | Runs the contract in memory, no network needed              |
| `src/wallet.ts`    | Finds the wallets in the browser and connects to one        |
| `src/contract.ts`  | Puts the compiled contract and the witnesses together       |
| `src/providers.ts` | The six providers of Midnight.js                            |
| `src/tickets.ts`   | Open a show, join it, buy a ticket, go in, count free seats |

There is no page with buttons here. That part is up to you.

## Try it

You need Node 22 and the [Compact toolchain](https://docs.midnight.network/getting-started/installation)
0.37.0.

```bash
npm install
npm run compile:fast   # without proving keys, enough for the tests
npm test
npm run typecheck
```

For a real network run `npm run compile` instead. Your page then has to serve the folders `keys`, `zkir`
and `compiler` from `managed/show`.

## What has been checked

The code is type-checked against Midnight.js 6.0.0 and the tests run the compiled contract. It has
**not** been run with a wallet or on a public network. Try it on Preprod first, and look at the
[support matrix](https://docs.midnight.network/relnotes/support-matrix) before you update a package.
