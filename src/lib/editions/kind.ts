import type { Edition, EditionKind } from '@/types/edition';
import type { HallCategory } from '@/types/hall';
import type { Participant } from '@/types/participant';

/** Award halls list winners; club and national-team halls, finals. */
export function editionKind(category: HallCategory): EditionKind {
  return category === 'individual-award' ? 'award' : 'match';
}

/** Whoever won the edition: its final's winner, or every winner of a shared award. */
export function editionWinners(edition: Edition): readonly Participant[] {
  return edition.kind === 'match' ? [edition.winner] : edition.winners.map(({ player }) => player);
}
