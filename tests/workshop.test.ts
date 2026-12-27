import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { getLesson } from '../src/content';
import { planOf } from '../src/content/workshops/plan';
import { readTheme, THEMES } from '../src/content/workshops';
import { LANGS } from '../src/i18n';
import { workshopEn, workshopTr } from '../src/i18n/workshop';
import { plainArt } from '../src/lib/ascii';
import { compareCode } from '../src/lib/compact';
import { allSeals, CODES, newSalt, openVault, shareOf, tryAll } from '../src/lib/vault';
import { review } from '../src/lib/design';
import { calledAt, calledBy, drawEnds, signArt, signName, SPIN_MS } from '../src/lib/draw';
import { moveOn, slidesOf } from '../src/lib/lead';
import { cleanCode, clock, madeUpName } from '../src/lib/workshop';
import type { Stage } from '../src/content/workshops/types';

const contracts = readdirSync('contracts')
  .filter((f) => f.endsWith('.compact'))
  .map((f) => readFileSync(`contracts/${f}`, 'utf8').replace(/\s+/g, ' '));

describe.each(THEMES.map((t) => [t.id, t] as const))('theme %s', (_, theme) => {
  it('has a name the database takes, and starts at the tables', () => {
    expect(theme.id).toMatch(/^[a-z0-9-]{1,40}$/);
    expect(theme.stages[0].kind).toBe('seats');
    expect(theme.stages.length).toBeLessThanOrEqual(24);
  });
  it('only raids what was sealed before', () => {
    const kinds = theme.stages.map((s) => s.kind);
    if (kinds.includes('raid')) {
      expect(kinds).toContain('seal');
      expect(kinds.indexOf('seal')).toBeLessThan(kinds.indexOf('raid'));
    }
    /* a team has one seal and one code */
    for (const once of ['seal', 'crack', 'raid', 'design', 'show'])
      expect(kinds.filter((k) => k === once).length).toBeLessThanOrEqual(1);
    if (kinds.includes('show')) {
      expect(kinds).toContain('design');
      expect(kinds.indexOf('design')).toBeLessThan(kinds.indexOf('show'));
    }
  });
  it.each(LANGS)('is complete in %s', (lang) => {
    const { stages, name, about } = readTheme(theme, lang);
    expect(name && about).toBeTruthy();
    for (const s of stages) {
      expect(s.title).toBeTruthy();
      expect(s.body.length).toBeGreaterThan(0);
      expect(s.say.length).toBeGreaterThan(0);
      for (const text of [...s.body, ...s.say]) expect(text).toBeTruthy();
      for (const line of plainArt(s.art ?? '').split('\n')) expect(line.length).toBeLessThan(37);
      if (s.kind === 'try') expect(s.page.toy ?? s.page.run).toBeTruthy();
      if (s.kind === 'quiz' || s.kind === 'together')
        for (const q of s.ask) expect(q?.options).toHaveLength(4);
      if (s.kind === 'pieces') {
        expect(s.clues.length).toBeGreaterThan(1);
        expect(s.answers.length).toBeGreaterThan(0);
      }
      for (const { q, a } of s.asked ?? []) expect(q && a).toBeTruthy();
      if (s.kind === 'talk')
        for (const slide of s.slides ?? []) {
          expect(slide.title && slide.body.length && slide.say.length).toBeTruthy();
          for (const line of plainArt(slide.art ?? '').split('\n'))
            expect(line.length, line).toBeLessThan(37);
        }
      if (s.kind === 'vote')
        for (const v of s.votes) {
          expect(v.options.length).toBeGreaterThan(1);
          expect(v.options.length).toBeLessThan(5);
          expect(v.options.every(Boolean) && v.why && v.say).toBeTruthy();
          if (v.answer !== undefined) expect(v.options[v.answer]).toBeTruthy();
        }
      if (s.kind === 'sort') {
        for (const c of s.cards) expect(c.text && c.why).toBeTruthy();
        expect(new Set(s.cards.map((c) => c.pile)).size).toBe(2);
      }
      if (s.kind === 'order') for (const c of s.cards) expect(c.text && c.why).toBeTruthy();
      if (s.kind === 'design') {
        /* the server only knows one number of facts */
        expect(new Set(s.ideas.map((i) => i.facts.length)).size).toBe(1);
        for (const idea of s.ideas) {
          expect(idea.name && idea.about).toBeTruthy();
          expect(new Set(idea.facts.map((f) => f.best)).size).toBe(3);
          for (const f of idea.facts) expect(f.name && f.why).toBeTruthy();
        }
      }
      expect((s.hints ?? []).length).toBeLessThanOrEqual(3);
      for (const hint of s.hints ?? []) expect(hint).toBeTruthy();
      if (s.extra && 'ask' in s.extra) expect(s.extra.ask?.options).toHaveLength(4);
      const lines = s.kind === 'write' ? [...s.lines] : [];
      if (s.extra && 'line' in s.extra) lines.push(s.extra.line);
      if (lines.length)
        for (const line of lines) {
          expect(line.code.split('____')).toHaveLength(2);
          expect(line.prompt && line.explain).toBeTruthy();
          for (const a of line.answers) expect(compareCode(a, line.answers).ok).toBe(true);
          const whole = line.code.replace('____', () => line.answers[0]).replace(/\s+/g, ' ');
          expect(
            contracts.some((c) => c.includes(whole)),
            whole,
          ).toBe(true);
        }
    }
  });
  it('says the same in both languages', () => {
    const shape = (lang: 'en' | 'tr') =>
      readTheme(theme, lang).stages.map((s) => [
        s.kind,
        s.body.length,
        s.say.length,
        !!s.after,
        s.hints?.length,
        !!s.extra,
        s.asked?.length,
        s.kind === 'talk' && s.slides?.map((x) => [x.body.length, x.say.length, !!x.art]),
        s.kind === 'vote' && s.votes.map((v) => [v.options.length, v.answer]),
        s.kind === 'design' && s.ideas.map((x) => x.facts.map((f) => f.best)),
      ]);
    expect(shape('tr')).toEqual(shape('en'));
  });
  it('makes a plan the database accepts', () => {
    for (const s of planOf(readTheme(theme, 'en'))) {
      expect(s.parts).toBeGreaterThanOrEqual(1);
      expect(s.parts).toBeLessThanOrEqual(9);
      expect(s.minutes).toBeGreaterThanOrEqual(1);
      expect(s.minutes).toBeLessThanOrEqual(99);
    }
  });
});

