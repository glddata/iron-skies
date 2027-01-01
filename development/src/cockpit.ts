import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import type { Materials } from './materials';

// Longitudinal stations define both the pressure seal and windscreen.
const stations = [
  [-2.5, 0.084, 0.04],
  [-2.34, 0.252, 0.16],
  [-2.01, 0.376, 0.37],
  [-1.53, 0.464, 0.64],
  [-1.13, 0.503, 0.826],
  [-0.78, 0.537, 0.937],
  [-0.46, 0.54, 0.98],
  [-0.21, 0.535, 0.936],
  [0.06, 0.49, 0.788],
  [0.27, 0.411, 0.516],
  [0.4, 0.318, 0.27],
  [0.48, 0.24, 0.048],
];
const base = 0.67;
const point = (i: number, t: number) =>
  new T.Vector3(stations[i][1] * Math.cos(t), base + stations[i][2] * Math.sin(t), stations[i][0]);

export function buildCockpit(ship: T.Group, m: Materials) {
  const cabin = new T.Group();
  cabin.name = 'cockpit';
  ship.add(cabin);
  const batches = new Map<T.Material, T.BufferGeometry[]>();
  const shell = new T.MeshStandardMaterial({ color: 0xf6edd5, metalness: 0.24, roughness: 0.29 });
  const paint = new T.MeshStandardMaterial({ color: 0xfb4d12, roughness: 0.38 });
  const visor = new T.MeshPhysicalMaterial({
    color: 0x482e16,
    metalness: 0.82,
    roughness: 0.096,
    envMap: m.env.texture,
    envMapIntensity: 1.4,
    clearcoat: 0.9,
  });
  const display = new T.MeshBasicMaterial({ color: 0x31dabb });
  const warning = new T.MeshBasicMaterial({ color: 0xffbe39 });
  const hud = new T.MeshBasicMaterial({
    color: 0x5be6cd,
    transparent: true,
    opacity: 0.27,
    depthWrite: false,
    side: T.DoubleSide,
  });
  function add(mat: T.Material, g: T.BufferGeometry) {
    if (!batches.has(mat)) batches.set(mat, []);
    batches.get(mat)!.push(g);
  }
  function box(
    mat: T.Material,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    pitch = 0,
    bank = 0,
  ) {
    add(mat, new T.BoxGeometry(w, h, d).rotateX(pitch).rotateZ(bank).translate(x, y, z));
  }
  function line(mat: T.Material, r: number, pt: T.Vector3[], segments = 8) {
    add(mat, new T.TubeGeometry(new T.CatmullRomCurve3(pt), segments, r, 6, false));
  }
  const v = (x: number, y: number, z: number) => new T.Vector3(x, y, z);
  // Seat, headrest, oxygen hose and shoulder harness.
  box(m.recess, 0, 0.711, -0.77, 0.76, 0.098, 1.8);
  box(m.plate, 0, 0.996, -0.105, 0.56, 0.59, 0.134, 0.16);
  box(m.recess, 0, 1.292, -0.112, 0.34, 0.244, 0.134, 0.15);
  box(m.dark, 0, 0.884, -0.49, 0.485, 0.37, 0.3, 0.15);
  for (const s of [-1, 1]) {
    box(m.nozzle, s * 0.24, 1.044, -0.135, 0.051, 0.51, 0.092, 0.17);
    box(warning, s * 0.24, 1.26, -0.14, 0.055, 0.055, 0.1, 0.17);
    box(paint, s * 0.14, 0.98, -0.655, 0.071, 0.27, 0.033, 0.12, -s * 0.24);
    box(m.recess, s * 0.332, 0.802, -0.77, 0.115, 0.131, 1.04);
    for (let j = 0; j < 6; j++)
      box(j < 2 ? warning : m.edge, s * 0.329, 0.877, -0.95 + j * 0.087, 0.068, 0.016, 0.024);
  }
  line(m.recess, 0.034, [
    v(0.081, 1.17, -0.69),
    v(0.254, 1.1, -0.7),
    v(0.292, 0.938, -0.49),
    v(0.285, 0.904, -0.34),
  ]);
  add(
    shell,
    new T.SphereGeometry(1, 20, 14).scale(0.226, 0.253, 0.254).translate(0, 1.274, -0.492),
  );
  add(
    visor,
    new T.SphereGeometry(1, 20, 10).scale(0.214, 0.124, 0.177).translate(0, 1.289, -0.616),
  );
  box(m.recess, 0, 1.185, -0.708, 0.139, 0.118, 0.079, -0.29);
  line(
    paint,
    0.018,
    [v(0, 1.277, -0.246), v(0, 1.452, -0.313), v(0, 1.525, -0.49), v(0, 1.453, -0.675)],
    14,
  );

  // Inclined instrument consoles, illuminated indicators and combiner glass.
  for (const s of [-1, 1]) {
    const x = s * 0.162;
    box(m.recess, x, 0.89, -1.343, 0.293, 0.276, 0.12, -0.31);
    box(m.glass, x, 0.911, -1.276, 0.23, 0.187, 0.018, -0.31);
    for (let i = 0; i < 4; i++) {
      box(
        display,
        x - 0.035,
        0.868 + i * 0.03,
        -1.25 - i * 0.0096,
        0.106 - i * 0.014,
        0.011,
        0.011,
      );
      box(
        i === 2 ? warning : m.cyan,
        x + 0.071,
        0.868 + i * 0.03,
        -1.25 - i * 0.0096,
        0.031,
        0.012,
        0.011,
      );
    }
    line(m.nozzle, 0.012, [
      v(s * 0.165, 0.997, -1.35),
      v(s * 0.179, 1.05, -1.34),
      v(s * 0.186, 1.218, -1.39),
    ]);
  }
  box(hud, 0, 1.141, -1.366, 0.355, 0.206, 0.008, -0.267);
  box(display, 0, 1.139, -1.351, 0.14, 0.007, 0.005);
  box(display, 0, 1.14, -1.35, 0.009, 0.06, 0.006, -0.267);

  const subdivisions = 24;
  const arc = (i: number) =>
    Array.from({ length: subdivisions + 1 }, (_, j) => point(i, (j * Math.PI) / subdivisions));
  const pos: number[] = [],
    idx: number[] = [];
  for (let i = 0; i < stations.length; i++) {
    const ring = arc(i);
    if (i === 2 || i === 9) line(m.nozzle, 0.025, ring, 24);
    if (i === 3 || i === 10) line(m.dark, 0.041, ring, 24);
    for (let j = 0; j <= subdivisions; j++) {
      const a = pos.length / 3,
        b = a + subdivisions + 1;
      pos.push(...ring[j].toArray());
      if (i < stations.length - 1 && j < subdivisions) idx.push(a, a + 1, b, b, a + 1, b + 1);
    }
  }
  for (const a of [0, Math.PI]) {
    line(
      m.dark,
      0.048,
      stations.map((_, i) => point(i, a)),
      22,
    );
    line(
      m.edge,
      0.012,
      stations.map((_, i) => point(i, a).add(v(0.012 * Math.cos(a), 0.047, 0))),
      22,
    );
  }
  line(
    m.plate,
    0.026,
    [9, 10, 11].map((i) => point(i, Math.PI / 2)),
  );
  for (const [mat, geos] of batches) {
    const mesh = new T.Mesh(mergeGeometries(geos), mat);
    if (mat === hud) {
      mesh.name = 'combiner';
      mesh.renderOrder = 1;
    }
    cabin.add(mesh);
  }
  const glass = new T.BufferGeometry();
  glass.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
  glass.setIndex(idx);
  glass.computeVertexNormals();
  const canopy = new T.Mesh(
    glass,
    new T.MeshPhysicalMaterial({
      color: 0xffaa35,
      metalness: 0.31,
      roughness: 0.105,
      clearcoat: 1,
      clearcoatRoughness: 0.075,
      iridescence: 0.64,
      iridescenceIOR: 1.45,
      iridescenceThicknessRange: [190, 410],
      envMap: m.env.texture,
      envMapIntensity: 1.35,
      transparent: true,
      opacity: 0.46,
      depthWrite: false,
    }),
  );
  canopy.renderOrder = 2;
  canopy.name = 'canopy';
  cabin.add(canopy);
}
