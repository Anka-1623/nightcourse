import type { ExamQuestion, Page } from '../types';

/** A theme says everything twice, next to each other. */
export type Text = { en: string; tr: string };

/**
 * What a team can be asked to do. The server knows these names too, see the workshop migration.
 *
 * - `seats`     find your table. Every workshop starts with it.
 * - `talk`      the host explains and turns the slides. Everyone can ask to hear one again.
 * - `vote`      the room answers one question after the other. The host reveals what it said, and what's true.
 * - `try`       everyone does an exercise from a lesson
 * - `quiz`      everyone answers a few questions from the lessons
 * - `sort`      everyone puts cards on one of two piles
 * - `order`     the cards are spread over the team's screens, and have to be played in order
 * - `pieces`    every phone shows a different clue, and one phone takes the answer
 * - `crack`     the team divides 256 codes and finds the one behind a hash. With two rounds it's a race.
 * - `write`     everyone writes a line of the same contract
 * - `seal`      the team hides a code of its own
 * - `raid`      teams try to open each other's seals, and up to four vaults that the site brings along.
 *               One in four of those holds. Comes after `seal`.
 * - `design`    the team picks an idea for an app, and decides what it shows, proves and keeps private
 * - `show`      one team after the other presents its design, then everybody votes. Comes after `design`.
 * - `together`  one question each. The whole room lights the moon.
 */
type About<T> = {
  title: T;
  minutes: number;
  /** On everyone's own screen, and large on the big one. Not everyone has a phone, so say "screen". */
  body: T[];
  /** Diagram for the screen, at most 36 columns wide. */
  art?: T;
  /** What the host can say. Only the host sees it. */
  say: T[];
  /** Shown to a team that's done. */
  after?: T;
  /** For a team that's stuck, at most three, from a nudge to nearly the answer. Each costs 10 points. */
  hints?: T[];
  /** What people like to ask here, so that the host has an answer without looking elsewhere. */
  asked?: { q: T; a: T }[];
};
type Slide<T> = {
  title: T;
  body: T[];
  /** At most 36 columns wide. */
  art?: T;
  say: T[];
};
type Vote<T> = {
  ask: T;
  /** Two to four, in the order they're shown. */
  options: T[];
  /** The right one, counted from 0. Leave it out if it's a matter of opinion. */
  answer?: number;
  /** Shown with the result. */
  why: T;
  /** What the host can say about the result. */
  say: T;
};
/** 0 stays private, 1 is proved without being shown, 2 is there for everyone to see. */
export type Place = 0 | 1 | 2;
type Idea<T> = {
  name: T;
  /** What it's for, in one sentence. */
  about: T;
  /** Every idea of a stage has the same number of facts. */
  facts: { name: T; best: Place; why: T }[];
};
type Line<T> = {
  prompt: T;
  /** Compact code with `____` where the line goes. It has to come from `contracts/`. */
  code: string;
  answers: string[];
  explain: T;
};
/** For people who are done early: a question from a lesson, or one more line. */
type Extra<T, Q> = { extra?: { ask: Q } | { line: Line<T> } };
type Task<T, P, Q> =
  | { kind: 'seats' }
  /** With slides, their words go on the big screen in place of `body`, and `say` is only a start. */
  | { kind: 'talk'; slides?: Slide<T>[] }
  | { kind: 'vote'; votes: Vote<T>[] }
  | { kind: 'sort'; piles: [T, T]; cards: { text: T; pile: 0 | 1; why: T }[] }
  | { kind: 'order'; cards: { text: T; why: T }[] }
  | { kind: 'design'; ideas: Idea<T>[] }
  | { kind: 'show' }
  | { kind: 'crack'; rounds?: 1 | 2 }
  | { kind: 'seal' }
  | { kind: 'raid'; vaults?: 0 | 1 | 2 | 3 | 4 }
  | { kind: 'try'; page: P }
  | { kind: 'quiz'; ask: Q[] }
  | { kind: 'together'; ask: Q[] }
  | { kind: 'pieces'; clues: T[]; question: T; answers: string[] }
  | { kind: 'write'; lines: Line<T>[] };

/** A page of a lesson: lesson id, step and page, all counted like in `Progress`. */
export type PageAt = [lesson: number, step: number, page: number];
export type StageText = About<Text> & Extra<Text, string> & Task<Text, PageAt, string>;
export type Stage = About<string> & Extra<string, ExamQuestion> & Task<string, Page, ExamQuestion>;
export type StageKind = Stage['kind'];

type Theme<T, S> = {
  /** Names the theme in the database. Don't change it once a workshop has used it. */
  id: string;
  name: T;
  /** One sentence for the person who picks a theme. */
  about: T;
  stages: S[];
};
export type ThemeText = Theme<Text, StageText>;
/** A theme in one language, with everything it borrows from the lessons. */
export type WorkshopTheme = Theme<string, Stage>;

export const defineTheme = (theme: ThemeText) => theme;
