import { z } from 'astro/zod';

import { awardEditionSchema } from '@/content/schemas/award-edition';
import { matchEditionSchema } from '@/content/schemas/match-edition';

/**
 * One edition of a hall: a final between two finalists in club and
 * national-team halls, a list of winners in award halls. `getEditions`
 * checks that each hall's editions have the shape of its category.
 */
export const editionSchema = z.union([matchEditionSchema, awardEditionSchema]);
