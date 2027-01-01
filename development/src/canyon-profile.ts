export const CHUNK_LENGTH = 64,
  CHUNK_COUNT = 60,
  CANYON_PERIOD = CHUNK_LENGTH * CHUNK_COUNT;
const TAU = Math.PI * 2;
const clamp = (n: number) => Math.min(1, Math.max(0, n));
export function terrainProfile(distance: number) {
  const s = (distance / CANYON_PERIOD) * TAU;
  const center = 7.6 * Math.sin(s * 9) + 5.8 * geology(distance, 29, 5);
  const basin = clamp(0.31 + 0.66 * geology(distance, 17, 7) + 0.39 * Math.sin(s * 12 - 2.6));
  const width = Math.max(
    22.65 + Math.abs(center),
    26 + basin * 25 + geology(distance, 44, 2) * 4 + geology(distance, 149, 12) * 1.7,
  );
  const floor = -3.25 + 0.72 * Math.sin(s * 33) + 0.41 * geology(distance, 55, 8);
  const ridge = 70 - 36 * basin + 18 * geology(distance, 27, 3) + 10 * geology(distance, 69, 8);
  return { center, width, floor, ridge };
}
export function wash(d: number) {
  const a = (d / CANYON_PERIOD) * TAU;
  return Math.sin(a * 13) * 10 + Math.sin(a * 28 + 0.8) * 4 + geology(d, 74, 6) * 2;
}
export function floorAt(distance: number, lateral: number) {
  const p = terrainProfile(distance),
    s = (distance / CANYON_PERIOD) * TAU;
  const u = (lateral - p.center) / p.width;
  const bed = Math.abs(lateral - wash(distance));
  return (
    p.floor +
    0.38 * Math.sin(s * 93 + u * 7) +
    0.23 * Math.cos(s * 57 - u * 5) +
    Math.pow(Math.abs(u), 4) * 0.91 -
    1.45 * clamp((7 - bed) * 0.24)
  );
}
const route = [
  'approach terrace arch industrial wide bridge trench relay terrace arch',
  'wide industrial relay trench bridge approach terrace arch trench wide',
  'trench arch terrace wide relay industrial bridge terrace wide approach',
  'industrial trench bridge relay terrace arch wide wide terrace bridge',
  'approach arch industrial terrace trench wide bridge relay trench arch',
  'wide relay terrace trench industrial arch approach bridge wide trench',
]
  .join(' ')
  .split(' ');
export function canyonArchetype(i: number) {
  return route[((i % CHUNK_COUNT) + CHUNK_COUNT) % CHUNK_COUNT];
}
// Periodic value noise. Distances wrap at the same seam as recycled cliff chunks.
export function geology(d: number, count: number, seed: number) {
  const p = (d / CANYON_PERIOD) * count,
    i = Math.floor(p),
    t = p - i;
  function hash(k: number) {
    const n = Math.sin((((k % count) + count) % count) * 48.631 + seed * 91.7) * 17561.387;
    return 2 * (n - Math.floor(n)) - 1;
  }
  return hash(i) + (hash(i + 1) - hash(i)) * t * t * (3 - 2 * t);
}
export function cliffSection(d: number, side: number) {
  const p = terrainProfile(d),
    base = p.center + side * p.width;
  // Paired stations form hard shelves above undercut softer shale beds.
  const offset = [0, 3, 4.2, 2.3, 2.5, 6.8, 7.4, 5.1, 6.4, 12, 11, 13.5, 25];
  const level = [0, 0.085, 0.14, 0.17, 0.31, 0.34, 0.39, 0.42, 0.65, 0.68, 0.89, 0.975, 1];
  const channel = geology(d, 66, side * 4);
  const warp = d + channel * 6;
  const fault = Math.pow(1 - Math.abs(geology(warp, 99, side * 11)), 6);
  const relief = geology(warp, 44, side * 9) * 5 + channel * 3 + fault * 5;
  const window = clamp(
    0.22 +
      0.65 * Math.sin((d / CANYON_PERIOD) * TAU * 11 + side * 1.78) +
      0.43 * geology(d, 25, side * 5),
  );
  const crest = Math.max(16, p.ridge * (1 - window * 0.74) + geology(warp, 102, side * 7) * 6);
  const toe = floorAt(d, base);
  return offset.map((v, i) => {
    if (!i) return { x: base, y: toe };
    const t = level[i],
      shelf = geology(d, 116, side * (i + 17));
    return {
      x:
        side *
        Math.max(22.6, side * base + v + Math.min(1, t * 4) * (relief + shelf * 1.5 + window * 9)),
      y: toe + (crest - toe) * t + Math.min(crest * 0.009, 0.63) * shelf,
    };
  });
}
// Reuse the same stations for geometry and collision. No terrain sampling during flight.
const rows = new Map<number, ReturnType<typeof cliffSection>>();
export function wallRow(d: number, side: number) {
  const distance = ((d % CANYON_PERIOD) + CANYON_PERIOD) % CANYON_PERIOD;
  const key = distance * 2 + (side > 0 ? 1 : 0);
  let row = rows.get(key);
  if (!row) {
    row = cliffSection(distance, side);
    rows.set(key, row);
  }
  return row;
}
// Intersect each strip triangle along its actual diagonal at the wing position.
export function wallLimit(d: number, y: number, side: number) {
  const start = Math.floor(d / 4) * 4,
    t = (d - start) / 4;
  const a = wallRow(start, side),
    b = wallRow(start + 4, side);
  let x = a[0].x * (1 - t) + b[0].x * t,
    h = a[0].y * (1 - t) + b[0].y * t;
  for (let i = 1; i < a.length; i++)
    for (let j = i - 1; j <= i; j++) {
      const nx = a[i].x * (1 - t) + b[j].x * t,
        nh = a[i].y * (1 - t) + b[j].y * t;
      if (y <= nh && nh > h) return x + (nx - x) * Math.max(0, (y - h) / (nh - h));
      x = nx;
      h = nh;
    }
  return x;
}
