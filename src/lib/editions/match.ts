import type { ParticipantResolver } from '@/lib/editions/participants';
import type { EditionEntry, MatchEdition, MatchEditionData } from '@/types/edition';

/** An edition decided by a final, its finalists and hosts resolved. */
export function toMatchEdition(
  id: EditionEntry['id'],
  data: MatchEditionData,
  finalist: ParticipantResolver,
  host: (id: string) => string,
): MatchEdition {
  return {
    kind: 'match',
    id,
    season: data.season,
    year: data.year,
    score: data.score,
    venue: data.venue,
    neutralVenue: data.neutralVenue,
    decidedBy: data.decidedBy,
    hosts: data.hosts.map((country) => host(country.id)),
    winner: finalist(data.winner, data.year),
    runnerUp: finalist(data.runnerUp, data.year),
  };
}
