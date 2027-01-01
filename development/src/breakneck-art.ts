import * as T from 'three';
import { Fabrication } from './foundry';
import { Breakneck, GATES, gateLayout, COURSE_SCALE, BARRIERS, barrierLayout } from './breakneck';

const metal = new T.MeshStandardMaterial({
  vertexColors: true,
  roughness: 0.48,
  metalness: 0.55,
  flatShading: true,
});
const luminous = new T.MeshBasicMaterial({ vertexColors: true, toneMapped: false });
const cyan = 0x5ff7ff,
  gold = 0xffb94a,
  white = 0xfaf5e8,
  dark = 0x172b41,
  steel = 0x718498,
  rust = 0xa74926;
const glass = new T.MeshStandardMaterial({ color: 0x0b283d, roughness: 0.22, metalness: 0.75 });
function group(b: Fabrication, l: Fabrication) {
  const g = new T.Group();
  g.add(b.build(metal), l.build(luminous));
  return g;
}
function shape(width: number, height: number, depth: number, taper: number) {
  const g = new T.BoxGeometry(width, height, depth);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const z = p.getZ(i);
    if (z < 0) {
      p.setX(i, p.getX(i) * taper);
      p.setY(i, p.getY(i) * 0.67);
    }
  }
  g.computeVertexNormals();
  return g;
}
function frame(rx: number, ry: number, color: number) {
  const b = new Fabrication(),
    l = new Fabrication();
  // Eight angled corners, metal shoulder panels, inward-facing runway lights.
  const verts = [
    [-rx, -ry * 0.62],
    [-rx * 0.78, -ry],
    [rx * 0.78, -ry],
    [rx, -ry * 0.62],
    [rx, ry * 0.62],
    [rx * 0.78, ry],
    [-rx * 0.78, ry],
    [-rx, ry * 0.62],
  ];
  for (let i = 0; i < 8; i++) {
    const a = verts[i],
      c = verts[(i + 1) % 8],
      dx = c[0] - a[0],
      dy = c[1] - a[1],
      x = (a[0] + c[0]) / 2,
      y = (a[1] + c[1]) / 2,
      angle = Math.atan2(dy, dx),
      len = Math.hypot(dx, dy);
    b.beam(x, y, 0, len + 0.15, 0.98, 1.65, dark, angle);
    l.beam(x, y, 0.86, len + 0.12, 0.46, 0.13, color, angle);
    for (let k = 0; k < 3; k++)
      l.beam(
        a[0] + (dx * (k + 0.5)) / 3,
        a[1] + (dy * (k + 0.5)) / 3,
        1.04,
        0.43,
        0.52,
        0.11,
        white,
        angle,
      );
  }
  return group(b, l);
}
// Reusable armoured shutters with red warning stripes and cyan aperture edges.
function shutter() {
  const b = new Fabrication(),
    l = new Fabrication();
  b.beam(0, 0, 0, 1, 19, 2.8, 0x253847);
  b.beam(0, 8.8, 0.8, 1, 0.85, 1.4, 0x495967);
  b.beam(0, -8.8, 0.8, 1, 0.85, 1.4, 0x495967);
  for (let i = 0; i < 5; i++) {
    const y = -7 + 3.5 * i;
    b.beam(0, y, 1.3, 0.94, 2.9, 0.6, i % 2 ? 0x34485b : 0x20303c);
    l.beam(0, y + 0.8, 1.66, 0.9, 0.14, 0.08, 0xff3b25);
  }
  for (let i = 0; i < 7; i++) {
    const x = -0.42 + i * 0.14;
    l.beam(x, 7, 1.75, 0.065, 0.65, 0.09, 0xffa747, -0.4);
    l.beam(x, -7, 1.75, 0.065, 0.65, 0.09, 0xffa747, -0.4);
  }
  return group(b, l);
}
function carrier() {
  const b = new Fabrication(),
    l = new Fabrication();
  b.add(shape(23, 5, 52, 0.35), steel, 0, 0, -6);
  b.add(shape(15, 6, 43, 0.52), dark, 0, 3, -5);
  b.add(shape(23, 0.65, 46, 0.45), 0xb0afb0, 0, 6, -5);
  b.beam(0, 6.7, -4, 4, 0.9, 27, rust);
  for (const s of [-1, 1]) {
    b.add(shape(10, 5, 35, 0.58), dark, s * 13, 1, -2);
    b.add(shape(12, 1.3, 29, 0.42), steel, s * 16, 4, -6);
    b.add(shape(10, 2.2, 24, 0.47), 0x415569, s * 18, -0.4, -7);
    b.add(shape(2, 9, 11, 0.6), rust, s * 16, 7, 7, s * 0.18);
    for (let k = 0; k < 5; k++) {
      b.beam(s * 12.2, 2.4, 12 - k * 4, 1.2, 1.6, 2.5, 0x253c4a);
      l.beam(s * 12.9, 2.4, 12 - k * 4, 0.12, 0.5, 1.6, k === 0 ? gold : 0xafdeed);
    }
    for (const x of [s * 11, s * 16]) {
      b.pipe(x, 0.5, 16.5, 2.8, 5, 0x4b5b65, 'z');
      b.pipe(x, 0.5, 19, 2.35, 1.1, 0x121824, 'z');
      l.pipe(x, 0.5, 19.7, 1.78, 0.32, gold, 'z');
      l.pipe(x, 0.5, 19.9, 1.15, 0.34, white, 'z');
      for (let a = 0; a < 8; a++) {
        const r = (a * Math.PI) / 4;
        b.beam(x + Math.cos(r) * 2.46, 0.5 + Math.sin(r) * 2.46, 18.9, 0.7, 0.46, 1.8, steel, r);
      }
    }
    for (let k = 0; k < 6; k++)
      l.beam(s * (3 + k * 2.6), 5.7, 17, 0.55, 0.24, 0.22, k === 5 ? 0xff3519 : white);
  }
  b.beam(0, -2.8, 4, 12, 1.35, 22, 0x101824);
  b.beam(0, -3.65, 8, 9, 0.35, 13, 0x495764);
  for (let j = 0; j < 5; j++) b.beam(0, -4, 3 + j * 2.2, 9, 0.22, 0.58, rust);
  b.add(shape(5, 2.8, 13, 0.7), 0x233d54, 0, 8.5, -10);
  l.beam(0, 9.2, -4, 4.3, 0.7, 0.15, 0xa5faff);
  const g = group(b, l);
  const canopy = new T.Mesh(new T.BoxGeometry(4.2, 1.5, 5), glass);
  canopy.position.set(0, 9.1, -10);
  g.add(canopy);
  const vents = new T.Group();
  for (const s of [-1, 1])
    for (const x of [11, 16]) {
      const jet = new T.Mesh(
        new T.ConeGeometry(1.6, 18, 8, 1, true),
        new T.MeshBasicMaterial({
          color: 0xffab45,
          transparent: true,
          opacity: 0.29,
          blending: T.AdditiveBlending,
          depthWrite: false,
          side: T.DoubleSide,
          toneMapped: false,
        }),
      );
      jet.rotation.x = Math.PI / 2;
      jet.position.set(s * x, 0.5, 28);
      vents.add(jet);
    }
  g.add(vents);
  const tailLights = new T.Group();
  for (const side of [-1, 1]) {
    const lamp = new T.Mesh(
      new T.SphereGeometry(1.4, 12, 6),
      new T.MeshBasicMaterial({ color: 0xff4433, toneMapped: false }),
    );
    lamp.position.set(side * 7, -2.2, 18.7);
    tailLights.add(lamp);
  }
  g.add(tailLights);
  return { g, vents, tailLights };
}
export class BreakneckArt {
  root = new T.Group();
  ship = carrier();
  gates = [frame(8, 4.2, cyan), frame(6.5, 3.4, gold)];
  tagRing = frame(6.5, 3.6, cyan);
  bulkhead = new T.Group();
  panels = [shutter(), shutter()];
  aperture = [
    new T.Mesh(
      new T.BoxGeometry(0.38, 19, 3.2),
      new T.MeshBasicMaterial({ color: cyan, toneMapped: false }),
    ),
    new T.Mesh(
      new T.BoxGeometry(0.38, 19, 3.2),
      new T.MeshBasicMaterial({ color: cyan, toneMapped: false }),
    ),
  ];
  nearLights: T.InstancedMesh;
  clouds: T.InstancedMesh;
  private matrix = new T.Matrix4();
  private dummy = new T.Object3D();
  constructor(scene: T.Scene) {
    this.bulkhead.add(...this.panels, ...this.aperture);
    this.bulkhead.visible = false;
    this.root.add(this.ship.g, ...this.gates, this.tagRing, this.bulkhead);
    // Fast foreground "slipstream" beacons; instanced, no new meshes during play.
    this.nearLights = new T.InstancedMesh(
      new T.BoxGeometry(0.1, 0.1, 8),
      new T.MeshBasicMaterial({
        color: 0xa7e9ff,
        transparent: true,
        opacity: 0.44,
        depthWrite: false,
        blending: T.AdditiveBlending,
      }),
      56,
    );
    this.nearLights.frustumCulled = false;
    this.root.add(this.nearLights);
    // Low-poly silver cloud banks well below and outside the flight corridor.
    const cmat = new T.MeshStandardMaterial({
      color: 0x8394ac,
      roughness: 1,
      flatShading: true,
      transparent: true,
      opacity: 0.62,
      depthWrite: false,
    });
    this.clouds = new T.InstancedMesh(new T.IcosahedronGeometry(1, 1), cmat, 38);
    this.clouds.frustumCulled = false;
    this.root.add(this.clouds);
    scene.add(this.root);
    this.root.visible = false;
  }
  update(c: Breakneck, clock: number, dt: number) {
    this.root.visible = true;
    const ship = this.ship.g;
    // Compress only the far distance visually so the carrier remains legible in fog.
    const gap = Math.max(34, c.gap < 250 ? c.gap : 250 + Math.sqrt((c.gap - 250) * 36));
    ship.position.set(
      Math.sin(c.time * 0.29) * Math.min(7, gap * 0.025),
      24 + Math.sin(c.time * 0.48) * 1.3,
      -gap - 19,
    );
    if (c.tagged) {
      ship.position.z = -44 + Math.min(2.8, c.escapeAge) * 15;
      ship.position.y = 24 + c.escapeAge * 2.5;
    }
    ship.rotation.z = Math.sin(c.time * 0.45) * (c.intercept ? 0.09 : 0.035);
    this.ship.vents.children.forEach((o, i) => {
      const flame = c.surging
        ? 2.5
        : c.charging
          ? 1.6
          : c.intercept
            ? 0.43 + 0.3 * Math.sin(clock * 11 + i)
            : 0.95;
      o.scale.set(
        1 + 0.08 * Math.sin(clock * 13 + i),
        Math.max(0.14, flame + 0.12 * Math.sin(clock * 21 + i)),
        1,
      );
      (o as T.Mesh).material instanceof T.MeshBasicMaterial &&
        ((o as T.Mesh<T.BufferGeometry, T.MeshBasicMaterial>).material.opacity = c.surging
          ? 0.68
          : c.intercept
            ? 0.16
            : 0.33);
    });
    this.ship.tailLights.visible = c.tailWarning && Math.sin(clock * 21) > -0.25;
    const barrierDistance = (BARRIERS[c.barrierIndex] ?? 99999) - c.distance;
    this.bulkhead.visible = !c.tagged && barrierDistance < 245 && barrierDistance >= 0;
    if (this.bulkhead.visible) {
      const b = barrierLayout(c.barrierIndex, c.time, c.difficulty),
        left = b.x - b.half,
        right = b.x + b.half;
      this.bulkhead.position.set(0, 9, -barrierDistance);
      this.panels[0].position.x = (-29 + left) / 2;
      this.panels[0].scale.x = left + 29;
      this.panels[1].position.x = (29 + right) / 2;
      this.panels[1].scale.x = 29 - right;
      this.aperture[0].position.x = left;
      this.aperture[1].position.x = right;
    }
    const next = c.gateIndex < GATES.length ? GATES[c.gateIndex] - c.distance : 9999;
    const layout = gateLayout(c.gateIndex);
    for (const [i, name] of ['safe', 'hot'].entries()) {
      const p = layout[name as 'safe' | 'hot'],
        g = this.gates[i];
      g.visible = !c.tagged && next < 240;
      g.position.set(p.x, p.y, -next);
    }
    this.tagRing.visible = c.ready && !c.tagged;
    this.tagRing.position.set(0, 7, -Math.max(8, Math.min(48, c.gap - 18)));
    this.tagRing.scale.setScalar(1 + Math.sin(clock * 5) * 0.025);
    this.nearLights.visible = c.speed > 65;
    const d = this.dummy;
    for (let i = 0; i < this.nearLights.count; i++) {
      const s = i % 2 ? 1 : -1;
      const z = -(((i * 21 + c.distance * -1.45) % 230) + 230) % 230;
      d.position.set(s * (23 + (i % 7) * 4.2), 2 + ((i * 13) % 20), z);
      d.scale.set(1, 1, Math.max(0.55, (c.speed - 50) / 22));
      d.rotation.set(0, 0, 0);
      d.updateMatrix();
      this.nearLights.setMatrixAt(i, d.matrix);
    }
    this.nearLights.instanceMatrix.needsUpdate = true;
    this.clouds.visible = c.distance > 3100 * COURSE_SCALE;
    for (let i = 0; i < this.clouds.count; i++) {
      const side = i % 2 ? 1 : -1;
      const z = -(((i * 45 - c.distance * 0.67) % 840) + 840) % 840;
      d.position.set(side * (57 + (i % 5) * 14), -15 + (i % 4) * 7, z);
      d.rotation.set(0, i * 0.9, 0.15);
      d.scale.set(28 + (i % 3) * 12, 7 + (i % 5) * 3, 35 + (i % 4) * 10);
      d.updateMatrix();
      this.clouds.setMatrixAt(i, d.matrix);
    }
    this.clouds.instanceMatrix.needsUpdate = true;
  }
  hide() {
    this.root.visible = false;
  }
}
