import { existsSync } from 'node:fs';
import { join } from 'node:path';

/** The public URL when that file exists in `public/`, else undefined. Checked at build time. */
export function publicSrc(src: `/${string}`): `/${string}` | undefined {
  return existsSync(join(process.cwd(), 'public', src)) ? src : undefined;
}

/**
 * Up to three letters for the badge fallback: acronyms are kept whole, other
 * words give their first letter, e.g. "AC Milan" → "ACM", "Paris Saint-Germain" → "PSG".
 */
export function participantInitials(name: string): string {
  return name
    .split(/[\s-]+/)
    .filter(Boolean)
    .map((word) => (word === word.toUpperCase() ? word : word.charAt(0)))
    .join('')
    .toUpperCase()
    .slice(0, 3);
}
