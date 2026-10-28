import { clubParticipant, getClubs } from '@/lib/clubs';
import { getNationalTeams, teamParticipant } from '@/lib/national-teams';
import type { HallCategory } from '@/types/hall';
import type { Participant } from '@/types/participant';

/** Turns a finalist id into a participant as it was in a given year; throws on unknown ids. */
export type ParticipantResolver = (id: string, year: number) => Participant;

const unknown = (kind: string, id: string): never => {
  throw new Error(`"${id}" is not a known ${kind}`);
};

/**
 * Finalists come from the collection that matches the hall's category: club
 * halls name clubs, national-team halls name national teams, never the other way.
 */
export async function participantResolver(category: HallCategory): Promise<ParticipantResolver> {
  switch (category) {
    case 'club': {
      const clubs = await getClubs();
      return (id) => {
        const club = clubs.get(id);
        return club ? clubParticipant(club) : unknown('club', id);
      };
    }
    case 'national-team': {
      const teams = await getNationalTeams();
      return (id, year) => {
        const team = teams.get(id);
        return team ? teamParticipant(team, year) : unknown('national team', id);
      };
    }
    case 'individual-award':
      return (id) => {
        throw new Error(`Individual awards have no finalists, found "${id}"`);
      };
  }
}
