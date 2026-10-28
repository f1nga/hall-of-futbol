import { reference } from 'astro:content';
import { z } from 'astro/zod';

/**
 * One edition of a hall, decided by a final. Files live in
 * `src/content/editions/{hall}/{season}.yaml`, e.g. `champions-league/1955-56.yaml`.
 */
export const editionSchema = z
  .object({
    hall: reference('halls'),
    /** Display form of the season, e.g. "1955–56". */
    season: z.string().regex(/^\d{4}–\d{2}$/, 'Use the form "1955–56"'),
    /** Year of the final. */
    year: z.number().int().min(1850).max(2100),
    winner: reference('clubs'),
    runnerUp: reference('clubs'),
    /** Final score from the winner's side, e.g. "2–1 a.e.t." or "1–1 a.e.t. (4–3 pen.)". */
    score: z.string().min(1),
    /** City that hosted the final. */
    venue: z.string().min(1),
  })
  .superRefine((edition, ctx) => {
    const start = Number(edition.season.slice(0, 4));
    if (edition.year !== start + 1)
      ctx.addIssue({ code: 'custom', path: ['year'], message: 'Year is not the season’s end' });
    if (edition.winner.id === edition.runnerUp.id)
      ctx.addIssue({ code: 'custom', path: ['runnerUp'], message: 'Runner-up is the winner' });
  });
