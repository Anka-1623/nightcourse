import type { LessonText } from '../translate';
import { app } from './app';
import { basics } from './basics';
import { compact } from './compact';
import { ecosystem } from './ecosystem';
import { project } from './project';
import { lessons1to11 } from './lessons-01-11';
import { lessons12to23 } from './lessons-12-23';

/** Turkish words for every lesson, by lesson id. Same order as in the English files. */
export const TR: Record<number, LessonText> = {
  ...lessons1to11,
  ...lessons12to23,
  ...basics,
  ...compact,
  ...app,
  ...ecosystem,
  ...project,
};
