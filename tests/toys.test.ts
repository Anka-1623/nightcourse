import { createHash } from 'node:crypto';
import { describe, expect, it } from 'vitest';
import { ALL_LESSONS } from '../src/content';
import { plainArt } from '../src/lib/ascii';
import { sha256, TOY_IDS, TOYS, type ToyState } from '../src/lib/toys';
import { WAYS } from './toy-ways';

describe('toys', () => {
  it.each(TOY_IDS)('%s: everything can be reached, and every diagram fits', async (id) => {
    const toy = TOYS[id];
    let s: ToyState = await toy.start();
    const look = () => {
      for (const lang of ['en', 'tr'] as const) {
        const { board, controls } = toy.view(s, lang);
        for (const line of plainArt(board).split('\n'))
          expect(line.length, `${lang}: ${line}`).toBeLessThanOrEqual(36);
        expect(new Set(controls.map((c) => c.id)).size).toBe(controls.length);
      }
    };
    look();
    for (const [fact, ...presses] of WAYS[id]) {
      expect(s.facts).not.toContain(fact);
      for (const [press, value = '', roll = 0.5] of presses) {
        const control = toy.view(s, 'en').controls.find((c) => c.id === press);
        expect(control, press).toBeDefined();
        expect(control?.kind === 'button' && control.off).toBeFalsy();
        s = await toy.act(s, press, value, roll);
        look();
      }
      expect(s.facts).toContain(fact);
    }
  });

  it('are asked only for what they can do, in an order that works', () => {
    for (const lesson of ALL_LESSONS)
      for (const step of lesson.steps)
        for (const { toy } of step.learn ?? []) {
          if (!toy) continue;
          const order = WAYS[toy.id].map(([fact]) => fact);
          const asked = toy.tasks.flatMap((t) => t.needs).map((n) => order.indexOf(n));
          expect(asked).not.toContain(-1);
          expect(asked).toEqual([...asked].sort((a, b) => a - b));
        }
  });

  it('use a real hash', async () => {
    const real = createHash('sha256').update('Hello').digest('hex');
    expect(await sha256('Hello')).toBe(real);
  });
  it('take no highlight signs from typing', async () => {
    const s = await TOYS.chain.act(await TOYS.chain.start(), '0', '«x»', 0);
    expect(TOYS.chain.view(s, 'en').board).toContain(' #1 x\n');
  });
});
