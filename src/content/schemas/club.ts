import { z } from 'astro/zod';

const hexColor = z.string().regex(/^#[0-9a-f]{6}$/i, 'Use a six-digit hex colour');

/**
 * One club. The entry id (file name) is the club's slug and the name of its
 * crest file, `public/crests/{id}.svg`.
 */
export const clubSchema = z.object({
  name: z.string().min(1),
  /** The country the club plays in today. */
  country: z.string().min(1),
  /** Primary and secondary club colours, used by the crest fallback. */
  colors: z.tuple([hexColor, hexColor]),
});
