import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { terrainProfile, CHUNK_LENGTH, canyonArchetype } from './canyon-profile';
import type { Materials } from './materials';

// Static painted steel and moving wheels each use one vertex-coloured draw per assembly.
export class Fabrication {
  parts: T.BufferGeometry[] = [];
  add(geo: T.BufferGeometry, color: number, x: number, y: number, z: number, angle = 0) {
    const g = geo.index ? geo.toNonIndexed() : geo,
      c = new T.Color(color);
    const a = new Float32Array(g.attributes.position.count * 3);
    for (let i = 0; i < a.length; i += 3) c.toArray(a, i);
    g.setAttribute('color', new T.BufferAttribute(a, 3));
    g.rotateZ(angle);
    g.translate(x, y, z);
    this.parts.push(g);
  }
  beam(x: number, y: number, z: number, w: number, h: number, d: number, color: number, a = 0) {
    this.add(new T.BoxGeometry(w, h, d), color, x, y, z, a);
  }
  pipe(
    x: number,
    y: number,
    z: number,
    r: number,
    len: number,
    c: number,
    axis: 'x' | 'y' | 'z' = 'y',
  ) {
    const pipe = new T.CylinderGeometry(r, r, len, 9);
    if (axis === 'x') pipe.rotateZ(Math.PI / 2);
    if (axis === 'z') pipe.rotateX(Math.PI / 2);
    this.add(pipe, c, x, y, z);
  }
  build(mat: T.Material) {
    const geo = mergeGeometries(this.parts);
    for (const g of this.parts) g.dispose();
    const mesh = new T.Mesh(geo, mat);
    mesh.castShadow = mesh.receiveShadow = true;
    return mesh;
  }
}
const steel = 0x323d4d,
  paint = 0xcb4b22,
  cream = 0xe6d7b3,
  black = 0x171b26;

const zinc = 0x8c9391,
  ochre = 0xff7527;

// Cable-stayed retrofits bolt to the existing bridge decks at Y=24.
function bridge(mat: T.Material) {
  const b = new Fabrication();
  for (const z of [-35, -29]) {
    b.beam(0, 24.9, z, 86, 0.55, 1, paint);
    b.beam(0, 27.4, z, 86, 0.31, 0.42, steel);
    for (let j = -10; j <= 10; j++) b.beam(j * 4, 26.1, z, 0.2, 2.6, 0.34, zinc);
    for (const side of [-1, 1]) {
      b.beam(side * 33, 19, z, 4, 49, 4, steel);
      b.beam(side * 33, 37.5, z, 4.3, 12, 4.3, paint);
      b.beam(side * 33, 41, z, 4.45, 1.4, 4.45, cream);
      for (let k = 0; k < 5; k++) {
        const dx = 7 + k * 6,
          dy = 10 + 1.8 * k;
        b.beam(
          side * (33 - dx / 2),
          25 + dy / 2,
          z,
          Math.hypot(dx, dy),
          0.24,
          0.24,
          cream,
          side * Math.atan2(dy, dx),
        );
        b.beam(side * (33 - dx), 25, z, 1, 0.96, 0.82, black);
      }
    }
  }
  for (const side of [-1, 1]) {
    b.beam(side * 33, 43, -32, 5, 1.6, 11, black);
    b.beam(side * 33, 44, -32, 5.2, 0.5, 11.2, ochre);
  }
  return b.build(mat);
}

