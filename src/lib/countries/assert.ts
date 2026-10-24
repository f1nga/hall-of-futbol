import type { Country } from '@/types/country';
import type { Hall } from '@/types/hall';

/** Fails the build when a domestic hall names a country without a country file. */
export function assertKnownCountries(
  halls: readonly Pick<Hall, 'id' | 'country'>[],
  countries: readonly Pick<Country, 'slug'>[],
): void {
  const known = new Set(countries.map((country) => country.slug));
  for (const hall of halls)
    if (hall.country && !known.has(hall.country))
      throw new Error(`Hall "${hall.id}" names an unknown country "${hall.country}"`);
}
