import type { TierGroup } from '@/types/category';
import { HALL_TIERS, type Hall, type HallTier } from '@/types/hall';

const byOrder = (a: Hall, b: Hall) => a.order - b.order || a.name.localeCompare(b.name, 'en');

/**
 * A category's halls in one flat section per tier (the given ones, major
 * first by default); empty tiers are left out.
 */
export function groupByTier(
  halls: readonly Hall[],
  tiers: readonly HallTier[] = HALL_TIERS,
): TierGroup[] {
  return HALL_TIERS.filter((tier) => tiers.includes(tier))
    .map((tier) => {
      const own = halls.filter((hall) => hall.tier === tier).sort(byOrder);
      return { tier, count: own.length, halls: own };
    })
    .filter((group) => group.count > 0);
}
