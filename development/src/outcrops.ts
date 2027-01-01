import * as T from 'three';
import { CHUNK_LENGTH, terrainProfile } from './canyon-profile';
import type { Materials } from './materials';

// One indexed mesh per strip. A fluted cross-section persists up through several
// beds, so the overhangs and undercut seams share the same vertical fractures.
export function addOutcrops(g: T.Group, index: number, m: Materials) {
  let seed = (index + 16) * 16777619;
  const random = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  const positions: number[] = [],
    faces: number[] = [];
  function tower(x: number, z: number, radius: number, depth: number, top: number, mesa = false) {
    const n = mesa ? 14 : 18;
    const phase = random() * 6.28,
      twist = (random() - 0.5) * 0.6;
    const lean = (random() - 0.5) * radius * 0.64,
      tilt = (random() - 0.5) * 0.14;
    const ribs = Array.from({ length: n }, (_, j) => {
      const a = phase + (6.2831853 * (j + random() * 0.37)) / n;
      const r = 0.93 + random() * 0.16 + 0.14 * Math.sin(3 * a + phase) + 0.067 * Math.sin(5 * a);
      return { a, r, cut: random() < 0.24 ? 0.18 : 0, crest: random() - 0.5 };
    });
    const start = positions.length / 3,
      sign = Math.sign(x);
    let ring = 0;
    function bed(t: number, w: number) {
      const base = start + ring * n;
      for (let j = 0; j < n; j++) {
        const { a, r, cut, crest } = ribs[j],
          angle = a + twist * t;
        const k = (r - cut * Math.sin(t * 3 + 1) + 0.04 * Math.sin(9 * t + a * 6)) * w;
        const dx = radius * k * Math.cos(angle),
          dz = depth * k * Math.sin(angle);
        const y = -6 + t * (top + 6) + dx * tilt + dz * 0.036 + crest * Math.min(top * 0.05, 1.6);
        // Keep the entire cross-section outside the swept player envelope.
        const x0 = x + dx + lean * t;
        positions.push(sign * (30.2 + Math.log1p(Math.exp(sign * x0 - 30.2))), y, z + dz);
        if (ring) {
          const i = base + j,
            next = base + ((j + 1) % n);
          faces.push(i - n, i, next - n, i, next, next - n);
        }
      }
      ring++;
    }
    const foot = mesa ? 1.25 : 1.46;
    const neck = mesa ? 0.75 : 0.41 + random() * 0.18;
    const cap = neck + 0.085 + random() * 0.13;
    bed(0, foot);
    bed(0.19, 1.02);
    bed(0.28, 0.89);
    const notch = 0.33 + random() * 0.18;
    bed(notch, 0.79);
    bed(notch + 0.025, 0.65);
    bed(notch + 0.05, 0.78);
    if (!mesa) {
      const spur = 0.63 + random() * 0.13;
      bed(spur, 0.62);
      bed(spur + 0.015, 0.68);
      bed(spur + 0.048, 0.665);
    }
    bed(0.865, neck);
    bed(0.89, neck * 0.94);
    bed(0.916, cap);
    bed(0.975, cap * 0.97);
    bed(1, cap * 0.78);
    const center = positions.length / 3;
    positions.push(x + lean, top + 0.48, z);
    for (let j = 0; j < n; j++) faces.push(center, center - n + ((j + 1) % n), center - n + j);
  }
  // A pair of distinct silhouettes introduces the gorge before the first arch.
  if (index === 0) {
    tower(39, -51, 8, 7, 43);
    tower(34, -42, 4, 4, 26);
    tower(48, -55, 10, 6, 32);
  } else if (index === 1) {
    tower(48, -47, 14, 11, 56, true);
    tower(35, -51, 5, 5, 39);
    tower(38, -35, 6, 5, 28);
  } else {
    const p = terrainProfile(index * CHUNK_LENGTH + 32);
    const side = random() > 0.5 ? 1 : -1;
    if (random() < 0.69) {
      const center = Math.max(36, p.width + side * p.center + 1),
        height = 32 + random() * 36;
      const offset = 19 + random() * 23;
      tower(side * center, -offset, 7 + random() * 7, 9, height);
      tower(
        side * (center - 3),
        -offset - 11,
        4 + random() * 3,
        5,
        height * (0.4 + random() * 0.48),
      );
      if (random() > 0.5) tower(side * (center + 4), -offset + 11, 9, 8, height * 0.55, true);
    }
  }
  // Broad, distant skyline. Offset the shoulders to break up the mesa outline.
  if (index % 3 !== 0) {
    const s = index % 2 === 0 ? -1 : 1;
    const height = 65 + random() * 49;
    tower(s * (86 + random() * 30), -31, 24 + random() * 12, 23, height, true);
    tower(s * 77, -46, 13, 12, height * 0.69, true);
  }
  if (!positions.length) return;
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.Float32BufferAttribute(positions, 3));
  geo.setIndex(faces);
  geo.computeVertexNormals();
  geo.computeBoundingSphere();
  const mesh = new T.Mesh(geo, m.rockSolid);
  mesh.name = 'sandstone-spires';
  mesh.castShadow = mesh.receiveShadow = true;
  g.add(mesh);
}
