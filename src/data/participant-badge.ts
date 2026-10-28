import type { ParticipantBadgeCopy } from '@/types/content';

export const participantBadgeCopy = {
  crestAlt: '{name} crest',
  flagAlt: '{name} flag',
} as const satisfies ParticipantBadgeCopy;
