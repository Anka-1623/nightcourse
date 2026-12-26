import { moon } from './ascii';

/**
 * The waiting room of a workshop: a city at night, drawn with characters. Everyone who arrives
 * lights a window. Pure functions, `t` is in seconds.
 */

/** Always the same number between 0 and 1 for the same input. */
function chance(n: number): number {
  let x = Math.imul((n + 1) ^ 0x9e3779b9, 0x85ebca6b);
  x = Math.imul(x ^ (x >>> 15), 0xc2b2ae35);
  x ^= x >>> 13;
  return (x >>> 0) / 2 ** 32;
}

/** Is this spot behind the words? */
const behind = (clear: Clear | undefined, x: number, y: number) =>
  !!clear && x > clear.left - 2 && x < clear.right + 2 && y <= clear.bottom;

type Grid = string[][];
const grid = (cols: number, rows: number, fill: string): Grid =>
  Array.from({ length: rows }, () => Array<string>(cols).fill(fill));
/** Whatever sticks out is cut off. */
function put(g: Grid, x: number, y: number, text: string) {
  const row = g[y];
  if (!row) return;
  [...text].forEach((c, i) => {
    if (x + i >= 0 && x + i < row.length) row[x + i] = c;
  });
}

/** What is in front of the picture, in characters. */
export type Clear = {
  left: number;
  right: number;
  bottom: number;
  /** Left of the words is the code to scan. Down to this row it hides everything. */
  code: number;
};
export type City = {
  cols: number;
  /** The first row of the water. */
  ground: number;
  rows: number;
  clear?: Clear;
  /** The walls. Empty where the sky is. */
  walls: Grid;
  /** Left end of every window, in the order in which they light up. */
  windows: [x: number, y: number][];
  /** Tops of the antennas. */
  lamps: [x: number, y: number][];
  stars: [x: number, y: number][];
  clock: [x: number, y: number];
  moon: { x: number; y: number; cols: number } | null;
  /** Where shooting stars leave a name. */
  sky: { left: number; top: number; height: number };
};

const TOWER = ['    ^    ', '   / \\   ', '  /   \\  ', ' |=====| ', ' |     | ', ' |=====| '];
const WATER = 4;

