import type { CategoryRegionInputs, RegionGroup, ScopeGroup } from '@/types/category';
import type { ConfederationMap } from '@/types/confederation';
import type { Country } from '@/types/country';
import {
  CONFEDERATIONS,
  type Confederation,
  HALL_TYPES,
  type Hall,
  type HallScope,
} from '@/types/hall';

/** Confederations in display order. */
export function orderedConfederations(confederations: ConfederationMap): Confederation[] {
  return [...CONFEDERATIONS].sort((a, b) => confederations[a].order - confederations[b].order);
}

const byOrder = (a: Hall, b: Hall) => a.order - b.order || a.name.localeCompare(b.name, 'en');

/** League, cup, super cup, league cup: the order of `HALL_TYPES`. */
const byType = (a: Hall, b: Hall) =>
  HALL_TYPES.indexOf(a.type) - HALL_TYPES.indexOf(b.type) || byOrder(a, b);

/**
 * A scope's halls by region, the same data that builds their URLs:
 * continental halls by confederation, domestic halls by country (by
 * confederation, then name), worldwide halls in one list. Fails the build
 * on a continental hall without a confederation, which would go unlisted.
 */
function regionsOf(
  scope: HallScope,
  halls: readonly Hall[],
  inputs: CategoryRegionInputs,
  flat: boolean,
) {
  const { countries, confederations } = inputs;
  const order = orderedConfederations(confederations);
  let regions: RegionGroup[];
  // A flat scope is one list in the halls' own order, whatever its regions
  switch (flat ? 'worldwide' : scope) {
    case 'worldwide':
      regions = [{ kind: 'none', halls: [...halls].sort(byOrder) }];
      break;
    case 'continental':
      for (const hall of halls)
        if (!hall.confederation)
          throw new Error(`Continental hall "${hall.id}" has no confederation to be listed under`);
      regions = order.map((confederation) => ({
        kind: 'confederation' as const,
        confederation,
        meta: confederations[confederation],
        halls: halls.filter((hall) => hall.confederation === confederation).sort(byOrder),
      }));
      break;
    case 'domestic': {
      const rank = (country: Country) => order.indexOf(country.confederation);
      regions = [...countries]
        .sort((a, b) => rank(a) - rank(b))
        .map((country) => ({
          kind: 'country' as const,
          country,
          halls: halls.filter((hall) => hall.country === country.slug).sort(byType),
        }));
      break;
    }
  }
  return regions.filter((region) => region.halls.length > 0);
}

/**
 * A category's halls in one section per scope, in the given order; empty
 * ones are left out. Scopes in `flatScopes` are one list, not split by region.
 */
export function groupByScope(
  halls: readonly Hall[],
  scopeOrder: readonly HallScope[],
  inputs: CategoryRegionInputs,
  flatScopes: readonly HallScope[] = [],
): ScopeGroup[] {
  return scopeOrder
    .map((scope) => {
      const own = halls.filter((hall) => hall.scope === scope);
      const regions = regionsOf(scope, own, inputs, flatScopes.includes(scope));
      return { scope, count: own.length, regions };
    })
    .filter((group) => group.regions.length > 0);
}
