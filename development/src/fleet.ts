import * as T from 'three';
import { Fabrication as Forge } from './foundry';
export type Station = 'escort' | 'pump' | 'mast' | 'port' | 'starboard' | 'intake';
const iron = 0x26374a,
  plate = 0x617480,
  black = 0x101926,
  white = 0xc4d2cf,
  ochre = 0xff9a17,
  rust = 0xc6371a,
  red = 0xff3212,
  hot = 0xffdea1;
const steel = new T.MeshStandardMaterial({
  vertexColors: true,
  roughness: 0.52,
  metalness: 0.32,
  flatShading: true,
});
const light = new T.MeshBasicMaterial({ vertexColors: true, toneMapped: false });
function assembly(b: Forge, l: Forge) {
  const g = new T.Group();
  g.add(b.build(steel), l.build(light));
  g.children[1].castShadow = false;
  return g;
}
function tower(b: Forge, l: Forge, x: number, y: number, z: number, s: number) {
  for (let k = 0; k < 4; k++) {
    const w = s * (k === 3 ? 9 : 7 - k),
      h = y + s * 2.3 * k;
    b.beam(x, h, z, w, 2.4 * s, 6 * s, k === 3 ? plate : iron);
    b.beam(x, h + s, z, w + s, 0.24 * s, 7 * s, black);
    for (let j = -3; j <= 3; j++)
      l.beam(
        x + (j * w) / 8,
        h + 0.42 * s,
        z + 3.04 * s,
        w / 10,
        0.31 * s,
        0.12,
        k === 3 ? red : hot,
      );
  }
  for (const a of [-1, 0, 1]) {
    const u = x + a * 2 * s,
      h = s * (a === 0 ? 9 : 5);
    b.pipe(u, y + s * 8 + h / 2, z, 0.15 * s, h, plate);
    l.pipe(u, y + s * 8 + h, z, 0.19 * s, 0.35 * s, red);
  }
  b.beam(x, y + 13 * s, z, 6 * s, 0.45 * s, 0.65 * s, black);
  b.beam(x, y + 15 * s, z, 3 * s, 1.3 * s, 0.33 * s, white);
}
function dock() {
  const b = new Forge(),
    l = new Forge();
  for (const s of [-1, 1]) {
    const x = s * 37;
    for (const i of [-1, 1]) {
      b.pipe(x + i * 5, 10, 0, 1.8, 29, iron);
      b.pipe(x + i * 5, 7, 0, 2, 5, ochre);
      for (let k = 0; k < 4; k++) b.beam(x, 3 + k * 6, 0, 0.65, 12, 1, ochre, i * 1.04);
      b.pipe(x + i * 5, 14, 0, 2, 0.65, white);
    }
    b.beam(x, 23, 0, 24, 3.5, 15, iron);
    b.beam(x, 24.6, 0, 25, 0.5, 16, ochre);
    for (let j = -5; j <= 5; j++) {
      l.beam(x + j * 2, 23, 7.6, 1.3, 0.31, 0.12, j % 4 ? hot : red);
      b.beam(x + 2 * j, 26, 0, 1.95, 2, 6, j % 3 ? rust : white);
    }
    b.pipe(x, 32, 0, 1.3, 13, ochre);
    for (const q of [-1, 1]) b.beam(x, 36, 0, 36, 0.44, 0.65, ochre, 0.36 * s + q * 0.032);
    for (let j = -8; j < 9; j++)
      b.beam(x + j * 1.85, 36 + j * 0.7 * s, 0, 0.24, 1.4, 0.54, iron, 0.55 * (j % 2 ? 1 : -1));
    l.pipe(x + s * 16, 42, 0, 0.32, 0.66, red);
    b.pipe(x + s * 8, 34, -3, 0.68, 17, iron);
    l.pipe(x + s * 8, 43, -3, 0.55, 1.5, 0xff8129);
  }
  for (let i = -7; i <= 7; i++) {
    b.beam(i * 4, 23, 0, 0.4, 5.8, 0.65, ochre, i % 2 ? 0.8 : -0.8);
    l.beam(i * 4, 20.8, 0.5, 1.1, 0.2, 0.3, hot);
  }
  for (const h of [21, 25]) b.pipe(0, h, 0, 0.69, 62, iron, 'x');
  return assembly(b, l);
}
function hull(boss: boolean) {
  const b = new Forge(),
    l = new Forge(),
    w = boss ? 22 : 56,
    h = boss ? 14 : 6,
    d = boss ? 60 : 11;
  for (let i = 0; i < 5; i++) {
    const width = w * (0.77 + i * 0.051);
    const box = new T.BoxGeometry(width, h * 0.24, d);
    const p = box.attributes.position;
    for (let k = 0; k < p.count; k++)
      if (p.getZ(k) > 0) p.setX(k, p.getX(k) * (boss ? 0.62 : 0.86));
    b.add(box, [rust, black, iron, plate, iron][i], 0, i * h * 0.23, 0);
  }
  b.beam(0, h, 0, w, 0.54, d, white);
  for (let j = -4; j <= 4; j++) {
    b.beam(j * w * 0.084, h * 0.68, d * 0.5, w * 0.044, h * 0.52, 0.74, black, -0.24);
    l.beam(j * w * 0.084, h * 0.92, d * 0.5 + 0.4, w * 0.052, 0.19, 0.1, j % 2 ? red : hot);
  }
  tower(b, l, 0, h + 1, -d * 0.16, boss ? 2.15 : 1);
  for (let i of [-1, 1]) {
    const x = i * w * 0.3;
    for (let j = -1; j <= 1; j++) {
      b.pipe(x, h + 2, j * 2, 1.2, 5, plate);
      b.pipe(x, h + 4, j * 2, 1.26, 1, black);
    }
    if (boss) {
      b.beam(x, 17, 10, 5, 7, 12, iron);
      b.beam(x, 22, 9, 4, 4, 7, plate);
      b.beam(x, 21, 9, 4.2, 0.8, 7.2, rust);
      for (let k = 0; k < 8; k++) l.beam(x, 19, 5 + k * 3, 3, 0.15, 0.25, red);
      for (let k = 0; k < 6; k++) b.beam(x, 13, 23 + k, 1.2, 7, 0.7, k % 2 ? black : ochre);
    }
  }
  if (boss) {
    b.beam(0, 16, 22, 10, 4, 10, iron);
    for (let k = -1; k <= 1; k++) {
      b.pipe(k * 2, 17, 29, 0.74, 12, black, 'z');
      l.pipe(k * 2, 17, 35, 0.55, 0.3, red, 'z');
    }
  }
  return assembly(b, l);
}
function target(core = false) {
  const b = new Forge(),
    l = new Forge();
  if (core) {
    for (let j = 0; j < 24; j++) {
      const a = (Math.PI * j) / 12,
        x = Math.cos(a),
        y = Math.sin(a);
      b.beam(x * 4.8, y * 4.8, 0, 5, 1.18, 0.84, j % 2 ? plate : iron, a + 0.34);
      l.beam(x * 5.4, y * 5.4, 0.5, 3.4, 0.22, 0.1, red, a + 0.34);
    }
    b.pipe(0, 0, -1.2, 7.6, 1.5, black, 'z');
    for (const r of [3.5, 7.25]) l.add(new T.TorusGeometry(r, 0.22, 6, 48), red, 0, 0, 0.7);
  } else {
    b.beam(0, 0, 0, 6, 3, 2, black);
    b.beam(0, 1.55, 0, 5, 0.48, 2.4, white);
    for (let i = -3; i <= 3; i++) l.beam(i * 0.72, 0, 1.1, 0.43, 2, 0.1, red, 0.21);
  }
  l.pipe(0, 0, 0.9, core ? 2.6 : 1, 1, red, 'z');
  l.pipe(0, 0, 1.46, core ? 1.55 : 0.57, 0.12, hot, 'z');
  return assembly(b, l);
}
export class Fleet extends T.Group {
  rigs: T.Group[] = [];
  halves = [hull(true), hull(true)];
  escort = hull(false);
  guns: T.Group[] = [];
  doors: T.Group[] = [];
  bridge = new T.Group();
  mast = new T.Group();
  pumps = new T.Group();
  targets = {
    escort: target(),
    port: target(),
    starboard: target(),
    pump: target(),
    mast: target(),
    intake: target(true),
  };
  crossing = new T.Group();
  wreck = new T.Group();
  markers = new T.Group();
  salvo = new T.Group();
  guide = new T.Group();
  splash = new T.Group();
  spray = 0;
  constructor() {
    super();
    const rig = dock();
    for (let i = 0; i < 7; i++) {
      const r = rig.clone();
      this.rigs.push(r);
      this.add(r);
    }
    this.escort.scale.set(1.22, 1.32, 1.02);
    for (const h of this.halves) h.scale.set(1.21, 1.18, 1);
    this.add(
      this.escort,
      ...this.halves,
      this.bridge,
      this.mast,
      this.markers,
      this.salvo,
      this.guide,
      this.splash,
    );
    for (const side of [-1, 1]) {
      const b = new Forge(),
        l = new Forge();
      b.beam(0, 0, 0, 7, 4, 4, plate);
      b.beam(0, -1.6, 0, 8, 1.2, 5, black);
      for (const j of [-1, 1]) {
        b.pipe(j, 0, 3, 0.55, 6, iron, 'z');
        l.pipe(j, 0, 6, 0.42, 0.14, red, 'z');
      }
      const gun = assembly(b, l);
      this.add(gun);
      this.guns.push(gun);
      const d = new Forge(),
        e = new Forge();
      d.beam(0, 0, 0, 7.9, 16, 1.1, iron);
      for (let i = -4; i <= 4; i++) d.beam(0, i * 1.65, 1, 7.8, 1.26, 1, plate, 0.09 * side);
      e.beam(-3.8 * side, 0, 1.6, 0.22, 15, 0.12, red);
      const shutter = assembly(d, e);
      this.add(shutter);
      this.doors.push(shutter);
    }
    const b = new Forge(),
      l = new Forge();
    b.beam(0, 0, 0, 36, 4, 5, iron);
    for (let i = -8; i <= 8; i++) {
      b.beam(i * 2, 0, 3, 0.56, 5, 0.55, plate, 0.47);
      l.beam(i * 2, 2, 3, 1.5, 0.27, 0.34, red);
    }
    this.bridge.add(assembly(b, l));
    const truss = new Forge(),
      lights = new Forge();
    for (const k of [-1, 1]) {
      truss.pipe(0, 0, k, 1, 62, k > 0 ? ochre : iron, 'x');
      truss.beam(26 * k, 0, 0, 2, 13, 3, iron);
      for (let j = 0; j < 8; j++) truss.beam(k * 26, j * 1.6 - 5, 0, 2.4, 0.65, 3.1, ochre, 0.25);
    }
    for (let i = -9; i <= 9; i++) lights.beam(i * 3, 0, 2, 0.85, 0.31, 0.12, hot);
    this.crossing.add(assembly(truss, lights));
    this.add(this.crossing);
    this.wreck.add(this.targets.intake.clone());
    this.add(this.wreck);
    const t = new Forge(),
      f = new Forge();
    tower(t, f, 0, 1, 0, 1.5);
    this.mast.add(assembly(t, f));
    const pumps = new Forge(),
      lamps = new Forge();
    pumps.beam(0, 1, 0, 24, 4, 12, iron);
    pumps.beam(0, 3, 0, 24, 0.6, 13, ochre);
    for (let k = -2; k <= 2; k++) {
      pumps.pipe(4 * k, 5, 0, 1.8, 8, k % 2 ? rust : plate);
      pumps.pipe(4 * k, 7, 0, 1.9, 0.6, white);
      pumps.pipe(4 * k, 5.4, 4, 1.15, 8, iron, 'z');
      lamps.pipe(4 * k, 5.4, 8, 0.76, 0.2, red, 'z');
    }
    pumps.pipe(0, 9.4, 0, 1.3, 24, ochre, 'x');
    this.pumps.add(assembly(pumps, lamps));
    this.add(this.pumps);
    const markers = new Forge(),
      fire = new Forge(),
      trail = new Forge(),
      spray = new Forge();
    for (let i = -14; i <= 14; i++) {
      markers.beam(i * 2.2, 0, 0, 1.5, 0.2, 0.5, red);
      fire.beam(i * 2.2, 0, 0, 0.33, 0.44, 6, red);
      fire.beam(i * 2.2, 0, 3, 0.22, 0.32, 1, hot);
      fire.beam(i * 2.2, 3, 0, 0.29, 0.41, 4, red);
      fire.beam(i * 2.2, -3, 0, 0.29, 0.41, 4, red);
      const a = i * 2.4;
      spray.beam(
        Math.sin(a) * 2,
        1.4 + Math.cos(a),
        Math.cos(a) * 2,
        0.19,
        4 + Math.cos(a) * 2,
        0.23,
        0xb7efff,
        -Math.sin(a) * 0.68,
      );
    }
    for (let i = 0; i < 6; i++)
      for (const side of [-1, 1])
        trail.beam(side * 0.58, 0, -i * 4, 1.42, 0.13, 0.4, 0x67faff, side * 0.24);
    for (const [g, m] of [
      [this.markers, markers],
      [this.salvo, fire],
      [this.guide, trail],
      [this.splash, spray],
    ] as const)
      g.add(m.build(light));
  }
}
