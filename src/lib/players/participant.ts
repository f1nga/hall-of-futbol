import type { Participant } from '@/types/participant';
import type { Player } from '@/types/player';

/**
 * A player as an award winner, under the flag of the nation the sources give
 * for that edition. The flag stays its nation's: alt text and fallback
 * initials name the nation, not the player.
 */
export function playerParticipant(player: Player, nation: Participant): Participant {
  return {
    id: player.id,
    name: player.name,
    country: nation.country,
    badge: { ...nation.badge, owner: nation.name },
  };
}
