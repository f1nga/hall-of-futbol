import { clubParticipant, getClubs } from '@/lib/clubs';
import { getNationalTeams, teamParticipant } from '@/lib/national-teams';
import { getPlayers, playerParticipant } from '@/lib/players';
import type { HallCategory } from '@/types/hall';
import type { Participant } from '@/types/participant';

/** Turns an id into a participant as it was in a given year; throws on unknown ids. */
export type ParticipantResolver = (id: string, year: number) => Participant;

/** Turns a player id into a participant under a nation's flag; throws on unknown ids. */
export type PlayerResolver = (id: string, nation: Participant) => Participant;

export interface ParticipantResolvers {
  club: ParticipantResolver;
  nationalTeam: ParticipantResolver;
  player: PlayerResolver;
}

const unknown = (kind: string, id: string): never => {
  throw new Error(`"${id}" is not a known ${kind}`);
};

/** One resolver per collection a participant can come from. */
export async function participantResolvers(): Promise<ParticipantResolvers> {
  const [clubs, teams, players] = await Promise.all([getClubs(), getNationalTeams(), getPlayers()]);
  return {
    club: (id) => {
      const club = clubs.get(id);
      return club ? clubParticipant(club) : unknown('club', id);
    },
    nationalTeam: (id, year) => {
      const team = teams.get(id);
      return team ? teamParticipant(team, year) : unknown('national team', id);
    },
    player: (id, nation) => {
      const player = players.get(id);
      return player ? playerParticipant(player, nation) : unknown('player', id);
    },
  };
}

/**
 * Finalists come from the collection that matches the hall's category: club
 * halls name clubs, national-team halls name national teams, never the
 * other way. Award halls have winners, not finalists.
 */
export function finalistResolver(
  category: HallCategory,
  resolvers: ParticipantResolvers,
): ParticipantResolver {
  switch (category) {
    case 'club':
      return resolvers.club;
    case 'national-team':
      return resolvers.nationalTeam;
    case 'individual-award':
      return (id) => {
        throw new Error(`Individual awards have winners, not finalists, found "${id}"`);
      };
  }
}
