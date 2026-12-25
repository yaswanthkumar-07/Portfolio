/* ==========================================================================
   YK / ORBIT — Mathematical Decagonal Geometry Engine
   N = 10 destinations, STEP = 360 / 10 = 36 degrees.
   All node coordinates, hierarchies, and shortest-path rotations derive here.
   ========================================================================== */

export const ORBIT_COUNT = 10;
export const ORBIT_STEP_DEG = 360 / ORBIT_COUNT; // 36°
export const ORBIT_EASING = 'cubic-bezier(0.22, 0.8, 0.24, 1)';
export const ORBIT_DURATION_MS = 720;

export interface OrbitGeometryConfig {
  viewBoxWidth: number;
  viewBoxHeight: number;
  cx: number;
  cy: number;
  radius: number;
  ringStroke: number;
  activeAngleDeg: number;
  nodeRadii: {
    active: number;
    adjacent: number;
    rest: number;
  };
  nodeStrokes: {
    active: number;
    adjacent: number;
    rest: number;
  };
  labelOffset: number;
}

export const DESKTOP_ORBIT: OrbitGeometryConfig = {
  viewBoxWidth: 460,
  viewBoxHeight: 760,
  cx: 0,
  cy: 380,
  radius: 290,
  ringStroke: 10,
  activeAngleDeg: 0, // 3 o'clock
  nodeRadii: {
    active: 20,
    adjacent: 15,
    rest: 11.5,
  },
  nodeStrokes: {
    active: 6.5,
    adjacent: 5.75,
    rest: 5,
  },
  labelOffset: 34,
};

export const MOBILE_ORBIT: OrbitGeometryConfig = {
  viewBoxWidth: 480,
  viewBoxHeight: 156,
  cx: 240,
  cy: 234,
  radius: 200,
  ringStroke: 6,
  activeAngleDeg: -90, // 12 o'clock
  nodeRadii: {
    active: 14,
    adjacent: 10.5,
    rest: 8,
  },
  nodeStrokes: {
    active: 4.5,
    adjacent: 3.75,
    rest: 3,
  },
  labelOffset: 24,
};

export interface Point2D {
  x: number;
  y: number;
}

export function degToRad(deg: number): number {
  return (deg * Math.PI) / 180;
}

/**
 * Polar coordinate conversion:
 * x = cx + R * cos(theta)
 * y = cy + R * sin(theta)
 */
export function polarToCartesian(
  cx: number,
  cy: number,
  radius: number,
  angleDeg: number
): Point2D {
  const rad = degToRad(angleDeg);
  return {
    x: Number((cx + radius * Math.cos(rad)).toFixed(3)),
    y: Number((cy + radius * Math.sin(rad)).toFixed(3)),
  };
}

/**
 * Normalizes any angle into [0, 360).
 */
export function normalizeAngle(deg: number): number {
  return ((deg % 360) + 360) % 360;
}

/**
 * Computes the minimal signed step delta on the decagonal ring between two indices.
 * Guarantees shortest path across the PING (9) <-> INIT (0) wraparound boundary.
 * Range: (-N/2, +N/2] -> [-4, +5] for N=10.
 */
export function shortestIndexDelta(fromIndex: number, toIndex: number, count = ORBIT_COUNT): number {
  const from = ((fromIndex % count) + count) % count;
  const to = ((toIndex % count) + count) % count;
  let delta = to - from;
  if (delta > count / 2) delta -= count;
  if (delta <= -count / 2) delta += count;
  return delta;
}

/**
 * Computes the next unbounded signed rotation angle (in degrees)
 * so navigating forward/backward takes the shortest angular path without spinning 324°.
 * Positive rotor rotation moves lower indices downward (clockwise in SVG);
 * to bring targetIndex to activeAngleDeg, we rotate by `-delta * STEP`.
 */
export function computeUnboundedRotation(
  currentRotationDeg: number,
  currentIndex: number,
  targetIndex: number,
  count = ORBIT_COUNT
): number {
  const step = 360 / count;
  const idxDelta = shortestIndexDelta(currentIndex, targetIndex, count);
  return currentRotationDeg - idxDelta * step;
}

/**
 * Circular distance between two indices on the N-gon: 0, 1, 2, ..., floor(N/2).
 */
export function circularDistance(a: number, b: number, count = ORBIT_COUNT): number {
  return Math.abs(shortestIndexDelta(a, b, count));
}

export interface NodeVisuals {
  radius: number;
  strokeWidth: number;
  tier: 'active' | 'adjacent' | 'rest';
  opacity: number;
  labelOpacity: number;
  scale: number;
}

export function getNodeVisuals(
  nodeIndex: number,
  activeIndex: number,
  config: OrbitGeometryConfig
): NodeVisuals {
  const dist = circularDistance(nodeIndex, activeIndex);
  if (dist === 0) {
    return {
      radius: config.nodeRadii.active,
      strokeWidth: config.nodeStrokes.active,
      tier: 'active',
      opacity: 1,
      labelOpacity: 1,
      scale: 1,
    };
  }
  if (dist === 1) {
    return {
      radius: config.nodeRadii.adjacent,
      strokeWidth: config.nodeStrokes.adjacent,
      tier: 'adjacent',
      opacity: 0.9,
      labelOpacity: 0.82,
      scale: 0.95,
    };
  }
  return {
    radius: config.nodeRadii.rest,
    strokeWidth: config.nodeStrokes.rest,
    tier: 'rest',
    opacity: dist === 2 ? 0.65 : 0.42,
    labelOpacity: dist === 2 ? 0.56 : 0.34,
    scale: 0.88,
  };
}

/**
 * Returns the static local angle (before rotor transform) for node `index`.
 */
export function getNodeLocalAngle(index: number, config: OrbitGeometryConfig): number {
  return config.activeAngleDeg + index * ORBIT_STEP_DEG;
}
