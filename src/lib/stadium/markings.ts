import { groundArc, projectPath } from '@/lib/stadium/perspective';
import type {
  Camera,
  MowedBand,
  PitchDimensions,
  PitchMarkings,
  PitchPoint,
} from '@/types/stadium';

const rect = (x: number, z1: number, z2: number): PitchPoint[] => [
  { x: -x, z: z1 },
  { x: -x, z: z2 },
  { x: x, z: z2 },
  { x: x, z: z1 },
];

/** Every chalk line of a pitch, projected for the camera. */
export function pitchMarkings(pitch: PitchDimensions, camera: Camera): PitchMarkings {
  const halfLength = pitch.length / 2;
  const halfWidth = pitch.width / 2;
  // Penalty arc: the part of the circle round the spot outside the area
  const arcOutside =
    (Math.acos((pitch.penaltyAreaDepth - pitch.penaltySpotDistance) / pitch.centreCircleRadius) *
      180) /
    Math.PI;

  const lines = [
    projectPath(rect(halfWidth, -halfLength, halfLength), camera, true),
    projectPath(
      [
        { x: -halfWidth, z: 0 },
        { x: halfWidth, z: 0 },
      ],
      camera,
    ),
    projectPath(groundArc({ x: 0, z: 0 }, pitch.centreCircleRadius), camera, true),
  ];
  const spots = [projectPath(groundArc({ x: 0, z: 0 }, 0.4, 0, 360, 16), camera, true)];

  for (const end of [-1, 1] as const) {
    const goalLine = end * halfLength;
    const inwards = -end;
    const spot = { x: 0, z: goalLine + inwards * pitch.penaltySpotDistance };
    // The arc faces the centre spot, i.e. 0° at the near end, 180° at the far one
    const facing = end === -1 ? 0 : 180;
    lines.push(
      projectPath(
        rect(pitch.penaltyAreaWidth / 2, goalLine, goalLine + inwards * pitch.penaltyAreaDepth),
        camera,
      ),
      projectPath(
        rect(pitch.goalAreaWidth / 2, goalLine, goalLine + inwards * pitch.goalAreaDepth),
        camera,
      ),
      projectPath(
        groundArc(spot, pitch.centreCircleRadius, facing - arcOutside, facing + arcOutside, 16),
        camera,
      ),
    );
    spots.push(projectPath(groundArc(spot, 0.3, 0, 360, 12), camera, true));
  }

  return { lines, spots };
}

/**
 * Mowed stripes across the pitch, `count` bands from goal line to goal line,
 * running `overhang` metres past the touchlines so they fill the frame.
 */
export function mowedBands(
  pitch: PitchDimensions,
  camera: Camera,
  count: number,
  overhang: number,
): MowedBand[] {
  const halfLength = pitch.length / 2;
  const depth = pitch.length / count;
  const x = pitch.width / 2 + overhang;
  return Array.from({ length: count }, (_, i) => {
    const z1 = -halfLength + i * depth;
    return { d: projectPath(rect(x, z1, z1 + depth), camera, true), shade: i % 2 === 0 ? 0 : 1 };
  });
}