export function buildCity(cols: number, rows: number, clear?: Clear): City {
  const ground = rows - WATER;
  const left = clear?.left ?? 0;
  /* the houses stay under the words, with some sky for the names */
  const roof = Math.min(
    ground - 7,
    Math.max(clear ? clear.bottom + 5 : 0, Math.round(ground * (clear ? 0.56 : 0.45))),
  );
  const most = Math.max(1, Math.floor((ground - roof - 3) / 2));
  const walls = grid(cols, rows, '');
  const windows: City['windows'] = [];
  const lamps: City['lamps'] = [];
  const towerAt = Math.min(cols - 10, Math.round(left + (cols - left) * (cols > 90 ? 0.55 : 0.1)));
  const wide = cols > 90 ? 4 : 2;

  for (let x = -2, n = 0; x < cols; n++) {
    /* the tower stands in a gap between the houses */
    if (x >= towerAt && x < towerAt + 9) {
      x = towerAt + 9;
      continue;
    }
    const inside = 1 + Math.floor(chance(n * 3) * wide) + (cols > 90 ? 1 : 0);
    const width = Math.min(inside * 4 + 2, x < towerAt ? towerAt - x : Infinity);
    const floors = Math.max(1, Math.ceil(chance(n * 3 + 1) ** 0.7 * most));
    const top = ground - floors * 2 - 1;
    if (width >= 6) {
      put(walls, x + 1, top - 1, '_'.repeat(width - 2));
      for (let y = top; y < ground; y++) put(walls, x, y, `|${' '.repeat(width - 2)}|`);
      for (let f = 0; f < floors; f++)
        for (let w = 0; w * 4 + 6 <= width; w++) {
          const at = x + 2 + w * 4;
          const y = top + 1 + f * 2;
          if ((at >= left || y > clear!.code) && at >= 0 && at + 2 <= cols) windows.push([at, y]);
        }
      if (chance(n * 3 + 2) > 0.62 && top > roof) {
        const mast = x + Math.floor(width / 2);
        put(walls, mast, top - 2, '|');
        lamps.push([mast, top - 3]);
      }
    }
    x += width + (chance(n * 7) > 0.6 ? 1 : 0);
  }
  const towerTop = Math.max(clear ? clear.bottom + 1 : 1, roof - 3);
  for (let y = towerTop; y < ground; y++)
    put(walls, towerAt, y, TOWER[y - towerTop] ?? ' |     | ');
  /* around the roof of the tower there's sky */
  for (let y = 0; y < 3; y++)
    for (const [i, c] of [...TOWER[y]].entries())
      if (c === ' ' && Math.abs(i - 4) > y && walls[towerTop + y]) {
        if (walls[towerTop + y][towerAt + i] === ' ') walls[towerTop + y][towerAt + i] = '';
      }

  windows.sort((a, b) => chance(a[0] * 131 + a[1]) - chance(b[0] * 131 + b[1]));

  const size = cols > 90 ? Math.round(cols * 0.17) : Math.min(16, Math.round(cols * 0.34));
  const moonX = cols - size - (cols > 90 ? 4 : 1);
  const showMoon = !clear || moonX > clear.right + 1;
  const covered = (x: number, y: number) => !!walls[y][x] || behind(clear, x, y);
  const stars: City['stars'] = [];
  for (let i = 0; i < (cols * ground) / 42; i++) {
    const x = Math.floor(chance(i * 2 + 9000) * cols);
    const y = Math.floor(chance(i * 2 + 9001) * ground);
    if (!covered(x, y)) stars.push([x, y]);
  }
  const top = clear ? clear.bottom + 1 : 1;
  return {
    cols,
    rows,
    clear,
    ground,
    walls,
    windows,
    lamps,
    stars,
    clock: [towerAt + 2, towerTop + 4],
    moon: showMoon ? { x: moonX, y: clear ? 3 : 1, cols: size } : null,
    sky: { left, top, height: Math.max(1, roof - top) },
  };
}

/** A shooting star. It leaves a name in the sky for a moment. */
export type Streak = {
  text: string;
  /** Counts up, so names don't land on each other. */ n: number;
  age: number;
};
export const STREAK_S = 6;
export type Scene = {
  t: number;
  /** Person's number, and for how many seconds they've been here. */
  lit: Iterable<readonly [number: number, age: number]>;
  mine?: number;
  /** How full the moon is, 0 to 1. */
  share: number;
  streaks: Streak[];
  /** Runs along the bottom. */
  names?: string;
};

const FLIGHT_S = 0.8;
const windowOf = (city: City, number: number) => city.windows[number % city.windows.length];

/** Where a name ends up. */
function place(city: City, { text, n }: Streak): [x: number, y: number] {
  const { left, top, height } = city.sky;
  const lanes = Math.max(1, Math.floor((city.cols - left) / 26));
  const width = (city.cols - left) / lanes;
  const x = left + (n % lanes) * width + chance(n + 50) * Math.max(0, width - 24);
  return [
    Math.max(0, Math.min(city.cols - text.length - 3, Math.floor(x))),
    top + ((n * 3) % height),
  ];
}
function drawFlight(city: City, bright: Grid, streak: Streak) {
  const [x, y] = place(city, streak);
  const away = Math.round((1 - streak.age / FLIGHT_S) * 34);
  for (let i = 0; i < 24; i++) {
    const px = x - away - i;
    const py = y - Math.round((away + i) / 5);
    const c = i === 0 ? '*' : i < 8 ? '=-'[i % 2] : i % 2 ? ' ' : i < 16 ? '-' : '.';
    if (c !== ' ' && !behind(city.clear, px, py)) put(bright, px, py, c);
  }
}
function drawName(city: City, bright: Grid, dim: Grid, streak: Streak) {
  const { text, n, age } = streak;
  const [x, y] = place(city, streak);
  /* at the end it falls apart */
  const rest = (STREAK_S - age) / 0.8;
  const shown = [...text].map((c, i) => (rest < 1 && chance(i + n * 31) > rest ? '.' : c)).join('');
  const line = `${Math.floor(age * 3) % 2 ? '*' : '+'} ${shown} `;
  put(dim, x, y, ' '.repeat(line.length));
  put(bright, x, y, line);
}

