import type { PitchDimensions } from '@/types/stadium';

/** A standard international pitch (Laws of the Game), in metres. */
export const pitch = {
  length: 105,
  width: 68,
  centreCircleRadius: 9.15,
  penaltyAreaDepth: 16.5,
  penaltyAreaWidth: 40.32,
  goalAreaDepth: 5.5,
  goalAreaWidth: 18.32,
  penaltySpotDistance: 11,
} as const satisfies PitchDimensions;
