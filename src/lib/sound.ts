/** Short sounds for the big screen, made on the spot. Browsers only allow them after a click. */
type Tone = [hz: number, at: number, length: number, loud?: number];
const SOUNDS = {
  tick: [[880, 0, 0.04, 0.25]],
  call: [
    [392, 0, 0.12],
    [587, 0.1, 0.35],
  ],
  reveal: [
    [330, 0, 0.12],
    [494, 0.12, 0.12],
    [659, 0.24, 0.5],
  ],
  break: [
    [196, 0, 0.18],
    [147, 0.14, 0.5],
  ],
  drum: [
    [110, 0, 0.12, 0.8],
    [110, 0.18, 0.12, 0.8],
    [110, 0.36, 0.3, 1],
  ],
  win: [
    [523, 0, 0.16],
    [659, 0.15, 0.16],
    [784, 0.3, 0.16],
    [1047, 0.45, 0.9],
  ],
} satisfies Record<string, Tone[]>;
export type Sound = keyof typeof SOUNDS;

let context: AudioContext | null = null;
/** Has to be called from a click. */
export function soundOn(on: boolean) {
  if (!on) void context?.suspend();
  else {
    context ??= new AudioContext();
    void context.resume();
  }
}
export function play(sound: Sound) {
  if (context?.state !== 'running') return;
  for (const [hz, at, length, loud = 0.6] of SOUNDS[sound] as Tone[]) {
    const from = context.currentTime + at;
    const tone = context.createOscillator();
    const gain = context.createGain();
    tone.type = 'triangle';
    tone.frequency.value = hz;
    gain.gain.setValueAtTime(0, from);
    gain.gain.linearRampToValueAtTime(loud * 0.4, from + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, from + length);
    tone.connect(gain).connect(context.destination);
    tone.start(from);
    tone.stop(from + length);
  }
}
