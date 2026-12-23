import { bigTime, flatMoon } from './ascii';
import { SITE_NAME } from './site';

export type CardData = { time: string; moonShare: number; title: string; line: string };

const W = 1200;
const H = 630;
const PAD = 72;

/** Draws the card people save or share. Fonts come from the page itself. */
export function drawCard(canvas: HTMLCanvasElement, card: CardData, sans: string, mono: string) {
  canvas.width = W;
  canvas.height = H;
  const g = canvas.getContext('2d')!;
  g.fillStyle = '#0000fe';
  g.fillRect(0, 0, W, H);
  g.fillStyle = '#fff';
  g.textBaseline = 'top';

  g.font = `13px ${mono}`;
  const rows = flatMoon(64, card.moonShare).split('\n');
  const moonWidth = g.measureText(rows[0]).width;
  rows.forEach((row, i) => g.fillText(row, W - PAD - moonWidth, PAD + i * 14.3));

  bigTime(card.time)
    .split('\n')
    .forEach((row, r) =>
      [...row].forEach((c, i) => c === '#' && g.fillRect(PAD + i * 12, PAD + r * 21, 12.5, 21.5)),
    );

  const fit = (text: string, size: number, weight: number, y: number, width: number) => {
    do g.font = `${weight} ${size}px ${sans}`;
    while (g.measureText(text).width > width && --size > 20);
    g.fillText(text, PAD, y);
  };
  fit(card.title, 64, 500, 408, W - 2 * PAD);
  fit(card.line, 32, 400, 488, W - 2 * PAD);
  fit(`${SITE_NAME}. Unofficial Nightforce community project.`, 24, 400, 540, W - 2 * PAD);
}
