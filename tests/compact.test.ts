import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { COMPACT_LESSONS } from '../src/content';
import { COMPACT_BASE, COMPACT_COUNT, lessonHref, timeOf } from '../src/content/course';

const flat = (code: string) => code.replace(/\s+/g, ' ').trim();
const read = (dir: string) =>
  readdirSync(dir)
    .filter((f) => f.endsWith('.compact'))
    .map((f) => flat(readFileSync(`${dir}/${f}`, 'utf8')));
const contracts = [...read('contracts'), ...read('contracts/rejected')];

const snippets = COMPACT_LESSONS.flatMap((l) =>
  l.steps.flatMap((s, i): [string, string][] => {
    const at = `${l.id}.${i + 1}`;
    if (s.kind === 'fill') return [[at, s.code.replace('____', s.options[0])]];
    if (s.kind === 'order') return s.mono ? s.lines.map((line) => [at, line]) : [];
    return 'code' in s && s.code ? [[at, s.code]] : [];
  }),
);

describe('Compact lessons', () => {
  it('are numbered and timed after midnight', () => {
    expect(COMPACT_LESSONS.map((l) => l.id - COMPACT_BASE)).toEqual(
      Array.from({ length: COMPACT_COUNT }, (_, i) => i + 1),
    );
    expect([timeOf(101), timeOf(110), timeOf(23)]).toEqual(['00:10', '01:40', '23:00']);
    expect(lessonHref(103)).toBe('/compact/3');
  });
  /* the contracts folder is what the real compiler was run on */
  it.each(snippets)('code in %s comes from a compiled contract: %s', (_, code) => {
    const parts = flat(code).split(' import CompactStandardLibrary; ');
    for (const part of parts) expect(contracts.some((c) => c.includes(part))).toBe(true);
  });
});
