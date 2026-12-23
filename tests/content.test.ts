import { describe, expect, it } from 'vitest';
import { COMPACT_LESSONS, examPool, LESSONS } from '../src/content';
import { EXAMS, LESSON_COUNT, MODULES } from '../src/content/course';
import { EXAM_IDS, type Step } from '../src/content/types';
import { plainArt } from '../src/lib/ascii';

const steps = [...LESSONS, ...COMPACT_LESSONS].flatMap((l) =>
  l.steps.map((s, i): [string, Step] => [`${l.id}.${i + 1}`, s]),
);

describe('course structure', () => {
  it('has one lesson per hour, in order', () => {
    expect(LESSONS.map((l) => l.id)).toEqual(Array.from({ length: LESSON_COUNT }, (_, i) => i + 1));
  });
  it('puts every lesson in exactly one module', () => {
    expect(MODULES.flatMap((m) => m.lessons)).toEqual(LESSONS.map((l) => l.id));
  });
  it.each(EXAM_IDS)('has enough distinct questions for exam %s', (id) => {
    const prompts = examPool(id).map((q) => q.prompt);
    expect(new Set(prompts).size).toBe(prompts.length);
    expect(prompts.length).toBeGreaterThanOrEqual(EXAMS[id].count);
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
