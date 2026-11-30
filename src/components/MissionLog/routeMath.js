/**
 * routeMath.js: High-Precision Arc-Length Parameterization for Section 04 S-Curve
 * Evaluates exact continuous coordinates (x, y) and tangent angle (degrees)
 * synchronously during render with ZERO latency, zero jitter, and 60/120 FPS fluidity.
 */

export const ROUTE_PATH_D = `
  M 500, 30
  C 500, 105 610, 125 610, 200
  C 610, 355 390, 445 390, 600
  C 390, 755 610, 845 610, 1000
  C 610, 1155 390, 1245 390, 1400
  C 390, 1555 610, 1645 610, 1800
  C 610, 1955 390, 2045 390, 2200
  C 390, 2355 610, 2445 610, 2600
  C 610, 2755 390, 2845 390, 3000
  C 390, 3155 610, 3245 610, 3400
  C 610, 3555 390, 3645 390, 3800
  C 390, 3860 500, 3890 500, 3950
`.replace(/\s+/g, ' ').trim();

// 11 Cubic Bezier Segments defining the continuous S-Curve
const SEGMENTS = [
  { p0: [500, 30], p1: [500, 105], p2: [610, 125], p3: [610, 200] },
  { p0: [610, 200], p1: [610, 355], p2: [390, 445], p3: [390, 600] },
  { p0: [390, 600], p1: [390, 755], p2: [610, 845], p3: [610, 1000] },
  { p0: [610, 1000], p1: [610, 1155], p2: [390, 1245], p3: [390, 1400] },
  { p0: [390, 1400], p1: [390, 1555], p2: [610, 1645], p3: [610, 1800] },
  { p0: [610, 1800], p1: [610, 1955], p2: [390, 2045], p3: [390, 2200] },
  { p0: [390, 2200], p1: [390, 2355], p2: [610, 2445], p3: [610, 2600] },
  { p0: [610, 2600], p1: [610, 2755], p2: [390, 2845], p3: [390, 3000] },
  { p0: [390, 3000], p1: [390, 3155], p2: [610, 3245], p3: [610, 3400] },
  { p0: [610, 3400], p1: [610, 3555], p2: [390, 3645], p3: [390, 3800] },
  { p0: [390, 3800], p1: [390, 3860], p2: [500, 3890], p3: [500, 3950] },
];

function evalBezier(seg, t) {
  const mt = 1 - t;
  const mt2 = mt * mt;
  const mt3 = mt2 * mt;
  const t2 = t * t;
  const t3 = t2 * t;

  const x = mt3 * seg.p0[0] + 3 * mt2 * t * seg.p1[0] + 3 * mt * t2 * seg.p2[0] + t3 * seg.p3[0];
  const y = mt3 * seg.p0[1] + 3 * mt2 * t * seg.p1[1] + 3 * mt * t2 * seg.p2[1] + t3 * seg.p3[1];

  const dx = 3 * mt2 * (seg.p1[0] - seg.p0[0]) + 6 * mt * t * (seg.p2[0] - seg.p1[0]) + 3 * t2 * (seg.p3[0] - seg.p2[0]);
  const dy = 3 * mt2 * (seg.p1[1] - seg.p0[1]) + 6 * mt * t * (seg.p2[1] - seg.p1[1]) + 3 * t2 * (seg.p3[1] - seg.p2[1]);

  const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
  return { x, y, dx, dy, angle };
}

// Build precomputed Arc-Length Lookup Table (2,000 samples)
const NUM_SAMPLES = 2000;
const STEPS_PER_SEG = 120;
const rawPoints = [];
let accumulatedDist = 0;

for (let sIdx = 0; sIdx < SEGMENTS.length; sIdx++) {
  const seg = SEGMENTS[sIdx];
  for (let step = 0; step <= STEPS_PER_SEG; step++) {
    if (sIdx > 0 && step === 0) continue;
    const t = step / STEPS_PER_SEG;
    const pt = evalBezier(seg, t);
    if (rawPoints.length > 0) {
      const prev = rawPoints[rawPoints.length - 1];
      const dist = Math.hypot(pt.x - prev.x, pt.y - prev.y);
      accumulatedDist += dist;
    }
    rawPoints.push({ x: pt.x, y: pt.y, angle: pt.angle, dist: accumulatedDist });
  }
}

export const PATH_TOTAL_LENGTH = accumulatedDist; // ~4610.26 units

// Pre-sampled uniform array: x, y, angle
const LUT = [];
let rawIdx = 0;

for (let i = 0; i < NUM_SAMPLES; i++) {
  const targetDist = (i / (NUM_SAMPLES - 1)) * PATH_TOTAL_LENGTH;
  while (rawIdx < rawPoints.length - 2 && rawPoints[rawIdx + 1].dist < targetDist) {
    rawIdx++;
  }
  const p0 = rawPoints[rawIdx];
  const p1 = rawPoints[rawIdx + 1] || p0;
  const segDist = p1.dist - p0.dist;
  const t = segDist > 0 ? (targetDist - p0.dist) / segDist : 0;

  const x = p0.x + (p1.x - p0.x) * t;
  const y = p0.y + (p1.y - p0.y) * t;

  let da = (p1.angle - p0.angle) % 360;
  if (da > 180) da -= 360;
  if (da < -180) da += 360;
  const angle = p0.angle + da * t;

  LUT.push({ x, y, angle });
}

/**
 * Returns exact spaceship coordinates and tangent angle for any progress (0.0 to 1.0)
 * Evaluated in O(1) time synchronously during render with zero latency.
 */
export function getRoutePointAtProgress(progress = 0) {
  const p = Math.max(0, Math.min(1, progress));
  const idx = p * (LUT.length - 1);
  const i0 = Math.floor(idx);
  const i1 = Math.min(LUT.length - 1, i0 + 1);
  const t = idx - i0;

  const p0 = LUT[i0];
  const p1 = LUT[i1];

  const x = p0.x + (p1.x - p0.x) * t;
  const y = p0.y + (p1.y - p0.y) * t;

  let da = (p1.angle - p0.angle) % 360;
  if (da > 180) da -= 360;
  if (da < -180) da += 360;
  const angle = p0.angle + da * t;

  return { x, y, angle };
}
