import type { ScreenPoint } from '@/types/stadium';

/**
 * A light cone from `from` to `to` as a closed SVG path: `startWidth` wide at
 * the lamp, `endWidth` wide where it lands.
 */
export function beamPath(
  from: ScreenPoint,
  to: ScreenPoint,
  startWidth: number,
  endWidth: number,
): string {
  const length = Math.hypot(to.x - from.x, to.y - from.y);
  // Unit normal to the beam's axis
  const nx = -(to.y - from.y) / length;
  const ny = (to.x - from.x) / length;
  const edge = (p: ScreenPoint, width: number, sign: 1 | -1) =>
    `${(p.x + (sign * nx * width) / 2).toFixed(1)} ${(p.y + (sign * ny * width) / 2).toFixed(1)}`;
  return `M${edge(from, startWidth, 1)}L${edge(to, endWidth, 1)}L${edge(to, endWidth, -1)}L${edge(from, startWidth, -1)}Z`;
}

/** Mirrors a screen point across the vertical centre line of a scene `width` wide. */
export function mirror(point: ScreenPoint, width: number): ScreenPoint {
  return { x: width - point.x, y: point.y };
}
