import { z } from 'astro/zod';

import { CONFEDERATIONS } from '@/types/hall';

/**
 * One country = one football association. The entry id (file name) is the
 * country's slug and the URL segment of its domestic halls, e.g. /club/spain.
 */
export const countrySchema = z.object({
  name: z.string().min(1),
  /** The continental confederation its association belongs to. */
  confederation: z.enum(CONFEDERATIONS).exclude(['FIFA']),
});
