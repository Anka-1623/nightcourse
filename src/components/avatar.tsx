import { drawLook, TONES, type Look } from '@/lib/avatar';

/** Somebody's moon. Fills the width it is given. */
export function Avatar({ look, cols = 40 }: { look: Look; cols?: number }) {
  const { back, ink } = TONES[look.tone];
  return (
    <span className="avatar" style={{ background: back, color: ink }} aria-hidden="true">
      <pre style={{ fontSize: `calc(86cqi / ${cols * 0.6})` }}>{drawLook(look, cols)}</pre>
    </span>
  );
}
