import type { Country } from '@/types/country';

/** Whose badge it is, when not the participant's own, e.g. a player's nation. */
interface BadgeOwner {
  owner?: string;
}

/** The image beside a participant's name: a club's crest or a team's flag. */
export type ParticipantBadge = BadgeOwner &
  (
    | {
        kind: 'crest';
        /** Public URL of the crest file, when it exists. */
        src?: `/${string}`;
        /** Primary and secondary colours of the fallback shield. */
        colors: readonly [string, string];
      }
    | {
        kind: 'flag';
        /** Public URL of the flag file, when it exists. */
        src?: `/${string}`;
      }
  );

/**
 * Whoever contests a final or wins an award, club, national team or player,
 * ready to render. Components only see this shape, never the collection it
 * came from.
 */
export interface Participant {
  /** Entry id in its collection; unique within one hall. */
  id: string;
  /** The name it competed under in the edition at hand. */
  name: string;
  /** Country slug of a national team, or of a player's nation; clubs leave it out. */
  country?: Country['slug'];
  badge: ParticipantBadge;
}
