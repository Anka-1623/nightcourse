import { describe, expect, it } from 'vitest';
import {
  ALL_LESSONS as ALL,
  examPool,
  getLesson,
  getTrackLesson,
  LESSONS,
  TRACK_LESSONS,
} from '../src/content';
import {
  ALL_IDS,
  EXAMS,
  LESSON_COUNT,
  lessonHref,
  MODULES,
  timeOf,
  TRACK_IDS,
  trackEnd,
  trackIds,
  trackOf,
} from '../src/content/course';
import { EXAM_IDS, type Step } from '../src/content/types';
import { TR } from '../src/content/tr';
import { LANGS } from '../src/i18n';
import { plainArt } from '../src/lib/ascii';
import { compareCode } from '../src/lib/compact';

const steps = LANGS.flatMap((lang) =>
  ALL.flatMap((l) =>
    getLesson(lang, l.id)!.steps.map((s, i): [string, Step] => [`${lang} ${l.id}.${i + 1}`, s]),
  ),
);

describe('course structure', () => {
  it('has one lesson per hour, in order', () => {
    expect(LESSONS.map((l) => l.id)).toEqual(Array.from({ length: LESSON_COUNT }, (_, i) => i + 1));
  });
  it.each(TRACK_IDS)('has every lesson of the %s track, in order', (id) => {
    expect(TRACK_LESSONS[id].map((l) => l.id)).toEqual(trackIds(id));
    /* general knowledge has no page in the Midnight docs */
    if (id !== 'basics') for (const l of TRACK_LESSONS[id]) expect(l.docs).toBeTruthy();
  });
  it('has an address and a time for every lesson', () => {
    expect(ALL.map((l) => l.id)).toEqual(ALL_IDS);
    expect([23, 501, 508, 101, 110, 121, 401, 409, 201, 208, 301].map(timeOf)).toEqual([
      '23:00',
      '22:10',
      '23:20',
      '00:10',
      '01:40',
      '03:30',
      '04:10',
      '05:30',
      '06:10',
      '07:20',
      '08:10',
    ]);
    expect([trackEnd('compact', 10), trackEnd('ecosystem')]).toEqual(['01:40', '07:20']);
    expect([3, 103, 203].map(lessonHref)).toEqual(['/learn/3', '/compact/3', '/ecosystem/3']);
    expect([23, 24, 100, 121, 122, 209, 303].map(trackOf)).toEqual([
      null,
      null,
      null,
      'compact',
      null,
      null,
      'project',
    ]);
    expect(getTrackLesson('en', 'compact', '3')?.id).toBe(103);
    for (const [track, n] of [
      ['nope', '1'],
      ['ecosystem', '9'],
      ['compact', 'x'],
      ['toString', '1'],
    ])
      expect(getTrackLesson('en', track, n)).toBeUndefined();
  });
  it('starts every lesson with a page that says why', () => {
    for (const { id, steps } of ALL) expect(steps[0].learn?.length, `lesson ${id}`).toBeTruthy();
  });

  it('has at most six questions in a lesson, so its XP fits the league', () => {
    for (const l of ALL)
      expect(l.steps.filter((s) => s.kind !== 'read').length, `${l.id}`).toBeLessThanOrEqual(6);
  });
  it('puts every lesson in exactly one module', () => {
    expect(MODULES.flatMap((m) => m.lessons)).toEqual(LESSONS.map((l) => l.id));
  });
  it.each(EXAM_IDS)('has enough distinct questions for exam %s', (id) => {
    for (const lang of LANGS) {
      const prompts = examPool(lang, id).map((q) => q.prompt);
      expect(new Set(prompts).size).toBe(prompts.length);
      expect(prompts.length).toBeGreaterThanOrEqual(EXAMS[id].count);
    }
  });
});

describe('Turkish', () => {
  it.each(ALL.map((l) => [l.id, l] as const))('covers all of lesson %i', (id, lesson) => {
    const words = TR[id];
    expect(words.steps).toHaveLength(lesson.steps.length);
    lesson.steps.forEach((step, i) => {
      const text = words.steps[i];
      expect(text.learn?.length).toBe(step.learn?.length);
      step.learn?.forEach((page, n) => {
        const said = text.learn![n];
        expect(said.body).toHaveLength(page.body.length);
        expect(said.notes?.length).toBe(page.notes?.length);
        expect(!!said.art).toBe(!!page.art);
        expect(said.tasks?.length).toBe((page.run ?? page.toy)?.tasks.length);
        expect(!!said.explain).toBe(!!page.type);
      });
      if (step.kind === 'read') {
        expect(text.heading).toBeTruthy();
        expect(text.body).toHaveLength(step.body.length);
        return;
      }
      expect(text.prompt).toBeTruthy();
      expect(text.explain).toBeTruthy();
      if (step.kind === 'choice' && text.options) expect(text.options).toHaveLength(4);
      if (step.kind === 'choice' && !step.code) expect(text.options).toBeDefined();
      if (step.kind === 'sort') expect(text.items).toHaveLength(step.items.length);
      if (step.kind === 'sort' && text.labels) expect(text.labels).toHaveLength(step.labels.length);
      if (step.kind === 'order' && !step.mono) expect(text.lines).toHaveLength(step.lines.length);
    });
  });
  it('keeps question keys, so progress carries over', () => {
    const keys = (lang: 'en' | 'tr') => examPool(lang, 'e3').map((q) => q.key);
    expect(keys('tr')).toEqual(keys('en'));
  });
});

describe.each(steps)('step %s', (_, step) => {
  it('has a diagram that fits and closes its highlights', () => {
    for (const { art } of [step, ...(step.learn ?? [])]) {
      if (!art) continue;
      for (const line of plainArt(art).split('\n')) expect(line.length).toBeLessThanOrEqual(36);
      for (const line of art.split('\n')) expect(line.replace(/«[^«»]*»/g, '')).not.toMatch(/[«»]/);
    }
  });
  it('can be answered', () => {
    switch (step.kind) {
      case 'read':
        expect(step.body.length).toBeGreaterThan(0);
        break;
      case 'sort':
        for (const [, label] of step.items) expect(step.labels[label]).toBeDefined();
        break;
      case 'order':
        expect(new Set(step.lines).size).toBe(step.lines.length);
        break;
      case 'write':
        expect(step.code.split('____')).toHaveLength(2);
        for (const answer of step.answers) expect(compareCode(answer, step.answers).ok).toBe(true);
        if (step.start) expect(compareCode(step.start, step.answers).ok).toBe(false);
        break;
      default:
        expect(new Set(step.options).size).toBe(4);
        if (step.kind === 'fill') expect(step.code.split('____')).toHaveLength(2);
    }
  });
});
