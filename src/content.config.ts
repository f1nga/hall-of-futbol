import { glob } from 'astro/loaders';
import { defineCollection } from 'astro:content';

import { hallSchema } from '@/content/schemas/hall';

const halls = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/halls' }),
  schema: hallSchema,
});

export const collections = { halls };
