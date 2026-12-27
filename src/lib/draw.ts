import type { Lang } from '../i18n';

/* ---------- when a team is called ---------- */

/** Names tumble first, so that everyone has looked up. */
export const SPIN_MS = 6000;
/** Teams are called one by one, and a large room doesn't take longer than this for all of them. */
const ALL_MS = 18_000;
export const stepMs = (teams: number) => Math.min(1800, ALL_MS / Math.max(1, teams));
/** Milliseconds after the draw. Every screen works it out alone and still comes to the same moment. */
export const calledAt = (team: number, teams: number) => SPIN_MS + (team - 1) * stepMs(teams);
/** How many teams have been called. */
export const calledBy = (ms: number, teams: number) =>
  ms < SPIN_MS ? 0 : Math.min(teams, Math.floor((ms - SPIN_MS) / stepMs(teams)) + 1);
/** After this everyone is just looking for their table. */
export const drawEnds = (teams: number) => calledAt(teams, teams) + 2600;

/* ---------- a constellation for every team ---------- */

type Point = [x: number, y: number];
type Sign = { name: Record<Lang, string>; stars: Point[]; lines: [number, number][] };
const chain = (n: number): [number, number][] =>
  Array.from({ length: n - 1 }, (_, i) => [i, i + 1]);

const WIDTH = 23;
const HEIGHT = 9;
/** Roughly as they look in the sky. */
const SIGNS: Sign[] = [
  {
    name: { en: 'Big Dipper', tr: 'Büyük Kepçe' },
    stars: [
      [0, 1],
      [5, 1],
      [9, 3],
      [13, 4],
      [14, 7],
      [21, 7],
      [22, 3],
    ],
    lines: [...chain(7), [6, 3]],
  },
  {
    name: { en: 'Cassiopeia', tr: 'Kraliçe' },
    stars: [
      [1, 2],
      [6, 7],
      [11, 3],
      [16, 7],
      [21, 1],
    ],
    lines: chain(5),
  },
  {
    name: { en: 'Orion', tr: 'Avcı' },
    stars: [
      [5, 0],
      [17, 1],
      [9, 4],
      [11, 4],
      [13, 4],
      [6, 8],
      [18, 8],
    ],
    lines: [
      [0, 2],
      [1, 4],
      [2, 3],
      [3, 4],
      [2, 5],
      [4, 6],
      [0, 1],
    ],
  },
  {
    name: { en: 'Swan', tr: 'Kuğu' },
    stars: [
      [11, 0],
      [11, 3],
      [11, 8],
      [2, 5],
      [20, 5],
    ],
    lines: [
      [0, 1],
      [1, 2],
      [1, 3],
      [1, 4],
    ],
  },
  {
    name: { en: 'Lyre', tr: 'Çalgı' },
    stars: [
      [14, 0],
      [9, 2],
      [15, 3],
      [12, 8],
      [6, 7],
    ],
    lines: [
      [0, 1],
      [0, 2],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 1],
    ],
  },
  {
    name: { en: 'Lion', tr: 'Aslan' },
    stars: [
      [5, 0],
      [2, 1],
      [2, 3],
      [5, 4],
      [5, 7],
      [17, 7],
      [22, 7],
      [17, 4],
    ],
    lines: [...chain(8), [7, 3]],
  },
  {
    name: { en: 'Scorpion', tr: 'Akrep' },
    stars: [
      [1, 0],
      [1, 3],
      [6, 2],
      [9, 3],
      [11, 5],
      [12, 7],
      [16, 8],
      [20, 7],
      [19, 5],
    ],
    lines: [
      [0, 2],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
      [5, 6],
      [6, 7],
      [7, 8],
    ],
  },
  {
    name: { en: 'Twins', tr: 'İkizler' },
    stars: [
      [6, 0],
      [15, 0],
      [5, 4],
      [16, 4],
      [2, 8],
      [20, 8],
    ],
    lines: [
      [0, 2],
      [2, 4],
      [1, 3],
      [3, 5],
      [2, 3],
    ],
  },
  {
    name: { en: 'Bull', tr: 'Boğa' },
    stars: [
      [1, 0],
      [21, 0],
      [8, 5],
      [14, 5],
      [11, 8],
    ],
    lines: [
      [0, 2],
      [2, 4],
      [4, 3],
      [3, 1],
    ],
  },
  {
    name: { en: 'Dolphin', tr: 'Yunus' },
    stars: [
      [13, 0],
      [19, 1],
      [17, 4],
      [11, 3],
      [4, 8],
    ],
    lines: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 0],
      [3, 4],
    ],
  },
  {
    name: { en: 'Crown', tr: 'Taç' },
    stars: [
      [1, 1],
      [3, 5],
      [8, 8],
      [14, 8],
      [19, 5],
      [21, 1],
    ],
    lines: chain(6),
  },
  {
    name: { en: 'Winged Horse', tr: 'Kanatlı At' },
    stars: [
      [8, 1],
      [20, 1],
      [20, 7],
      [8, 7],
      [3, 8],
      [0, 5],
    ],
    lines: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 0],
      [3, 4],
      [4, 5],
    ],
  },
];
const signOf = (team: number) => SIGNS[(team - 1) % SIGNS.length];
export const signName = (team: number, lang: Lang) => signOf(team).name[lang];

/** Stars and the lines between them. `share` is how much of it has been drawn, 0 to 1. */
export function signArt(team: number, share = 1): string {
  const { stars, lines } = signOf(team);
  const rows = Array.from({ length: HEIGHT }, () => Array<string>(WIDTH).fill(' '));
  const shown = Math.round(share * lines.length);
  for (const [a, b] of lines.slice(0, shown)) {
    const [[x1, y1], [x2, y2]] = [stars[a], stars[b]];
    const steps = Math.max(Math.ceil(Math.abs(x2 - x1) / 2), Math.abs(y2 - y1));
    for (let i = 1; i < steps; i++) {
      const [x, y] = [x1 + ((x2 - x1) * i) / steps, y1 + ((y2 - y1) * i) / steps];
      rows[Math.round(y)][Math.round(x)] = '.';
    }
  }
  for (const [x, y] of stars) rows[y][x] = share > 0 ? '*' : '.';
  return rows.map((r) => r.join('')).join('\n');
}