it('asks nobody the same question twice in an evening', () => {
  for (const theme of THEMES) {
    const asked = theme.stages.flatMap((s) => [
      ...(s.kind === 'quiz' || s.kind === 'together' ? s.ask : []),
      ...(s.extra && 'ask' in s.extra ? [s.extra.ask] : []),
    ]);
    expect(new Set(asked).size).toBe(asked.length);
  }
});

describe('the clues of the open night', () => {
  const facts = [
    (n: number) => n >= 100 && n <= 130,
    (n: number) => n % 7 === 0,
    (n: number) => n % 2 === 1,
    (n: number) => [...String(n)].reduce((sum, d) => sum + Number(d), 0) >= 9,
  ];
  const all = Array.from({ length: 1000 }, (_, n) => n);
  it('fit one number only, and only together', () => {
    const night = THEMES.find((t) => t.id === 'open-night')!;
    const pieces = night.stages.find((s) => s.kind === 'pieces')!;
    const fits = all.filter((n) => facts.every((f) => f(n)));
    expect(fits.map(String)).toEqual(pieces.answers);
    facts.forEach((_, skip) =>
      expect(all.filter((n) => facts.every((f, i) => i === skip || f(n))).length).toBeGreaterThan(
        1,
      ),
    );
  });
});

describe('codes and seals', () => {
  it('come from the contracts of the lessons, and are all different', async () => {
    const { plain, fixed } = await allSeals();
    for (const list of [plain, fixed]) {
      expect(new Set(list).size).toBe(CODES);
      for (const h of list) expect(h).toMatch(/^[0-9a-f]{64}$/);
    }
  });
  it('give way to 256 tries, unless the salt is secret', async () => {
    const vault = await openVault();
    expect(tryAll(vault, 'plain', vault.seal('plain', 173)).code).toBe(173);
    expect(tryAll(vault, 'fixed', vault.seal('fixed', 0)).code).toBe(0);
    expect(tryAll(vault, 'secret', vault.seal('secret', 173, newSalt())).code).toBeNull();
  });
  it.each([1, 2, 3, 4, 5, 6, 7])('are shared out among %i people without gaps', (size) => {
    const all = Array.from({ length: size }, (_, rank) => shareOf(rank, size)).flat();
    expect(all).toEqual(Array.from({ length: CODES }, (_, i) => i));
  });
});

