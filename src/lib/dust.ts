/* Generation parameters from docs.midnight.network/concepts/dust-architecture.
   1 NIGHT = 10^6 STAR, 1 DUST = 10^15 SPECK. */
const SPECK_PER_STAR_SECOND = 8267;
const STAR_PER_NIGHT = 1e6;
const SPECK_PER_DUST = 1e15;
const DUST_CAP_PER_NIGHT = 5;
const DAY = 86_400;

export function dustFor(night: number) {
  const perDay = (night * STAR_PER_NIGHT * SPECK_PER_STAR_SECOND * DAY) / SPECK_PER_DUST;
  const cap = night * DUST_CAP_PER_NIGHT;
  return { perDay, cap, daysToFull: cap / perDay };
}
