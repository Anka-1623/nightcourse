import type { ToyId } from '../src/lib/toys';

export type Press = [id: string, value?: string, roll?: number];
/** How to get to everything a toy can show, in this order. */
export const WAYS: Record<ToyId, [fact: string, ...presses: Press[]][]> = {
  hash: [
    ['other', ['text', 'Hallo']],
    ['same', ['text', 'Hello']],
    ['long', ['text', 'A sentence with more than thirty letters']],
  ],
  chain: [
    ['broken', ['0', 'Ana > Ben 500']],
    ['mended', ['fix'], ['fix']],
  ],
  sign: [
    ['signed', ['sign']],
    ['forged', ['text', 'Ana > Ben 500']],
    ['again', ['sign']],
  ],
  words: [
    ['made', ['new', '', 0.3]],
    ['other', ['swap']],
    ['same', ['back']],
  ],
  send: [
    ['sent', ['send']],
    ['short', ['amount', '500'], ['send']],
    ['lost', ['amount', '20'], ['to', '1'], ['send']],
    ['undo', ['undo']],
  ],
  coins: [
    ['short', ['0', '1'], ['2', '1'], ['pay']],
    ['paid', ['1', '1'], ['pay']],
  ],
  fork: [
    ['tie', ['b']],
    ['switch', ['b']],
  ],
  dust: [
    ['full', ...Array.from({ length: 7 }, (): Press => ['day'])],
    ['paid', ['pay']],
    ['faded', ['move'], ...Array.from({ length: 7 }, (): Press => ['day'])],
  ],
  tree: [
    ['left', ['change']],
    ['right', ['leaf', '3'], ['change']],
  ],
  cave: [
    ['known', ...Array.from({ length: 5 }, (): Press => ['round', '', 0.1])],
    ['caught', ['who', '1'], ['round', '', 0.9], ['round', '', 0.1]],
  ],
  swap: [
    ['refused', ['join']],
    ['done', ['gives', '1'], ['wants', '0'], ['join']],
  ],
  price: [
    ['bought', ['buy']],
    ['up', ['day']],
    ['down', ['day']],
    ['sold', ['sell']],
  ],
  door: [
    ['much', ['go']],
    ['out', ['0', '0'], ['1', '0'], ['2', '0'], ['go']],
    ['enough', ['3', '1'], ['go']],
  ],
  shop: [
    ['no', ['connect'], ['no']],
    ['connected', ['connect'], ['yes']],
    ['bought', ['buy'], ['next'], ['next'], ['yes'], ['next'], ['next']],
  ],
};
