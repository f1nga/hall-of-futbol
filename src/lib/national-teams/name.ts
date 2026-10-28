import type { NationalTeam } from '@/types/national-team';

/** The name a team played under in a given year, e.g. "West Germany" in 1954. */
export function teamNameAt(team: Pick<NationalTeam, 'name' | 'historicalNames'>, year: number) {
  const former = team.historicalNames.find(({ from, to }) => from <= year && year <= to);
  return former?.name ?? team.name;
}
