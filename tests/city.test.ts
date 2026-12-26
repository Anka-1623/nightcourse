import { describe, expect, it } from 'vitest';
import { buildCity, drawCity, STREAK_S } from '../src/lib/city';

const people = (n: number) => Array.from({ length: n }, (_, i) => [i, 9] as const);
const SIZES = [
  ['a projector', 150, 46, { left: 57, right: 100, bottom: 21, code: 29 }],
  ['an old projector', 150, 61, { left: 57, right: 110, bottom: 27, code: 34 }],
  ['a phone', 38, 18, undefined],
  ['a very small box', 34, 16, undefined],
] as const;

describe.each(SIZES)('the night city on %s', (name, cols, rows, clear) => {
  const city = buildCity(cols, rows, clear);
  const draw = (n: number, more = {}) =>
    drawCity(city, { t: 3, lit: people(n), share: 0.5, streaks: [], ...more });

  it('fills its box exactly, at any time', () => {
    for (const t of [0, 1.7, 40, 9999]) {
      const { bright, dim } = draw(12, { t, mine: 3, names: 'ayse_k   can_dev' });
      for (const layer of [bright, dim]) {
        const lines = layer.split('\n');
        expect(lines).toHaveLength(rows);
        for (const line of lines) expect(line).toHaveLength(cols);
      }
    }
  });
  it('lights one more window for everyone who comes', () => {
    const windows = (n: number) => draw(n).bright.split('##').length;
    const room = Math.min(city.windows.length, 40);
    /* the moon has some of these characters too, so only the difference counts */
    if (!clear) expect(city.windows.length).toBeGreaterThan(4);
    else expect(city.windows.length).toBeGreaterThan(40);
    expect(windows(room) - windows(0)).toBeGreaterThanOrEqual(room - 2);
  });
  it('never covers the words with houses', () => {
    if (!clear) return;
    for (const [x, y] of city.windows)
      expect(y).toBeGreaterThan(x < clear.left ? clear.code : clear.bottom);
    /* a star flies around them */
    const words = (streaks: { text: string; n: number; age: number }[]) =>
      draw(0, { streaks })
        .bright.split('\n')
        .slice(0, clear.bottom + 1)
        .map((line) => line.slice(clear.left, clear.right))
        .join('')
        .trim();
    for (let n = 0; n < 20; n++)
      for (const age of [0, 0.2, 0.4, 0.6, 0.79]) expect(words([{ text: 'x', n, age }])).toBe('');
    expect(city.sky.top).toBeGreaterThan(clear.bottom);
  });
  it('writes a name in the sky and takes it away again', () => {
    for (let n = 0; n < 12; n++) {
      const at = (age: number) =>
        draw(3, { streaks: [{ text: 'a_name_of_20_letters', n, age }] }).bright;
      expect(at(2)).toContain('a_name_of_20_letters');
      expect(at(STREAK_S + 1)).not.toContain('a_name');
      expect(at(-1)).not.toContain('a_name');
    }
  });
});
