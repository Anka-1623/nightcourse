import { execFile } from 'node:child_process';
import { mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { promisify } from 'node:util';
import { afterAll, describe, expect, it } from 'vitest';
import { COMPACT_LESSONS, PROJECTS } from '../src/content';
import type { Typing } from '../src/content/types';
import { readThemes } from '../src/content/workshops';

/* Slow, and needs the real compiler: COMPACTC=/path/to/compactc npx vitest run tests/compiler.test.ts */
const compactc = process.env.COMPACTC;
const run = promisify(execFile);

const read = (dir: string) =>
  readdirSync(dir)
    .filter((f) => f.endsWith('.compact'))
    .map((f): [string, string] => [f, readFileSync(`${dir}/${f}`, 'utf8')]);
const good = read('contracts');

/** Each try at a typing exercise, put into the contract its code comes from. */
const words = (code: string) => code.trim().split(/\s+/);
const escape = (word: string) => word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const own = (s: Typing) =>
  new RegExp(
    words(s.code.replace('____', () => s.answers[0]))
      .map(escape)
      .join('\\s+'),
  );
/** The source with the line of an exercise replaced by what somebody could write there. */
function put(s: Typing, text: string) {
  const [, source] = good.find(([, code]) => own(s).test(code))!;
  return source.replace(own(s), () => s.code.replace('____', () => text));
}
type Try = [string, string, boolean];
const tries = [...COMPACT_LESSONS, ...PROJECTS.filter((l) => l.resultIs !== 'app')].flatMap((l) =>
  l.steps.flatMap((step, i) =>
    [step, ...(step.learn ?? []).flatMap((page) => page.type ?? [])].flatMap((s): Try[] => {
      if (!('answers' in s) || ('shell' in s && s.shell)) return [];
      const start = 'start' in s ? s.start : undefined;
      const at = `${l.id}.${i + 1}`;
      return [
        ...s.answers.map((a): Try => [`${at}: ${a}`, put(s, a), true]),
        ...(start ? [[`${at}: ${start}`, put(s, start), false] satisfies Try] : []),
      ];
    }),
  ),
);
const together = readThemes('en').flatMap((t) =>
  t.stages.flatMap((s) =>
    s.kind === 'write'
      ? s.lines.flatMap((l) => l.answers.map((a): Try => [`${t.id}: ${a}`, put(l, a), true]))
      : [],
  ),
);

describe.skipIf(!compactc).concurrent('the Compact compiler', () => {
  const dir = mkdtempSync(join(tmpdir(), 'nightcourse-'));
  afterAll(() => rmSync(dir, { recursive: true }));
  let n = 0;
  async function compiles(code: string) {
    const base = join(dir, String(n++));
    writeFileSync(`${base}.compact`, code);
    return run(compactc!, ['--skip-zk', `${base}.compact`, base]).then(
      () => true,
      () => false,
    );
  }

  it.each(good)(
    'accepts %s',
    async (_, code) => {
      expect(await compiles(code)).toBe(true);
    },
    60_000,
  );
  it.each(readdirSync('contracts/compiled'))(
    'makes exactly what the lab runs in %s',
    async (file) => {
      const name = file.replace('.js', '');
      const out = join(dir, `lab-${name}`);
      await run(compactc!, ['--skip-zk', `contracts/${name}.compact`, out]);
      const js = readFileSync(`${out}/contract/index.js`, 'utf8');
      expect(readFileSync(`contracts/compiled/${file}`, 'utf8')).toBe(
        js.replace(/^\/\/# sourceMappingURL.*\n?/m, ''),
      );
    },
    60_000,
  );
  it.each(read('contracts/rejected'))(
    'rejects %s',
    async (_, code) => {
      expect(await compiles(code)).toBe(false);
    },
    60_000,
  );
  it.each([...tries, ...together])(
    '%s',
    async (_, code, ok) => {
      expect(await compiles(code)).toBe(ok);
    },
    60_000,
  );
});
