import { existsSync } from 'node:fs';
import { join } from 'node:path';

import type { Club } from '@/types/club';

/** Public URL of a club's crest file. */
export function crestSrc(club: Pick<Club, 'id'>): `/crests/${string}.svg` {
  return `/crests/${club.id}.svg`;
}

/** Whether the crest file exists in `public/`. Checked at build time. */
export function hasCrest(club: Pick<Club, 'id'>): boolean {
  return existsSync(join(process.cwd(), 'public', crestSrc(club)));
}

/**
 * Up to three letters for the crest fallback: acronyms are kept whole, other
 * words give their first letter, e.g. "AC Milan" → "ACM", "Paris Saint-Germain" → "PSG".
 */
export function clubInitials(club: Pick<Club, 'name'>): string {
  return club.name
    .split(/[\s-]+/)
    .filter(Boolean)
    .map((word) => (word === word.toUpperCase() ? word : word.charAt(0)))
    .join('')
    .toUpperCase()
    .slice(0, 3);
}
