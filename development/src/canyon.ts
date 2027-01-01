import * as T from 'three';
import { addOutcrops } from './outcrops';
import {
  wash,
  wallRow,
  CHUNK_LENGTH,
  CHUNK_COUNT,
  CANYON_PERIOD,
  terrainProfile,
  floorAt,
  canyonArchetype,
} from './canyon-profile';
import type { Materials } from './materials';
export type Hazard = {
  strip: T.Group;
  x: number;
  z: number;
  radius: number;
  top: number;
  passed: boolean;
};
type BatchEntry = {
  pos: [number, number, number];
  scale: [number, number, number];
  rot?: [number, number, number];
  color?: number;
};
const rand = (n: number) => {
  const v = Math.sin(n * 127.71 + 312.31) * 43758.5453;
  return v - Math.floor(v);
};
const col = new T.Color(),
  tmp = new T.Object3D();
function batch(parent: T.Group, geo: T.BufferGeometry, mat: T.Material, entries: BatchEntry[]) {
  if (!entries.length) return;
  const o = new T.InstancedMesh(geo, mat, entries.length);
  entries.forEach((e, i) => {
    tmp.position.set(...e.pos);
    tmp.scale.set(...e.scale);
    tmp.rotation.set(...(e.rot ?? [0, 0, 0]));
    tmp.updateMatrix();
    o.setMatrixAt(i, tmp.matrix);
    if (e.color !== undefined) o.setColorAt(i, col.setHex(e.color));
  });
  o.castShadow = true;
  o.receiveShadow = true;
  o.computeBoundingSphere();
  parent.add(o);
}
function mesh(
  parent: T.Group,
  g: T.BufferGeometry,
  m: T.Material,
  x: number,
  y: number,
  z: number,
) {
  const o = new T.Mesh(g, m);
  o.position.set(x, y, z);
  parent.add(o);
  return o;
}
// A sequence of independently weathered cross-sections forms the throat.
// Keep a rectangular clearance of 60 x 21 through every section.
export function archGeo(seed: number) {
  const contour = [
    [-59, -8],
    [-56, 22],
    [-58, 32],
    [-53, 40],
    [-52, 55],
    [-42, 58],
    [-36, 56],
    [-33, 49],
    [-22, 48],
    [-19, 43],
    [-11, 44],
    [-6, 42],
    [5, 41],
    [12, 43],
    [20, 40],
    [23, 46],
    [34, 47],
    [36, 53],
    [49, 53],
    [56, 45],
    [59, 21],
    [58, -8],
    [33, -8],
    [32, 6],
    [34, 12],
    [31, 18],
    [30, 22],
    [25, 24],
    [21, 28],
    [13, 29],
    [9, 33],
    [1, 34],
    [-6, 32],
    [-11, 31],
    [-15, 28],
    [-23, 27],
    [-26, 24],
    [-31, 22],
    [-33, 14],
    [-31, 9],
    [-33, -8],
  ];
  const vertices: number[] = [],
    faces: number[] = [],
    n = contour.length;
  const slices = [-13, -11, -7, -2, 3, 7, 9, 12];
  const tilt = rand(seed + 180) * 0.14 - 0.07;
  const lift = rand(seed + 29) * 6;
  slices.forEach((z, k) => {
    const edge = (z / 13) ** 4;
    contour.forEach(([x, y], j) => {
      const a = vertices.length / 3,
        b = j === n - 1 ? a - j : a + 1;
      const inner = j >= 22;
      const grain = rand(seed * 79 + j * 16 + k);
      const x1 = x + Math.sign(x) * ((inner ? 1 : -1) * edge * 3 + grain * 2);
      const y1 =
        y < 0
          ? y
          : y +
            Math.max(0, y - 20) * tilt +
            grain * 1.6 +
            lift * Math.min(1, y / 34) +
            (inner ? 1 : -1) * edge * 2;
      // Coplanar end caps prevent fan-shaped specular seams across long triangles.
      const z1 =
        k === 0 || k === slices.length - 1
          ? (k === 0 ? -16 : 17) + x1 * 0.034 + y1 * 0.019
          : z + 1.5 * Math.sin(x * 0.15 + seed) + rand(j + seed) * 1.2 + grain * 0.7;
      vertices.push(x1, y1, z1);
      if (k) faces.push(a - n, b - n, a, b - n, b, a);
    });
  });
  for (const offset of [0, (slices.length - 1) * n]) {
    const outline = contour.map(
      (_, i) => new T.Vector2(vertices[(offset + i) * 3], vertices[(offset + i) * 3 + 1]),
    );
    for (const [a, b, c] of T.ShapeUtils.triangulateShape(outline, []))
      faces.push(offset + a, offset + b, offset + c);
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.Float32BufferAttribute(vertices, 3));
  geo.setIndex(faces);
  geo.computeVertexNormals();
  return geo;
}
function blockGeo() {
  const s = new T.Shape();
  s.moveTo(-0.5, -0.5);
  s.lineTo(0.5, -0.5);
  s.lineTo(0.5, 0.28);
  s.lineTo(0.28, 0.5);
  s.lineTo(-0.28, 0.5);
  s.lineTo(-0.5, 0.28);
  s.closePath();
  const g = new T.ExtrudeGeometry(s, { depth: 1, bevelEnabled: false, steps: 1, curveSegments: 1 });
  g.translate(0, 0, -0.5);
  return g;
}
export function terrainGeometry(index: number) {
  const rows = 17,
    cols = 33,
    vertices: number[] = [],
    colors: number[] = [],
    idx: number[] = [];

  function add(x: number, y: number, z: number, color: number, light = 1) {
    vertices.push(x, y, z);
    col.setHex(color).multiplyScalar(light);
    colors.push(col.r, col.g, col.b);
  }
  for (let row = 0; row < rows; row++) {
    const d = index * CHUNK_LENGTH + (row * CHUNK_LENGTH) / (rows - 1),
      z = (-row * CHUNK_LENGTH) / (rows - 1),
      p = terrainProfile(d);
    const channel = wash(d);
    for (let j = 0; j < cols; j++) {
      const u = (j / (cols - 1)) * 2 - 1,
        x = p.center + u * p.width,
        bank = Math.abs(x - channel);
      const occlusion = 1 - 0.58 * Math.pow(Math.abs(u), 6);
      add(x, floorAt(d, x), z, bank < 3.5 ? 0x493e46 : bank < 7 ? 0x998272 : 0x756467, occlusion);
    }
  }
  for (let row = 0; row < rows - 1; row++)
    for (let j = 0; j < cols - 1; j++) {
      const a = row * cols + j;
      if ((row + j) % 2) idx.push(a, a + 1, a + cols, a + 1, a + cols + 1, a + cols);
      else idx.push(a, a + 1, a + cols + 1, a, a + cols + 1, a + cols);
    }
  // Two independently weathered, terraced walls continuous at the global profile boundaries.
  for (const side of [-1, 1]) {
    const base = vertices.length / 3,
      n = 13;
    for (let row = 0; row < rows; row++) {
      const d = index * CHUNK_LENGTH + (row * CHUNK_LENGTH) / (rows - 1),
        z = (-row * CHUNK_LENGTH) / (rows - 1);
      const section = wallRow(d, side);
      // Bake sky occlusion from the highest obstructing ledge above each vertex.
      section.forEach(({ x, y }, j) => {
        let shelter = 0;
        for (let k = j + 1; k < section.length; k++) {
          const dx = (x - section[k].x) * side,
            dy = section[k].y - y;
          shelter = Math.max(shelter, dx / Math.hypot(dx, dy));
        }
        const exposure = (0.62 + 0.38 * Math.min(1, j / 6)) * (1 - 0.63 * shelter);
        add(x, y, z, 0x8c859a, exposure);
      });
    }
    for (let row = 0; row < rows - 1; row++)
      for (let j = 0; j < n - 1; j++) {
        const a = base + row * n + j;
        idx.push(a, a + 1, a + n, a + 1, a + n + 1, a + n);
      }
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.Float32BufferAttribute(vertices, 3));
  geo.setAttribute('color', new T.Float32BufferAttribute(colors, 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  // Use the same central difference on both sides of a chunk join.
  const normals = geo.getAttribute('normal');
  for (const row of [0, rows - 1]) {
    const d = (index + (row ? 1 : 0)) * CHUNK_LENGTH;
    for (let j = 0; j < cols; j++) {
      const x = vertices[(row * cols + j) * 3];
      const dx = floorAt(d, x - 1) - floorAt(d, x + 1),
        dz = floorAt(d + 1, x) - floorAt(d - 1, x);
      const norm = Math.hypot(dx, 2, dz);
      normals.setXYZ(row * cols + j, dx / norm, 2 / norm, dz / norm);
    }
  }
  const along = new T.Vector3(),
    up = new T.Vector3();
  for (const side of [-1, 1])
    for (const row of [0, rows - 1]) {
      const d = ((index + (row ? 1 : 0)) * CHUNK_LENGTH) % CANYON_PERIOD;
      const step = CHUNK_LENGTH / (rows - 1);
      const prev = wallRow(d - step, side),
        next = wallRow(d + step, side),
        here = wallRow(d, side);
      const base = rows * cols + (side < 0 ? 0 : rows * 13) + row * 13;
      for (let j = 0; j < here.length; j++) {
        const a = here[Math.max(0, j - 1)],
          b = here[Math.min(here.length - 1, j + 1)];
        along.set(next[j].x - prev[j].x, next[j].y - prev[j].y, -2 * step);
        up.set(b.x - a.x, b.y - a.y, 0)
          .cross(along)
          .normalize();
        normals.setXYZ(base + j, up.x, up.y, up.z);
      }
    }
  return geo;
}
export class CanyonWorld {
  readonly strips: T.Group[] = [];
  readonly obstacles: Hazard[] = [];
  private rock = new T.DodecahedronGeometry(1, 0);
  private block = blockGeo();
  private beam = new T.BoxGeometry(1, 1, 1);
  private pipe = new T.CylinderGeometry(1, 1, 1, 8);
  private dish = new T.LatheGeometry(
    [
      new T.Vector2(0, 0),
      new T.Vector2(0.55, 0.07),
      new T.Vector2(1.5, 0.5),
      new T.Vector2(2.5, 1.55),
      new T.Vector2(2.6, 1.6),
      new T.Vector2(2.5, 1.4),
      new T.Vector2(1.5, 0.38),
      new T.Vector2(0.55, -0.05),
      new T.Vector2(0, -0.1),
    ],
    12,
  );
  constructor(
    private scene: T.Scene,
    private m: Materials,
  ) {
    for (let i = 0; i < CHUNK_COUNT; i++) this.makeChunk(i);
  }
  private makeChunk(i: number) {
    const g = new T.Group();
    g.position.z = -i * CHUNK_LENGTH;
    g.name = 'chunk-' + canyonArchetype(i);
    this.scene.add(g);
    this.strips.push(g);
    const terrain = mesh(g, terrainGeometry(i), this.m.rock, 0, 0, 0);
    terrain.castShadow = terrain.receiveShadow = true;
    addOutcrops(g, i, this.m);
    const rocks: BatchEntry[] = [],
      structures: BatchEntry[] = [],
      pipes: BatchEntry[] = [],
      concrete: BatchEntry[] = [],
      lights: BatchEntry[] = [],
      truss: BatchEntry[] = [];
    const p = terrainProfile(i * CHUNK_LENGTH + CHUNK_LENGTH / 2),
      type = canyonArchetype(i),
      side = i % 2 ? -1 : 1;
    for (let j = 0; j < 53; j++) {
      const d = i * CHUNK_LENGTH + rand(i * 70 + j + 7) * CHUNK_LENGTH,
        z = i * CHUNK_LENGTH - d,
        pr = terrainProfile(d),
        s = j % 2 ? -1 : 1,
        x = pr.center + s * (pr.width - 2 - rand(i * 40 + j) * 7);
      const scale = 0.22 + Math.pow(rand(i * 53 + j), 3) * 2.25;
      rocks.push({
        pos: [x, floorAt(d, x) - 0.15, z],
        scale: [scale, scale * (0.32 + rand(j + i) * 0.43), scale * 1.7],
        rot: [0.1, rand(j * 3 + i) * Math.PI, 0],
        color: [0xc8ad97, 0x9b8983, 0x756964][j % 3],
      });
    }
    // Scattered shale on the floor: well below the minimum player altitude.
    for (let j = 0; j < 45; j++) {
      const z = -rand(i * 21 + j) * 64,
        x = wash(i * 64 - z) + (j % 2 ? 1 : -1) * (3 + rand(i * 17 + j * 5) * 5);
      rocks.push({
        pos: [x, floorAt(i * CHUNK_LENGTH - z, x) - 0.15, z],
        scale: [0.21 + rand(i + j) * 0.77, 0.23, 0.28 + rand(i + j * 9) * 1.1],
        rot: [0, rand(j + i) * Math.PI, 0],
        color: 0xb29686,
      });
    }
    if (type === 'arch') {
      const arch = mesh(g, archGeo(i), this.m.rockSolid, 0, 0, -37);
      arch.castShadow = arch.receiveShadow = true;
      arch.scale.set(Math.max(1, p.width / 42), 1, 1);
      // Smaller spurs break up the arch silhouette.
      for (const s of [-1, 1]) {
        rocks.push({
          pos: [s * Math.max(41, p.width + 4), 9, -43],
          scale: [8, 16, 5],
          rot: [0, 0.3, s * 0.14],
          color: 0x76667b,
        });
      }
    }
    if (type === 'bridge') {
      // High crossing with truss supports outside the gameplay corridor.
      const y = 24,
        z = -32,
        w = p.width + Math.abs(p.center) + 32;
      structures.push(
        { pos: [0, y, z], scale: [w * 2, 1.55, 7] },
        { pos: [0, y - 1.4, z], scale: [w * 2, 0.55, 5] },
      );
      for (const s of [-1, 1]) {
        concrete.push({ pos: [s * 33, -1, z], scale: [6, 11, 12] });
        for (let j = 0; j < 9; j++)
          truss.push({ pos: [(s * (j + 0.5) * w) / 9, y - 1, z], scale: [0.55, 1, 7.2] });
        lights.push({ pos: [s * 29, y - 1, z + 3.6], scale: [0.5, 0.12, 0.3] });
      }
    }
    if (type === 'industrial' || type === 'relay' || type === 'terrace') {
      // Buildings set into stepped cliffs, with exposed coolant pipes, aerials and sensor arrays.
      for (let j = 0; j < 3; j++) {
        const z = -13 - j * 17,
          x = side * Math.max(36.8, p.width + side * p.center + 5 + j * 1.5);
        concrete.push({ pos: [x, 3 + j, z], scale: [9, 16 + j * 2, 10] });
        structures.push(
          { pos: [x - side * 3, 11 + j * 2, z], scale: [7, 2, 7] },
          { pos: [x - side * 4.5, 6 + j * 1.5, z], scale: [0.6, 7, 6] },
        );
        pipes.push(
          {
            pos: [x - side * 5, 7 + j * 1.5, z],
            scale: [1.05, 13, 1.05],
            rot: [Math.PI / 2, 0, 0],
          },
          { pos: [x - side * 5, 2.5, z - 4], scale: [0.75, 8, 0.75] },
        );
        for (let k = 0; k < 3; k++)
          lights.push({
            pos: [x - side * 4.75, 7 + j * 1.5 + k * 0.8, z + 3],
            scale: [0.14, 0.14, 1.3],
          });
      }
      if (type === 'relay') {
        const d = mesh(
          g,
          this.dish,
          this.m.pipe,
          side * Math.max(37, p.width + side * p.center + 5),
          16,
          -30,
        );
        d.scale.setScalar(2.3);
        d.rotation.z = side * 0.42;
        concrete.push({
          pos: [side * Math.max(37, p.width + side * p.center + 5), 12, -30],
          scale: [3, 6, 3],
        });
      }
    }
    if (i % 2 === 0) {
      const x = (rand((i % 20) + 101) - 0.5) * 20,
        z = -27,
        top = 3.5 + rand((i % 20) + 31) * 1.4;
      // Playable obstacle uses the same collision footprint as before. Its profile is a warning-red defence emplacement.
      concrete.push({ pos: [x, (top - 6) / 2, z], scale: [4, top + 6, 4.2] });
      structures.push(
        { pos: [x, top - 0.22, z], scale: [4.3, 0.5, 4.5] },
        { pos: [x, top - 0.65, z - 0.5], scale: [2.3, 0.8, 2.2] },
      );
      // Recessed hazard lamp and armoured shutters stay inside the collision radius.
      structures.push({ pos: [x, top - 0.66, z + 2.08], scale: [3.9, 1.09, 0.28] });
      for (const sign of [-1, 1]) {
        truss.push({
          pos: [x + sign * 1.66, (top - 6) / 2, z + 2.09],
          scale: [0.29, top + 5.6, 0.33],
        });
        lights.push({ pos: [x + sign * 1.62, top - 0.29, z + 2.31], scale: [0.23, 0.3, 0.13] });
        for (let n = 0; n < 3; n++)
          truss.push({
            pos: [x + sign * (0.18 + n * 0.46), top - 0.81, z + 2.28],
            scale: [0.16, 0.52, 0.09],
            rot: [0, 0, sign * 0.54],
            color: 0xff8e4a,
          });
      }
      lights.push({ pos: [x, top - 0.26, z + 2.27], scale: [2.38, 0.17, 0.13] });
      this.obstacles.push({ strip: g, x, z, radius: 2.4, top, passed: false });
    }
    // Contact shadows beneath the largest pieces of talus.
    const contacts: BatchEntry[] = rocks
      .filter((r) => r.pos[1] < 0 && r.scale[0] > 1.35)
      .map((r) => ({
        pos: [r.pos[0], r.pos[1] + 0.145, r.pos[2]],
        scale: [r.scale[0] * 1.08, 0.06, r.scale[2] * 1.04],
        rot: [0, r.rot?.[1] ?? 0, 0],
      }));
    batch(g, this.rock, this.m.black, contacts);
    batch(g, this.rock, this.m.rockSolid, rocks);
    batch(g, this.block, this.m.structure, structures);
    batch(g, this.block, this.m.concrete, concrete);
    batch(g, this.pipe, this.m.pipe, pipes);
    batch(g, this.beam, this.m.structure, truss);
    batch(g, this.beam, this.m.crimson, lights);
  }
  advance(dt: number, speed: number, freezeObstacles = false) {
    for (const s of this.strips) {
      s.position.z += dt * speed;
      if (s.position.z > CHUNK_LENGTH + 25) {
        s.position.z -= CANYON_PERIOD;
        for (const o of this.obstacles) if (o.strip === s) o.passed = false;
      }
      s.visible = s.position.z > -600;
    }
  }
}