describe('names and codes', () => {
  it.each(LANGS)('gives 400 people different names in %s', (lang) => {
    const names = Array.from({ length: 400 }, (_, n) => madeUpName(n, lang));
    expect(new Set(names).size).toBe(400);
    for (const name of names) expect(name).not.toContain('undefined');
  });
  it('reads a code however it was typed', () => {
    expect(cleanCode(' ab-c 2 3 ')).toBe('ABC23');
    expect(clock(605)).toBe('10:05');
  });
});

it('has the same lists in both languages', () => {
  expect(workshopTr.meanwhile).toHaveLength(workshopEn.meanwhile.length);
  expect(workshopTr.howSteps).toHaveLength(workshopEn.howSteps.length);
  expect(workshopTr.needs).toHaveLength(workshopEn.needs.length);
  expect(workshopTr.host.kitSteps).toHaveLength(workshopEn.host.kitSteps.length);
  expect(getLesson('tr', 6)).toBeTruthy();
});

describe('the draw', () => {
  it.each([1, 2, 5, 12, 30, 60])('calls %i teams one by one, and not for ages', (teams) => {
    expect(calledBy(SPIN_MS - 1, teams)).toBe(0);
    for (let team = 1; team <= teams; team++) {
      expect(calledBy(calledAt(team, teams) + 1, teams)).toBe(team);
      if (team > 1) expect(calledAt(team, teams)).toBeGreaterThan(calledAt(team - 1, teams));
    }
    expect(calledBy(1e9, teams)).toBe(teams);
    expect(drawEnds(teams)).toBeLessThan(45_000);
  });
  it.each(LANGS)('has a sign for every team in %s', (lang) => {
    const names = Array.from({ length: 60 }, (_, i) => signName(i + 1, lang));
    expect(names.every((n) => n && !n.includes('undefined'))).toBe(true);
    expect(new Set(names.slice(0, 12)).size).toBe(12);
    for (let team = 1; team <= 12; team++) {
      expect(signArt(team).trim()).not.toBe('');
      expect(signArt(team, 0)).not.toBe(signArt(team));
    }
  });
});

it('leads from one step to the next, without skipping an answer', () => {
  for (const theme of THEMES)
    for (const lang of LANGS)
      for (const s of readTheme(theme, lang).stages as Stage[]) {
        const designs = Array.from({ length: 3 }, (_, i) => ({ team: i + 1, picks: [0] }));
        const at = { slide: 0, shown: false, designs };
        const steps: string[] = [];
        for (let i = 0; i < 40; i++) {
          const move = moveOn(s, at);
          steps.push(move.does);
          if (move.does === 'next') break;
          if (move.does === 'show') at.shown = true;
          else Object.assign(at, { slide: move.to, shown: false });
        }
        expect(steps.at(-1)).toBe('next');
        expect(at.slide).toBe(slidesOf(s, designs.length) - 1);
        expect(steps.filter((x) => x === 'show')).toHaveLength(
          s.kind === 'vote' ? s.votes.length : s.kind === 'show' ? 1 : 0,
        );
      }
  const show = { kind: 'show' } as Stage;
  expect(moveOn(show, { slide: 0, shown: false, designs: [] })).toEqual({ does: 'next' });
});

it('notices what a design gives away', () => {
  const s = readTheme(
    THEMES.find((t) => t.id === 'meet-midnight')!,
    'en',
  ).stages;
  const { ideas } = s.find((x) => x.kind === 'design')!;
  ideas.forEach((idea, i) => {
    const best = review(ideas, { picks: [i, ...idea.facts.map((f) => f.best)] });
    expect(best.idea).toBe(idea);
    expect(best.leaked).toEqual([]);
    expect(best.unchecked).toEqual([]);
    expect(review(ideas, { picks: [i, 2, 2, 2, 2] }).leaked.length).toBeGreaterThan(0);
    expect(review(ideas, { picks: [i, 0, 0, 0, 0] }).unchecked.length).toBeGreaterThan(0);
  });
});
