import type { BadgeId } from './badges';

/** A moon people draw for themselves. Saved as three digits: pattern, phase, colour. */
export type Look = { pattern: number; phase: number; tone: number };

/** Some patterns open with a badge. The order is what is saved, so only add to the end. */
export const PATTERNS: { id: string; badge?: BadgeId }[] = [
  { id: 'craters' },
  { id: 'bands' },
  { id: 'rings' },
  { id: 'checks', badge: 'noon' },
  { id: 'spiral', badge: 'week' },
  { id: 'bits', badge: 'compact' },
  { id: 'petals', badge: 'e3' },
  { id: 'hidden', badge: 'midnight' },
];
/** Where the light comes from, in degrees. 0 is a full moon. */
export const PHASES = [-125, -85, -45, 0, 45, 85, 125];
/** Background and ink. */
export const TONES = [
  { id: 'blue', back: '#0000fe', ink: '#ffffff' },
  { id: 'black', back: '#0a0a0a', ink: '#ffffff' },
  { id: 'white', back: '#ffffff', ink: '#0000fe' },
];

export const writeLook = (l: Look) => `${l.pattern}${l.phase}${l.tone}`;

/** Without a saved look, the name decides, so everyone starts with a different moon.
    The two darkest phases are left for people to choose. */
export function readLook(saved: string | null, name: string | null): Look {
  if (saved && /^[0-7][0-6][0-2]$/.test(saved)) {
    const [pattern, phase, tone] = [...saved].map(Number);
    return { pattern, phase, tone };
  }
  let h = 7;
  for (const c of (name ?? '').toLowerCase()) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const free = PATTERNS.filter((p) => !p.badge).length;
  return {
    pattern: h % free,
    phase: 1 + ((h >>> 3) % (PHASES.length - 2)),
    tone: (h >>> 7) % TONES.length,
  };
}

const RAMP = '.,:;-=+*oxO#%@';

/** How much darker a spot is, from -1 to 1. */
const TEXTURE: ((x: number, y: number, z: number) => number)[] = [
  (x, y, z) => {
    const lon = Math.atan2(x, z) + 1;
    return (
      Math.sin(lon * 3 + Math.sin(y * 5) * 1.6) * Math.cos(y * 4 + Math.sin(lon * 2) * 1.3) +
      0.5 * Math.sin(lon * 7 + y * 9)
    );
  },
  (x, y) => Math.sin(y * 9 + Math.sin(x * 3) * 0.9),
  (x, y) => Math.sin(Math.hypot(x + 0.2, y + 0.15) * 15),
  (x, y, z) => (Math.sin(Math.atan2(x, z) * 5) * Math.sin(Math.asin(y) * 5) > 0 ? 1 : -1),
  (x, y) => Math.sin(Math.atan2(y, x) * 2 + Math.hypot(x, y) * 9),
  () => 0,
  (x, y) => Math.cos(Math.atan2(y, x) * 6) * Math.min(1, Math.hypot(x, y) * 1.6),
  () => 0,
];

export function drawLook({ pattern, phase, tone }: Look, cols: number): string {
  const rows = Math.round((cols * 0.6) / 1.1);
  const angle = (PHASES[phase] * Math.PI) / 180;
  const flip = TONES[tone].id === 'white';
  let out = '';
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = ((c + 0.5) / cols) * 2 - 1;
      const y = ((r + 0.5) / rows) * 2 - 1;
      const d = x * x + y * y;
      if (d > 1) {
        out += ' ';
        continue;
      }
      const z = Math.sqrt(1 - d);
      const light = x * Math.sin(angle) + z * Math.cos(angle);
      if (light <= 0) {
        out += '.';
      } else if (PATTERNS[pattern].id === 'bits') {
        out += light > 0.25 ? ((c * 7 + r * 13 + ((c * r) % 5)) % 3 ? '1' : '0') : ':';
      } else if (PATTERNS[pattern].id === 'hidden') {
        out += light < 0.2 ? ':' : (c + r * 5) % 9 < 6 + (r % 3) ? '#' : '-';
      } else {
        const v = TEXTURE[pattern](x, y, z);
        const step = Math.floor(Math.pow(light, 0.55) * 12.5 - (v > 0.25 ? v * 6 : 0));
        out += RAMP[Math.max(0, Math.min(flip ? 12 : 13, step))];
      }
    }
    out += '\n';
  }
  return out;
}

/** A square picture, ready for Discord or X. */
export function paintLook(canvas: HTMLCanvasElement, look: Look, mono: string, size = 1024) {
  const { back, ink } = TONES[look.tone];
  canvas.width = canvas.height = size;
  const g = canvas.getContext('2d')!;
  g.fillStyle = back;
  g.fillRect(0, 0, size, size);
  g.fillStyle = ink;
  g.textBaseline = 'top';
  const cols = 44;
  const font = (size * 0.84) / (cols * 0.6);
  g.font = `600 ${font}px ${mono}`;
  const rows = drawLook(look, cols).trimEnd().split('\n');
  const width = g.measureText('#'.repeat(cols)).width;
  const top = (size - rows.length * font * 1.1) / 2;
  /* one character at a time, or the font joins some of them */
  rows.forEach((row, r) =>
    [...row].forEach((c, i) =>
      g.fillText(c, (size - width) / 2 + (i * width) / cols, top + r * font * 1.1),
    ),
  );
}
