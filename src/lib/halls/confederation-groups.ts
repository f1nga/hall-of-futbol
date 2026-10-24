import type { ConfederationGroup, ConfederationMap } from '@/types/confederation';
import type { Country } from '@/types/country';
import { CONFEDERATIONS, type Confederation, HALL_TYPES, type Hall } from '@/types/hall';

/** Confederations in display order. */
export function orderedConfederations(confederations: ConfederationMap): Confederation[] {
  return [...CONFEDERATIONS].sort((a, b) => confederations[a].order - confederations[b].order);
}

const byOrder = (a: Hall, b: Hall) => a.order - b.order || a.name.localeCompare(b.name, 'en');

/** League, cup, super cup, league cup: the order of `HALL_TYPES`. */
const byType = (a: Hall, b: Hall) =>
  HALL_TYPES.indexOf(a.type) - HALL_TYPES.indexOf(b.type) || byOrder(a, b);

/**
 * Halls by region: each non-empty confederation with its international
 * halls, then its countries (in the given order) with their domestic halls.
 * Domestic halls belong to their country's confederation, worldwide halls to FIFA.
 */
export function groupByConfederation(
  halls: readonly Hall[],
  countries: readonly Country[],
  confederations: ConfederationMap,
): ConfederationGroup[] {
  const countryBySlug = new Map(countries.map((country) => [country.slug, country]));
  const confederationOf = (hall: Hall): Confederation | undefined =>
    hall.country ? countryBySlug.get(hall.country)?.confederation : (hall.confederation ?? 'FIFA');

  return orderedConfederations(confederations)
    .map((confederation) => {
      const own = halls.filter((hall) => confederationOf(hall) === confederation);
      return {
        confederation,
        meta: confederations[confederation],
        international: own.filter((hall) => hall.scope !== 'domestic').sort(byOrder),
        domestic: countries
          .filter((country) => country.confederation === confederation)
          .map((country) => ({
            country,
            halls: own.filter((hall) => hall.country === country.slug).sort(byType),
          }))
          .filter((group) => group.halls.length > 0),
      };
    })
    .filter((group) => group.international.length > 0 || group.domestic.length > 0);
}
