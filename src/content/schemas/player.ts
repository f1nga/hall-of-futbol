import { z } from 'astro/zod';

/**
 * One player. The entry id (file name) is the ASCII slug of the name, with a
 * suffix when two players would clash, e.g. `ronaldo-nazario`. Nationality
 * and club change over a career, so they belong to each edition, not here.
 */
export const playerSchema = z.strictObject({
  /** Common name as titled on English Wikipedia, with diacritics, e.g. "Luka Modrić". */
  name: z.string().min(1),
});
