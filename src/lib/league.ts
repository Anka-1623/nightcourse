/** Leagues follow the moon. They depend on total XP, so nobody is ever moved down. */
export const LEAGUES = [
  { name: 'New Moon', from: 0, share: 0.04 },
  { name: 'Crescent', from: 200, share: 0.28 },
  { name: 'Half Moon', from: 500, share: 0.5 },
  { name: 'Gibbous', from: 900, share: 0.75 },
  { name: 'Full Moon', from: 1400, share: 1 },
] as const;

export const leagueOf = (xp: number) => LEAGUES.findLast((l) => xp >= l.from)!;
export const nextLeague = (xp: number) => LEAGUES.find((l) => xp < l.from) ?? null;

/** Weeks start on Monday, 00:00 UTC. */
export function weekEnds(now: Date): Date {
  const day = (now.getUTCDay() + 6) % 7;
  return new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() - day + 7));
}
