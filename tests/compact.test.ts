import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { COMPACT_LESSONS } from '../src/content';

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
  /* the contracts folder is what the real compiler was run on */
  it.each(snippets)('code in %s comes from a compiled contract: %s', (_, code) => {
    const parts = flat(code).split(' import CompactStandardLibrary; ');
    for (const part of parts) expect(contracts.some((c) => c.includes(part))).toBe(true);
  });
});
