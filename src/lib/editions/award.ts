import type { ParticipantResolvers } from '@/lib/editions/participants';
import type { AwardEdition, AwardEditionData, EditionEntry } from '@/types/edition';
import type { Hall } from '@/types/hall';

/** An award edition, each winner's player, club and nation (as named that year) resolved. */
export function toAwardEdition(
  id: EditionEntry['id'],
  data: AwardEditionData,
  resolvers: ParticipantResolvers,
): AwardEdition {
  return {
    kind: 'award',
    id,
    season: data.season,
    year: data.year,
    winners: data.winners.map((winner) => {
      const nation = resolvers.nationalTeam(winner.nation.id, data.year);
      return {
        player: resolvers.player(winner.player.id, nation),
        club: resolvers.club(winner.club.id, data.year),
        nation,
        goals: winner.goals,
        points: winner.points,
      };
    }),
  };
}

/**
 * Fails the build when an award's figures don't fit it: goalscoring awards
 * give every winner's goals and, from the season points were introduced,
 * their points in every later edition too; other awards give neither. A
 * shared award is a tie, so its winners have the same figures.
 */
export function assertAwardFigures(
  hall: Pick<Hall, 'id' | 'focus'>,
  editions: readonly AwardEdition[],
): void {
  const goalscoring = hall.focus === 'goalscoring';
  let pointsSince: string | undefined;
  for (const { id, winners } of editions) {
    const fail = (message: string) => {
      throw new Error(`Edition "${id}" of "${hall.id}": ${message}`);
    };
    for (const { goals, points } of winners) {
      if (goalscoring && goals === undefined)
        fail('every winner of a goalscoring award needs goals');
      if (!goalscoring && (goals !== undefined || points !== undefined))
        fail('only goalscoring awards have goals and points');
      if (points !== undefined) pointsSince ??= id;
      else if (pointsSince) fail(`points are given from "${pointsSince}" on`);
    }
    const [first, ...others] = winners;
    if (others.some(({ goals, points }) => goals !== first?.goals || points !== first?.points))
      fail('the winners of a shared award have the same figures');
  }
}
