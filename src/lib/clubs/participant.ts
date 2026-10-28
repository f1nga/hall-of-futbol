import { publicSrc } from '@/lib/participants';
import type { Club } from '@/types/club';
import type { Participant } from '@/types/participant';

/** A club as a finalist, with its crest from `public/crests/{id}.svg` when there is one. */
export function clubParticipant(club: Club): Participant {
  return {
    id: club.id,
    name: club.name,
    badge: { kind: 'crest', src: publicSrc(`/crests/${club.id}.svg`), colors: club.colors },
  };
}