// Rail, driving stations, process pipes and operators' galleries are a single
// rigid assembly. The haulage trolley moves along the underside of the rail.
function transfer(mat: T.Material, glow: T.Material) {
  const yard = new T.Group(),
    b = new Fabrication(),
    lamps = new Fabrication();
  for (const side of [-1, 1]) {
    const x = side * 35;
    b.beam(x, 13, -21, 7, 36, 10, steel);
    b.beam(x, 1.5, -21, 9, 13, 12, black);
    b.beam(x, 28, -21, 13, 8, 14, paint);
    b.beam(x, 32.5, -21, 14, 1, 15, steel);
    b.beam(x, 34.5, -21, 11, 3, 12, cream);
    b.beam(x, 36, -21, 12, 0.7, 13, black);
    b.beam(x, 34.6, -14.98, 10, 1.7, 0.17, black);
    b.beam(side * 29.5, 34.6, -21, 0.16, 1.7, 11, black);
    for (let j = -3; j <= 3; j++) {
      lamps.beam(x + j * 1.36, 34.6, -14.84, 1.1, 0.96, 0.18, 0xffb457);
      lamps.beam(side * 29.36, 34.6, -21 + j * 1.42, 0.18, 0.96, 1.1, 0xffb457);
      b.beam(x + j * 1.54, 25.6, -13.98, 0.65, 2.4, 0.18, cream, -0.48);
    }
    for (let j = 0; j < 3; j++) {
      const px = x + side * (j * 1.7 - 1.7);
      b.pipe(px, 9, -15, 0.67, 30, j === 1 ? ochre : zinc);
      for (let k = 0; k < 4; k++) b.pipe(px, 4 + k * 5, -15, 0.85, 0.42, black);
      b.pipe(px, 24, -32, 0.67, 35, j === 1 ? ochre : zinc, 'z');
      b.pipe(px, 15, -49, 0.67, 19, zinc);
      b.beam(px, 24, -15, 1.65, 1.65, 1.65, steel);
      b.beam(px, 24, -49, 1.65, 1.65, 1.65, steel);
    }
    b.beam(x, 3, -49, 9, 16, 7, steel);
    b.beam(x, 11, -49, 10, 1, 8, paint);
    const stack = side * 32;
    b.pipe(stack, 15, -47, 1.38, 7, steel);
    b.pipe(stack, 18, -47, 1.5, 0.68, paint);
    b.pipe(stack, 18.55, -47, 1.49, 0.4, black);
    b.pipe(stack, 16.72, -47, 1.41, 0.53, cream);
  }
  for (const z of [-22.2, -19.8]) {
    b.beam(0, 29, z, 66, 0.56, 0.55, black);
    b.beam(0, 31.8, z, 66, 0.48, 0.5, paint);
    for (let k = -10; k < 10; k++) {
      b.beam(3 * k + 1.5, 30.4, z, 4.1, 0.32, 0.38, steel, k % 2 ? 0.75 : -0.75);
      if (k % 3 === 0) lamps.beam(3 * k, 29.1, z + 0.28, 1.2, 0.17, 0.15, 0xffb66c);
    }
  }
  b.pipe(0, 31.1, -21, 0.46, 64, zinc, 'x');
  yard.add(b.build(mat), lamps.build(glow));
  return yard;
}
export class Foundry {
  readonly yards: T.Group[] = [];
  private wheels: T.Mesh[] = [];
  private lifts: T.Mesh[] = [];
  private beacons = new T.MeshBasicMaterial({ color: 0xff491a, toneMapped: false });
  constructor(strips: T.Group[], m: Materials) {
    const mat = new T.MeshStandardMaterial({
      vertexColors: true,
      metalness: 0.34,
      roughness: 0.58,
      flatShading: true,
      envMap: m.env.texture,
      envMapIntensity: 0.35,
    });
    const lit = new T.MeshBasicMaterial({ vertexColors: true, toneMapped: false });
    const deck = bridge(mat),
      yard = transfer(mat, lit);
    const fab = new Fabrication();
    for (let i = 0; i < 16; i++) {
      const a = (i * Math.PI) / 8;
      fab.beam(Math.cos(a) * 11, Math.sin(a) * 11, 0, 18, 1.5, 1.7, i % 4 === 0 ? paint : steel, a);
      fab.beam(Math.cos(a) * 19, Math.sin(a) * 19, 0, 2.4, 6.8, 3, i % 4 === 0 ? cream : paint, a);
      fab.beam(Math.cos(a + 0.09) * 21, Math.sin(a + 0.09) * 21, 0, 3.8, 2.2, 3.5, black, a + 0.18);
      fab.beam(Math.cos(a) * 13, Math.sin(a) * 13, 1.1, 1.5, 2, 0.56, cream, a);
      fab.pipe(Math.cos(a) * 4, Math.sin(a) * 4, 3, 0.26, 0.7, zinc, 'z');
    }
    for (const z of [-1, 1]) fab.add(new T.TorusGeometry(16, 0.57, 5, 48), steel, 0, 0, z);
    fab.add(new T.TorusGeometry(10, 0.3, 5, 48), paint, 0, 0, 1);
    fab.pipe(0, 0, 0, 5, 6, black, 'z');
    fab.pipe(0, 0, 0, 3.2, 6.8, paint, 'z');
    fab.pipe(0, 0, 0, 1.85, 7.1, steel, 'z');
    fab.pipe(0, 0, 0, 1.22, 7.3, cream, 'z');
    const wheel = fab.build(mat),
      tower = new Fabrication();
    for (const s of [-1, 1]) {
      tower.beam(s * 3, 20, 0, 2.1, 51, 5, steel, -s * 0.065);
      for (let j = 0; j < 7; j++) tower.beam(0, j * 6, 0, 10, 0.64, 1, paint, s * 0.58);
      tower.pipe(s * 3.5, 17, 2.6, 0.42, 44, zinc);
    }
    tower.beam(0, 42, 0, 10, 7, 7, black);
    tower.beam(0, 45.6, 0, 12, 0.7, 8, cream);
    tower.beam(0, 52, 0, 0.4, 13, 0.4, steel);
    tower.beam(-6.5, 43, 0, 15, 3.4, 5.4, paint);
    tower.beam(-6.5, 38, 0, 16.5, 1.8, 3, steel, 0.66);
    tower.pipe(-13, 44, 3.8, 1.8, 8, steel, 'z');
    const support = tower.build(mat),
      car = new Fabrication();
    car.beam(0, 0, 0, 8, 3, 3, paint);
    car.beam(0, 1.7, 0, 8.4, 0.62, 3.2, black);
    car.beam(0, -1.52, 0, 7.1, 0.5, 2.6, steel);
    car.beam(0, 1.04, 1.5, 8, 0.4, 0.18, cream);
    for (let j = -3; j <= 3; j++) car.beam(j, 0, 1.56, 0.18, 2.9, 0.13, steel);
    for (const s of [-1, 1]) {
      car.beam(s * 2, 2.53, 0, 0.42, 1.95, 0.5, cream, -s * 0.42);
      car.beam(s * 2.3, 3.3, 0, 1.7, 0.54, 3.5, black);
      for (const z of [-1.2, 1.2]) car.pipe(s * 2.3, 3.7, z, 0.5, 0.68, paint, 'z');
      car.add(new T.DodecahedronGeometry(1.29), steel, s * 1.26, 1.48, 0);
    }
    const ore = car.build(mat),
      bulb = new T.SphereGeometry(0.48, 6, 4);
    strips.forEach((g, i) => {
      const p = terrainProfile(i * CHUNK_LENGTH + 41);
      if (canyonArchetype(i) === 'bridge') g.add(deck.clone());
      if ([1, 4, 8, 11, 16, 18, 23, 27, 30, 36, 42, 45, 50, 54, 58].includes(i)) {
        const side = i % 2 ? -1 : 1;
        const t = support.clone();
        t.scale.x = side;
        t.position.set(side * Math.max(36, p.width + side * p.center - 3), 0, -49);
        g.add(t);
        const rotor = wheel.clone();
        rotor.position.copy(t.position);
        rotor.position.y = 44;
        rotor.position.z += 8;
        rotor.position.x -= side * 13;
        rotor.rotation.y = -side * 0.2;
        rotor.scale.setScalar(i % 3 === 0 ? 0.78 : 0.94);
        rotor.userData.spin = side * (0.21 + 0.021 * i);
        g.add(rotor);
        this.wheels.push(rotor);
        const light = new T.Mesh(bulb, this.beacons);
        light.position.set(t.position.x, 58.5, -49);
        g.add(light);
      }
      if ([1, 7, 13, 18, 22, 25, 33, 38, 43, 47, 51, 56].includes(i)) {
        this.yards.push(g);
        g.add(yard.clone());
        const lift = ore.clone();
        lift.position.set(0, 25.5, -21);
        g.add(lift);
        this.lifts.push(lift);
      }
    });
  }
  update(dt: number, time: number) {
    for (const w of this.wheels) w.rotation.z += dt * w.userData.spin;
    this.lifts.forEach((lift, i) => {
      lift.position.x = Math.sin(time * 0.41 + i * 2) * 28;
    });
    this.beacons.color.setHex(time % 1.35 < 0.16 ? 0xff8152 : 0x5d1a11);
  }
}
