import type { Lang } from '../../i18n';
import { dailyPool, getLesson } from '../index';
import meetMidnight from './meet-midnight';
import openNight from './open-night';
import type { Stage, StageText, Text, ThemeText, WorkshopTheme } from './types';

/** Themes to choose from. The first one is suggested. Add a file, put it here, and it's in. */
export const THEMES: ThemeText[] = [meetMidnight, openNight];

const isText = (v: object): v is Text => 'en' in v && 'tr' in v;
/** Picks one language, however deep the texts are. */
function speak(value: unknown, lang: Lang): unknown {
  if (Array.isArray(value)) return value.map((v) => speak(v, lang));
  if (typeof value !== 'object' || value === null) return value;
  if (isText(value)) return value[lang];
  return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, speak(v, lang)]));
}

function readStage(stage: StageText, lang: Lang): Stage {
  const pool = dailyPool(lang);
  const find = (key: string) => pool.find((q) => q.key === key)!;
  const words = speak(stage, lang) as Stage;
  if (stage.extra && 'ask' in stage.extra) words.extra = { ask: find(stage.extra.ask) };
  if (stage.kind === 'try') {
    const [lesson, step, page] = stage.page;
    return { ...words, page: getLesson(lang, lesson)!.steps[step].learn![page] } as Stage;
  }
  if (stage.kind === 'quiz' || stage.kind === 'together') {
    return { ...words, ask: stage.ask.map(find) } as Stage;
  }
  return words;
}

export const readTheme = (theme: ThemeText, lang: Lang): WorkshopTheme => ({
  id: theme.id,
  name: theme.name[lang],
  about: theme.about[lang],
  stages: theme.stages.map((s) => readStage(s, lang)),
});
export const readThemes = (lang: Lang) => THEMES.map((t) => readTheme(t, lang));
