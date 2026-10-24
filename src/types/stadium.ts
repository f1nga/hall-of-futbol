/**
 * Geometry of the hero's stadium scene. Pitch points are in metres, screen
 * points in SVG user units.
 */

/** A point on the ground: `x` across the pitch, `z` along it (away from the camera), origin at the centre spot. */
export interface PitchPoint {
  x: number;
  z: number;
}

export interface ScreenPoint {
  x: number;
  y: number;
}

/** A camera behind one goal, tilted down so the centre spot lands on `centre`. */
export interface Camera {
  /** Height above the ground. */
  height: number;
  /** Ground distance from the camera to the centre spot. */
  distance: number;
  /** Focal length in user units. */
  focal: number;
  /** Where the centre spot is drawn. */
  centre: ScreenPoint;
}

/** Standard pitch measurements, in metres. */
export interface PitchDimensions {
  length: number;
  width: number;
  centreCircleRadius: number;
  penaltyAreaDepth: number;
  penaltyAreaWidth: number;
  goalAreaDepth: number;
  goalAreaWidth: number;
  penaltySpotDistance: number;
}

/** Chalk lines as SVG path data. */
export interface PitchMarkings {
  lines: string[];
  spots: string[];
}

/** One mowed stripe as SVG path data; `shade` alternates 0 / 1. */
export interface MowedBand {
  d: string;
  shade: 0 | 1;
}

export interface StadiumScene {
  viewBox: { width: number; height: number };
  camera: Camera;
  /** Lamp banks of the left tower; the right tower mirrors them. */
  lamp: ScreenPoint;
  /** Where each beam of the left tower lands on the pitch. */
  beamTargets: readonly PitchPoint[];
}
