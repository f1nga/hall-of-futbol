import { reference } from 'astro:content';
import { z } from 'astro/zod';

/**
 * One edition of a hall, decided by a final. Files live in
 * `src/content/editions/{hall}/{season}.yaml`, e.g. `champions-league/1955-56.yaml`
 * or `libertadores/1960.yaml`.
 */
export const editionSchema = z
  .object({
    hall: reference('halls'),
    /** Display form of the season: "1955–56" across two years, "1960" within one. */
    season: z.string().regex(/^\d{4}(?:–\d{2})?$/, 'Use the form "1955–56" or "1960"'),
    /** Year of the final. */
    year: z.number().int().min(1850).max(2100),
    winner: reference('clubs'),
    runnerUp: reference('clubs'),
    /**
     * Final score from the winner's side. One match: "2–1 a.e.t." or
     * "1–1 a.e.t. (4–3 pen.)". Two legs, in order: "1–0, 1–1". A deciding
     * match follows a semicolon: "1–1 a.e.t.; replay 4–0", "2–1, 2–3; playoff 3–0".
     */
    score: z.string().min(1),
    /** City that hosted the final; for two-legged finals, only that of a deciding match. */
    venue: z.string().min(1).optional(),
  })
  .superRefine((edition, ctx) => {
    const fail = (path: string, message: string) =>
      ctx.addIssue({ code: 'custom', path: [path], message });

    const [start, end] = edition.season.split('–');
    const startYear = Number(start);
    if (end === undefined) {
      if (edition.year !== startYear) fail('year', 'Year is not the season’s year');
    } else {
      if (end !== String(startYear + 1).slice(-2)) fail('season', 'Season spans more than a year');
      if (edition.year !== startYear + 1) fail('year', 'Year is not the season’s end');
    }

    if (edition.winner.id === edition.runnerUp.id) fail('runnerUp', 'Runner-up is the winner');

    const [legs = '', decider] = edition.score.split(';');
    const hostedFinal = !legs.includes(',') || decider !== undefined;
    if (hostedFinal && !edition.venue)
      fail('venue', 'Single-match finals and deciders need a venue');
    if (!hostedFinal && edition.venue) fail('venue', 'Two-legged finals have no single venue');
  });
