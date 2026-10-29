import type { TierGroup } from '@/types/category';
import { HALL_TIERS, type Hall } from '@/types/hall';

const byOrder = (a: Hall, b: Hall) => a.order - b.order || a.name.localeCompare(b.name, 'en');

/**
 * A category's halls in one section per tier, major first; empty tiers are
 * left out. Fails when a hall has no tier, so none can silently go missing.
 */
export function groupByTier(halls: readonly Hall[]): TierGroup[] {
  for (const hall of halls)
    if (!hall.tier) throw new Error(`Hall "${hall.id}" needs a tier to be listed by tier`);
  return HALL_TIERS.map((tier) => {
    const own = halls.filter((hall) => hall.tier === tier).sort(byOrder);
    return { tier, count: own.length, halls: own };
  }).filter((group) => group.count > 0);
}
