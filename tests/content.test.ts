import { describe, expect, it } from 'vitest';
import { COMPACT_LESSONS, examPool, getLesson, LESSONS } from '../src/content';
import { EXAMS, LESSON_COUNT, MODULES } from '../src/content/course';
import { EXAM_IDS, type Step } from '../src/content/types';
import { TR } from '../src/content/tr';
import { LANGS } from '../src/i18n';
import { plainArt } from '../src/lib/ascii';

const ALL = [...LESSONS, ...COMPACT_LESSONS];
const steps = LANGS.flatMap((lang) =>
  ALL.flatMap((l) =>
    getLesson(lang, l.id)!.steps.map((s, i): [string, Step] => [`${lang} ${l.id}.${i + 1}`, s]),
  ),
);

describe('course structure', () => {
  it('has one lesson per hour, in order', () => {
    expect(LESSONS.map((l) => l.id)).toEqual(Array.from({ length: LESSON_COUNT }, (_, i) => i + 1));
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
    if (!step.art) return;
    for (const line of plainArt(step.art).split('\n')) expect(line.length).toBeLessThanOrEqual(36);
    expect(step.art.split('«').length).toBe(step.art.split('»').length);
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
      default:
        expect(new Set(step.options).size).toBe(4);
        if (step.kind === 'fill') expect(step.code.split('____')).toHaveLength(2);
    }
  });
});
