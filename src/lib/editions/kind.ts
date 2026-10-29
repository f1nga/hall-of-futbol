import type { EditionKind } from '@/types/edition';
import type { HallCategory } from '@/types/hall';

/** Award halls list winners; club and national-team halls, finals. */
export function editionKind(category: HallCategory): EditionKind {
  return category === 'individual-award' ? 'award' : 'match';
}
