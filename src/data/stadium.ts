import type { StadiumScene } from '@/types/stadium';

/** Framing of the hero's night stadium: a raised camera behind one goal. */
export const stadium = {
  viewBox: { width: 480, height: 460 },
  camera: { height: 40, distance: 55, focal: 500, centre: { x: 240, y: 330 } },
  lamp: { x: 46, y: 50 },
  // Left-tower beams land right of the cup, so they cross the right tower's
  beamTargets: [
    { x: 16, z: -4 },
    { x: 26, z: 20 },
  ],
} as const satisfies StadiumScene;
