import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { COMPACT_LESSONS, PROJECTS } from '../src/content';
import { compareCode } from '../src/lib/compact';

const flat = (code: string) => code.replace(/\s+/g, ' ').trim();
const read = (dir: string) =>
  readdirSync(dir)
    .filter((f) => f.endsWith('.compact'))
    .map((f) => flat(readFileSync(`${dir}/${f}`, 'utf8')));
const contracts = [...read('contracts'), ...read('contracts/rejected')];

const snippets = [...COMPACT_LESSONS, ...PROJECTS].flatMap((l) =>
  l.steps.flatMap((s, i): [string, string][] => {
    const at = `${l.id}.${i + 1}`;
    if (s.kind === 'fill') return [[at, s.code.replace('____', s.options[0])]];
    if (s.kind === 'write') return [[at, s.code.replace('____', () => s.answers[0])]];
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

describe('the finished project', () => {
  it('hands out the contract that was compiled', () => {
    const file = readFileSync('contracts/show.compact', 'utf8').trim();
    expect(PROJECTS.find((l) => l.result)?.result).toBe(file);
  });
});

describe('typed code', () => {
  const answers = ['assert(a == b, "No");\n  n.increment(1);', 'assert(b == a, "No");'];
  const ok = (typed: string) => compareCode(typed, answers).ok;

  it('ignores spacing, comments, quote style and the words of a message', () => {
    expect(ok('assert( a==b , "No" ) ; n . increment( 1 );')).toBe(true);
    expect(ok('// first\nassert(a == b, “Something else”); /* then */ n.increment(1);')).toBe(true);
    expect(ok('assert(b == a, "x");')).toBe(true);
  });
  it('is strict about everything else', () => {
    for (const bad of [
      'assert(a == b, "No"); n.increment(2);',
      'assert(a == b, "No"); N.increment(1);',
      'assert(a = = b, "No"); n.increment(1);',
      'assert(a == b, ""); n.increment(1);',
      'assert(a == b); n.increment(1);',
      'assert(b == a, "No"); n.increment(1);',
      '',
    ])
      expect(ok(bad), bad).toBe(false);
  });
  it('only frees strings that are messages', () => {
    expect(compareCode('pad(32, "y")', ['pad(32, "x")']).ok).toBe(false);
  });
  it('finds the answer that is closest', () => {
    const got = compareCode('assert(b == c', answers);
    expect(got).toMatchObject({ ok: false, unfinished: false, upTo: 11 });
    expect(got.next).toBe('assert(b == a');
    expect(compareCode('assert(a == b,', answers).unfinished).toBe(true);
  });
});
