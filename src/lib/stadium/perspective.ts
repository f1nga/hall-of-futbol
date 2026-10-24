import type { Camera, PitchPoint, ScreenPoint } from '@/types/stadium';

/**
 * Pinhole projection of a ground point for a camera tilted down at the
 * centre spot, so lines converge towards the far goal like a broadcast shot
 * from behind the goal.
 */
export function project(point: PitchPoint, camera: Camera): ScreenPoint {
  const { height, distance, focal, centre } = camera;
  const tilt = Math.atan2(height, distance);
  const depth = point.z + distance;
  // Camera-space forward and up components of the ground point
  const forward = height * Math.sin(tilt) + depth * Math.cos(tilt);
  const up = -height * Math.cos(tilt) + depth * Math.sin(tilt);
  return {
    x: centre.x + (focal * point.x) / forward,
    y: centre.y - (focal * up) / forward,
  };
}

const fmt = (p: ScreenPoint) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`;

/** A polyline (or closed polygon) through projected ground points. */
export function projectPath(points: readonly PitchPoint[], camera: Camera, closed = false): string {
  const [first, ...rest] = points.map((p) => project(p, camera));
  if (!first) return '';
  return `M${fmt(first)}${rest.map((p) => `L${fmt(p)}`).join('')}${closed ? 'Z' : ''}`;
}

/** Points along a circular arc on the ground; angles in degrees, 0° pointing away from the camera. */
export function groundArc(
  centre: PitchPoint,
  radius: number,
  from = 0,
  to = 360,
  steps = 48,
): PitchPoint[] {
  return Array.from({ length: steps + 1 }, (_, i) => {
    const angle = ((from + ((to - from) * i) / steps) * Math.PI) / 180;
    return { x: centre.x + radius * Math.sin(angle), z: centre.z + radius * Math.cos(angle) };
  });
}