/** Two layers of the same size: what glows, and what is only there. */
export function drawCity(city: City, { t, lit, mine, share, streaks, names }: Scene) {
  const { cols, rows, ground, walls } = city;
  const bright = grid(cols, rows, ' ');
  const dim = grid(cols, rows, ' ');

  city.stars.forEach(([x, y], i) => {
    const glow = Math.sin(t * (0.6 + chance(i) * 1.6) + i * 2.4);
    if (i % 9 === 0 && glow > 0.2) bright[y][x] = glow > 0.85 ? '+' : '.';
    else dim[y][x] = glow > 0.9 ? '*' : glow > 0.3 ? '+' : '.';
  });
  if (city.moon) {
    const { x, y, cols: size } = city.moon;
    const both = moon(size, share, 1);
    for (const [layer, other, text] of [
      [bright, dim, both.lit],
      [dim, bright, both.dark],
    ] as const)
      text.split('\n').forEach((line, r) =>
        [...line].forEach((c, i) => {
          if (c === ' ' || y + r >= ground) return;
          layer[y + r][x + i] = c;
          other[y + r][x + i] = ' ';
        }),
      );
  }
  for (const s of streaks) if (s.age >= 0 && s.age < FLIGHT_S) drawFlight(city, bright, s);

  for (let y = 0; y < ground; y++)
    for (let x = 0; x < cols; x++)
      if (walls[y][x]) {
        dim[y][x] = walls[y][x];
        bright[y][x] = ' ';
      }
  city.lamps.forEach(([x, y], i) => {
    if (y >= 0 && Math.sin(t * 2.2 + i * 1.9) > 0) put(bright, x, y, '*');
  });
  put(bright, ...city.clock, Math.floor(t) % 2 ? '23:59' : '23 59');

  for (const [x, y] of city.windows) put(dim, x, y, '..');
  const glowing: number[] = [];
  if (city.windows.length)
    for (const [number, age] of lit) {
      const [x, y] = windowOf(city, number);
      glowing.push(x);
      put(dim, x, y, '  ');
      /* a lamp flickers before it stays on */
      put(bright, x, y, age < 1.6 && Math.floor(age * 8) % 2 ? '::' : '##');
    }
  if (mine !== undefined && city.windows.length) {
    const [x, y] = windowOf(city, mine);
    const up = Math.floor(t * 2) % 2;
    put(dim, x, y - 1, '  ');
    put(bright, x, y - 1 - up, '\\/');
  }

  for (let y = ground; y < rows; y++)
    for (let x = 0; x < cols; x++) {
      const wave = Math.sin(x * 0.45 + y * 2.1 + t * 1.1) + Math.sin(x * 0.13 - y - t * 0.6);
      dim[y][x] = wave > 1.1 ? '~' : wave > 0.3 ? '-' : ' ';
    }
  /* the windows, in the water */
  for (const x of glowing)
    for (let y = ground; y < rows - 1; y++) {
      if (Math.sin(t * 1.7 + x + y * 2) < -0.2 * (y - ground)) continue;
      const at = x + Math.round(Math.sin(t * 1.2 + y * 1.4 + x));
      put(dim, at, y, '  ');
      put(bright, at, y, y === ground ? '==' : '--');
    }
  const boat = Math.floor((t * 2.2) % (cols + 60)) - 12;
  for (const [i, part] of ['   |)   ', '\\_____/'].entries()) {
    put(dim, boat, ground + i, ' '.repeat(part.length));
    put(bright, boat, ground + i, part);
  }
  if (names) {
    const loop = `${names}     `.padEnd(cols + 1);
    const from = Math.floor(t * 5) % loop.length;
    dim[rows - 1].fill(' ');
    put(bright, 0, rows - 1, (loop + loop + loop).slice(from, from + cols).padEnd(cols));
  }
  for (const s of streaks)
    if (s.age >= FLIGHT_S && s.age < STREAK_S) drawName(city, bright, dim, s);
  const text = (g: Grid) => g.map((row) => row.join('')).join('\n');
  return { bright: text(bright), dim: text(dim) };
}
