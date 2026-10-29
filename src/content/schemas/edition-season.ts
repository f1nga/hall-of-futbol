import { reference } from 'astro:content';
import { z } from 'astro/zod';

/** Fields every edition has, whether decided by a final or awarded. */
export const editionBase = {
  hall: reference('halls'),
  /** Display form of the season: "1955–56" across two years, "1960" within one. */
  season: z.string().regex(/^\d{4}(?:–\d{2})?$/, 'Use the form "1955–56" or "1960"'),
  /** Year of the final or of the award; a season's second year when it spans two. */
  year: z.number().int().min(1850).max(2100),
};

type Fail = (path: string, message: string) => void;

/** The year must be the season's own, or its second when it spans two. */
export function checkSeason(edition: { season: string; year: number }, fail: Fail): void {
  const [start, end] = edition.season.split('–');
  const startYear = Number(start);
  if (end === undefined) {
    if (edition.year !== startYear) fail('year', 'Year is not the season’s year');
  } else {
    if (end !== String(startYear + 1).slice(-2)) fail('season', 'Season spans more than a year');
    if (edition.year !== startYear + 1) fail('year', 'Year is not the season’s end');
  }
}
