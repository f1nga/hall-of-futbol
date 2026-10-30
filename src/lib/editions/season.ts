import type { DocumentedHall } from '@/types/hall';

/**
 * Display season of the edition decided in a given year, in the hall's own
 * form: "1991–92" when its seasons span two years, "2020" when they don't.
 */
export function seasonOf(
  hall: Pick<DocumentedHall, 'since' | 'firstAwardedYear'>,
  year: number,
): string {
  return hall.firstAwardedYear > hall.since
    ? `${year - 1}–${String(year).slice(-2)}`
    : String(year);
}
