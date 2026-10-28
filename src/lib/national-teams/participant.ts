import { teamNameAt } from '@/lib/national-teams/name';
import { publicSrc } from '@/lib/participants';
import type { NationalTeam } from '@/types/national-team';
import type { Participant } from '@/types/participant';

/**
 * A national team as a finalist in a given year, under the name it played
 * under then, with its flag from `public/flags/{id}.svg` when there is one.
 */
export function teamParticipant(team: NationalTeam, year: number): Participant {
  return {
    id: team.id,
    name: teamNameAt(team, year),
    country: team.country,
    badge: { kind: 'flag', src: publicSrc(`/flags/${team.id}.svg`) },
  };
}
