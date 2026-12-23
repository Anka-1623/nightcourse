const FONT = [
  '111101101101111',
  '010110010010111',
  '111001111100111',
  '111001111001111',
  '101101111001001',
  '111100111001111',
  '111100111101111',
  '111001001001001',
  '111101111101111',
  '111101111001111',
];

/** Large digits, five rows tall. Accepts digits and colons. */
export function bigTime(text: string): string {
  const rows = ['', '', '', '', ''];
  for (const c of text) {
    for (let r = 0; r < 5; r++) {
      rows[r] +=
        c === ':'
          ? (r === 1 || r === 3 ? '##' : '  ') + '  '
          : [...FONT[Number(c)].slice(r * 3, r * 3 + 3)]
              .map((bit) => (bit === '1' ? '##' : '  '))
              .join('') + '  ';
    }
  }
  return rows.join('\n');
}

const RAMP = '.,:;-=+*oxO#%@';

/** `share` is the lit part, 0 to 1, waxing from the right. Lit and dark sides are separate layers. */
export function moon(cols: number, share: number, rotation: number) {
  const rows = Math.round((cols * 0.6) / 1.1);
  const angle = Math.PI * (1 - share);
  const sin = Math.sin(angle);
  const cos = Math.cos(angle);
  let lit = '';
  let dark = '';
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = ((c + 0.5) / cols) * 2 - 1;
      const y = ((r + 0.5) / rows) * 2 - 1;
      const d = x * x + y * y;
      if (d > 1) {
        lit += ' ';
        dark += ' ';
        continue;
      }
      const z = Math.sqrt(1 - d);
      const light = x * sin + z * cos;
      const lon = Math.atan2(x, z) + rotation;
      const noise =
        Math.sin(lon * 3 + Math.sin(y * 5) * 1.6) * Math.cos(y * 4 + Math.sin(lon * 2) * 1.3) +
        0.5 * Math.sin(lon * 7 + y * 9);
      if (light > 0) {
        const step = Math.floor(Math.pow(light, 0.55) * 12.5 - (noise > 0.35 ? noise * 4.5 : 0));
        lit += RAMP[Math.max(0, Math.min(13, step))];
        dark += ' ';
      } else {
        lit += ' ';
        dark += noise > 0.35 ? '#' : noise > -0.2 ? '+' : ':';
      }
    }
    lit += '\n';
    dark += '\n';
  }
  return { lit, dark };
}

/** Both sides in one layer, the dark side as dots. */
export function flatMoon(cols: number, share: number): string {
  const { lit, dark } = moon(cols, share, 1);
  return [...lit].map((c, i) => (c === ' ' && dark[i] !== ' ' ? '.' : c)).join('');
}

export type ArtPart = { text: string; mark: boolean };

/** Splits a diagram into plain and «highlighted» parts. */
export function artParts(art: string): ArtPart[] {
  return art
    .replace(/^\n/, '')
    .split(/«([^»]*)»/)
    .map((text, i) => ({ text, mark: i % 2 === 1 }))
    .filter((p) => p.text !== '');
}

export const plainArt = (art: string) => art.replace(/^\n/, '').replace(/[«»]/g, '');
