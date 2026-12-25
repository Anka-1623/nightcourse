import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { APP_LESSONS, COMPACT_LESSONS, PROJECTS } from '../src/content';
import type { Lesson, Step } from '../src/content/types';
import { plainArt } from '../src/lib/ascii';
import { compareCode } from '../src/lib/compact';

const flat = (code: string) => code.replace(/\s+/g, ' ').trim();
const read = (dir: string) =>
  readdirSync(dir)
    .filter((f) => f.endsWith('.compact'))
    .map((f) => flat(readFileSync(`${dir}/${f}`, 'utf8')));
const contracts = [...read('contracts'), ...read('contracts/rejected')];

const app = readdirSync('examples/ticket-app/src').map((f) =>
  flat(readFileSync(`examples/ticket-app/src/${f}`, 'utf8')),
);

const isApp = (l: Lesson) => l.resultIs === 'app';
const asked = (s: Step, at: string): [string, string][] => {
  if (s.kind === 'fill') return [[at, s.code.replace('____', s.options[0])]];
  if (s.kind === 'write') return [[at, s.code.replace('____', () => s.answers[0])]];
  if (s.kind === 'order') return s.mono ? s.lines.map((line) => [at, line]) : [];
  return 'code' in s && s.code ? [[at, s.code]] : [];
};
const snippetsOf = (lessons: Lesson[]) =>
  lessons.flatMap((l) =>
    l.steps.flatMap((s, i): [string, string][] => {
      const at = `${l.id}.${i + 1}`;
      const taught = (s.learn ?? []).flatMap((page): [string, string][] =>
        page.code
          ? [[`${at} (explained)`, plainArt(page.code)]]
          : page.type && !page.type.shell
            ? [[`${at} (typed)`, page.type.code.replace('____', () => page.type!.answers[0])]]
            : [],
      );
      return [...taught, ...asked(s, at)];
    }),
  );
const snippets = snippetsOf([...COMPACT_LESSONS, ...PROJECTS.filter((l) => !isApp(l))]);

describe('Compact lessons', () => {
  /* the contracts folder is what the real compiler was run on */
  it.each(snippets)('code in %s comes from a compiled contract: %s', (_, code) => {
    const parts = flat(code).split(' import CompactStandardLibrary; ');
    for (const part of parts) expect(contracts.some((c) => c.includes(part))).toBe(true);
  });
});

describe('app lessons', () => {
  /* that folder is type-checked against the real packages, and its tests run the contract */
  it.each(snippetsOf([...APP_LESSONS, ...PROJECTS.filter(isApp)]))(
    'code in %s comes from the example app: %s',
    (_, code) => {
      expect(app.some((file) => file.includes(flat(code)))).toBe(true);
    },
  );
  it('hand out the file that was checked', () => {
    const file = readFileSync('examples/ticket-app/src/tickets.ts', 'utf8').trim();
    expect(PROJECTS.find(isApp)?.result).toBe(file);
  });
});

describe('the finished project', () => {
  it('hands out the contract that was compiled', () => {
    const file = readFileSync('contracts/show.compact', 'utf8').trim();
    expect(PROJECTS.find((l) => l.result && !isApp(l))?.result).toBe(file);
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
  it('takes both kinds of quotes, but not another text', () => {
    const same = (typed: string) => compareCode(typed, ["f(a).toThrow('No ticket');"]).ok;
    expect(same('f(a).toThrow("No ticket");')).toBe(true);
    expect(same('f(a).toThrow(‘No ticket’);')).toBe(true);
    expect(same("f(a).toThrow('Sold out');")).toBe(false);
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
