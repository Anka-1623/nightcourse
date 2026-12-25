import { describe, expect, it } from 'vitest';
import { ALL_IDS, CORE_IDS, trackIds } from '../src/content/course';
import { GOALS, LEVELS, pathLessons } from '../src/content/paths';
import { dict, LANGS } from '../src/i18n';

describe('paths', () => {
  it.each(GOALS)('%s lists real lessons once, and fewer for people who know the basics', (goal) => {
    const [all, known] = LEVELS.map((level) => pathLessons(goal, level));
    for (const path of [all, known]) {
      expect(new Set(path).size).toBe(path.length);
      expect(path.every((n) => ALL_IDS.includes(n))).toBe(true);
    }
    expect(known.length).toBeLessThan(all.length);
    expect(all.slice(-known.length)).toEqual(known);
    /* beginners start from zero, everyone else past the first lessons */
    expect(all[0]).toBe(501);
  });
  it('cover what they promise and end with a project', () => {
    const [vote, firstDay, tickets, online] = trackIds('project');
    expect(pathLessons('midnight', 'new')).toEqual([...trackIds('basics'), ...CORE_IDS, vote]);
    expect([...pathLessons('all', 'new')].sort()).toEqual([...ALL_IDS].sort());
    for (const [track, project] of [
      ['compact', tickets],
      ['app', online],
      ['ecosystem', firstDay],
    ] as const) {
      const end = [...trackIds(track), project];
      expect(pathLessons(track, 'known').slice(-end.length)).toEqual(end);
    }
  });
  it('teach contracts before the app around them', () => {
    const compact = pathLessons('compact', 'known');
    expect(pathLessons('app', 'known').slice(0, compact.length)).toEqual(compact);
  });
  it('have words in every language', () => {
    for (const lang of LANGS) {
      const t = dict(lang).start;
      for (const id of GOALS) expect(t.goals[id].text).toMatch(/\.$/);
      for (const id of LEVELS) expect(t.levels[id].text).toMatch(/\.$/);
    }
  });
});
