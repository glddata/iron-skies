import { coreWindow, departure } from './pursuit';
import * as T from 'three';
import { Fabrication } from './foundry';
import { loft } from './geometry';

const steel = 0x474e67,
  black = 0x171929,
  red = 0xc93321,
  ivory = 0xf5d9ab,
  amber = 0xff9821;
export const railX = 16.4;
export const mounts = [-71, -51, -31];
const smooth = T.MathUtils.smoothstep;
export function trainPosition(t: number) {
  // The locomotive overtakes, runs beside the jet, then pulls away to the depot.
  return (
    117 * (1 - smooth(t, 1.3, 4.95)) -
    14 * smooth(t, 14, 18) -
    10 * smooth(t, 27, 31) +
    4 * Math.sin(t * 0.52) -
    410 * smooth(t, 44, 49)
  );
}
export function batteryFor(pass: number) {
  return Math.floor(pass / 3);
}
function armour(b: Fabrication, z: number, y: number, w: number, h: number, l: number, c: number) {
  const g = loft([
    { z: -l / 2, w: w * 0.74, h: h * 0.68 },
    { z: -l * 0.32, w, h },
    { z: l * 0.4, w, h },
    { z: l * 0.5, w: w * 0.85, h: h * 0.83 },
  ]);
  g.setAttribute('uv', new T.BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
  b.add(g, c, 0, y, z);
}
function buildWagon(engine: boolean) {
  const b = new Fabrication();
  armour(b, 0, 1.6, 3.2, 1.55, 18.8, black);
  b.beam(0, 2.5, 0, 6.6, 0.43, 19.2, steel);
  b.beam(0, 1.82, 9.94, 1.66, 1.22, 1.4, black);
  for (const s of [-1, 1]) {
    b.beam(s * 3, 2.7, 0, 0.6, 0.52, 17, amber);
    for (const z of [-6, 6]) {
      b.beam(s * 2, 1, z, 1.5, 1.2, 5, black);
      for (const d of [-1.25, 1.25]) {
        b.pipe(s * 2.6, 0.88, z + d, 1.04, 0.76, steel, 'x');
        b.pipe(s * 3, 0.88, z + d, 0.55, 0.13, black, 'x');
        b.pipe(s * 3.1, 0.88, z + d, 0.25, 0.16, amber, 'x');
      }
    }
    b.pipe(s * 3.23, 1.93, 0, 0.19, 16, ivory, 'z');
    for (let j = -3; j <= 3; j++) {
      const z = j * 2.3;
      b.beam(s * 3.22, 2.68, z, 0.34, 0.94, 0.29, black);
      b.beam(s * 2.8, 3.15, z, 0.88, 0.3, 1.7, j % 2 ? red : ivory);
    }
    for (let i = 0; i < 6; i++)
      b.beam(s * (0.45 + i * 0.44), 2.9, 9.36, 0.27, 0.78, 0.13, i % 2 ? amber : black, -s * 0.4);
  }
  if (engine) {
    armour(b, -1, 4.33, 3.35, 3.1, 16, red);
    armour(b, 2, 6.5, 2.75, 1.12, 7, black);
    b.beam(0, 7.2, 2, 5.6, 0.32, 7.4, ivory);
    for (const s of [-1, 1]) {
      b.pipe(s * 1.67, 6.8, -4, 1.05, 3.5, steel);
      b.pipe(s * 1.67, 8.4, -4, 1.13, 0.6, black);
      b.pipe(s * 1.67, 7.9, -4, 1.09, 0.4, amber);
      for (let i = 0; i < 5; i++) b.beam(s * 3.19, 4, -5 + 1.4 * i, 0.3, 2.9, 0.52, black);
    }
  } else {
    b.pipe(0, 2.98, 0, 2.73, 0.83, black);
    b.pipe(0, 3.42, 0, 2.27, 0.18, steel);
    for (const s of [-1, 1]) {
      armour(b, s * 6.15, 3.28, 2.85, 1.12, 5.4, red);
      for (let i = -2; i <= 2; i++) b.beam(i * 0.82, 4, s * 6, 0.51, 0.15, 3.7, black);
      b.beam(0, 3.9, s * 8.38, 5.3, 0.2, 0.33, ivory);
    }
  }
  return b;
}
function turret() {
  const b = new Fabrication();
  b.pipe(0, -1.29, 0, 2, 0.68, steel);
  armour(b, 0, -0.17, 2.44, 2.32, 4.1, red);
  b.beam(0, 0.66, 1.54, 3.5, 0.48, 1.3, black);
  for (const s of [-1, 1]) {
    b.beam(s * 1.9, 0, 0, 0.86, 2.85, 3.57, ivory, -s * 0.2);
    b.beam(s * 1.95, 0.1, 1.83, 0.73, 1.46, 0.22, red, -s * 0.2);
    b.pipe(s * 0.92, 0, 2.4, 0.57, 3.5, black, 'z');
    b.pipe(s * 0.92, 0, 4.44, 0.33, 2.4, steel, 'z');
    b.pipe(s * 0.92, 0, 5.42, 0.49, 0.81, black, 'z');
    b.pipe(s * 0.92, 0, 5.84, 0.32, 0.08, amber, 'z');
  }
  return b;
}
export class Arsenal {
  readonly body = new T.Group();
  readonly guns: T.Group[] = [];
  readonly down = [false, false, false];
  private lamps: T.MeshBasicMaterial[] = [];
  private ruins: T.Mesh[] = [];
  private gates: T.Mesh[] = [];
  private track = new T.Group();
  private sleepers: T.InstancedMesh;
  private cursor = new T.Object3D();
  readonly heart = new T.Group();
  private cars: T.Object3D[] = [];
  private road: T.Group;
  private drive = 0;
  x = railX;
  z = 0;
  constructor(scene: T.Scene) {
    const paint = new T.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.47,
      metalness: 0.48,
      flatShading: true,
    });
    const lit = new T.MeshBasicMaterial({ vertexColors: true });
    const engine = buildWagon(true).build(paint),
      wagon = buildWagon(false).build(paint);
    const train = new T.Group(),
      signs = new Fabrication(),
      rail = new Fabrication();
    this.cars.push(engine);
    const glow = new T.MeshBasicMaterial({ color: 0xff3910 });
    const coil = new T.TorusGeometry(1.65, 0.21, 6, 18);
    for (let i = 0; i < 3; i++) {
      const ring = new T.Mesh(coil, glow);
      ring.position.z = i * 0.68;
      this.heart.add(ring);
    }
    for (const s of [-1, 1]) {
      const mast = new T.Mesh(new T.CylinderGeometry(0.17, 0.31, 4.5, 6), glow);
      mast.position.set(s * 0.88, -2.45, 0);
      this.heart.add(mast);
    }
    this.heart.add(
      new T.Mesh(new T.OctahedronGeometry(1.26), new T.MeshBasicMaterial({ color: 0xffee9c })),
    );
    engine.position.z = -91;
    train.add(engine);
    for (let i = 0; i < 6; i++) {
      const car = wagon.clone();
      car.position.z = -71 + i * 20;
      train.add(car);
      this.cars.push(car);
      for (const s of [-1, 1]) {
        signs.beam(s * 2.44, 3.33, car.position.z + 9.24, 0.67, 0.32, 0.28, 0xff4517);
        signs.beam(s * 3.33, 2.34, car.position.z, 0.12, 0.18, 15.8, 0xff8811);
      }
    }
    // Heavy freight cars carry large arrow stencils, readable from the chase view.
    for (let i = 0; i < 6; i++) {
      const z = -71 + i * 20;
      for (const s of [-1, 1]) {
        for (const d of [-1, 1]) {
          for (let j = 0; j < 2; j++) {
            const stripe = new T.BoxGeometry(2.15, 0.1, 0.42);
            stripe.rotateY(-s * 0.42);
            signs.add(stripe, ivory, s * 0.97, 4.16, z + d * 6 + j - 0.4);
          }
        }
      }
    }
    signs.beam(0, 6.51, -85.88, 3.8, 0.38, 0.42, 0xffb546);
    train.add(signs.build(lit));
    for (const s of [-1, 1]) {
      rail.beam(s * 2.36, -0.27, -179, 0.48, 0.74, 410, steel);
      rail.beam(s * 2.36, 0.12, -179, 0.29, 0.06, 410, ivory);
      rail.beam(s * 2, -0.95, -179, 1.02, 1.33, 410, black);
    }
    this.track.add(rail.build(paint));
    const sleeper = new Fabrication();
    sleeper.beam(0, -0.64, 0, 6.52, 0.4, 0.77, steel);
    for (const s of [-1, 1]) sleeper.beam(s * 2, -4, 0, 0.86, 6.5, 0.7, black);
    const geo = sleeper.build(paint).geometry;
    this.sleepers = new T.InstancedMesh(geo, paint, 140);
    this.sleepers.frustumCulled = false;
    this.sleepers.instanceMatrix.setUsage(T.DynamicDrawUsage);
    this.track.add(this.sleepers);
    const pod = turret().build(paint);
    const vent = new T.BoxGeometry(2.5, 0.42, 0.15);
    const debris = new Fabrication();
    debris.pipe(0, 3.72, 0, 1.72, 0.57, black);
    for (let j = -2; j <= 2; j++)
      debris.beam(j * 0.6, 4.1, j % 2, 0.34, 1.3, 0.42, steel, j * 0.45);
    const scorched = debris.build(paint);
    const cover = new Fabrication();
    armour(cover, 0, 4.03, 2.48, 1.34, 5.4, steel);
    cover.beam(0, 4.91, 0, 0.53, 0.12, 4.78, amber);
    const lid = cover.build(paint);
    for (const z of mounts) {
      const gun = new T.Group(),
        lamp = new T.MeshBasicMaterial({ color: 0xff1638 });
      const eye = new T.Mesh(vent, lamp);
      eye.position.set(0, 0.69, 2.23);
      for (const s of [-1, 1]) {
        const strip = new T.Mesh(vent, lamp);
        strip.position.set(s * 1.82, 1.54, 0.18);
        strip.rotation.y = Math.PI / 2;
        gun.add(strip);
      }
      gun.add(pod.clone(), eye);
      this.guns.push(gun);
      this.lamps.push(lamp);
      const ruin = scorched.clone(),
        gate = lid.clone();
      ruin.position.z = gate.position.z = z;
      train.add(ruin, gate);
      this.ruins.push(ruin);
      this.gates.push(gate);
    }
    this.road = train;
    this.body.add(train, this.track);
    scene.add(this.body);
    this.reset();
  }
  reset() {
    this.body.visible = false;
    this.drive = 0;
    this.heart.removeFromParent();
    for (const c of this.cars) {
      c.rotation.set(0, 0, 0);
      c.position.x = c.position.y = 0;
    }
    for (const c of this.road.children) c.visible = true;
    for (let i = 0; i < 3; i++) {
      this.down[i] = false;
      this.ruins[i].visible = false;
      this.gates[i].visible = true;
      this.guns[i].removeFromParent();
    }
  }
  deploy(i: number) {
    this.gates[i].visible = false;
    this.position(i);
    return this.guns[i];
  }
  stow(i: number) {
    this.gates[i].visible = true;
  }
  destroy(i: number) {
    this.down[i] = true;
    this.ruins[i].visible = true;
  }
  get destroyed() {
    return Number(this.down[0]) + Number(this.down[1]) + Number(this.down[2]);
  }
  position(i: number) {
    this.guns[i].position.set(this.x, 5.07, this.z + mounts[i]);
  }
  aim(i: number, x: number, y: number, charge: number) {
    this.position(i);
    const g = this.guns[i];
    g.rotation.y = Math.atan2(x - this.x, -g.position.z);
    g.rotation.x = -Math.atan2(y - g.position.y, -g.position.z);
    this.lamps[i].color.setRGB(2 + charge * 6, 0.012 + charge * 0.7, 0.046);
  }
  enginePoint(out: T.Vector3) {
    return out.copy(this.cars[0].position).add(this.road.position).add(this.body.position);
  }
  advance(t: number, dt: number, speed: number, side: number, approach = 0, wreck = -1) {
    this.x = side * railX;
    this.z = trainPosition(t);
    if (approach > 0)
      this.z =
        trainPosition(44) +
        62 * smooth(approach, 0, 1.55) -
        380 * smooth(approach, coreWindow, departure);
    if (wreck >= 0) {
      this.z += 148 * smooth(wreck, 0, 3.6);
      // The locomotive tears off the rails and somersaults across the flight path.
      const arc = smooth(wreck, 0.16, 2.96);
      const engine = this.cars[0];
      engine.position.x = -side * 29 * arc;
      engine.position.y = 22 * Math.sin(arc * Math.PI);
      engine.rotation.set(3.7 * arc, side * 1.6 * arc, side * 4.8 * arc);
      for (let i = 1; i < this.cars.length; i++) {
        const car = this.cars[i],
          u = smooth(wreck - i * 0.22, 0, 1.4);
        car.rotation.z = side * (i % 2 ? 1 : -1) * u * 1.42;
        car.rotation.y = side * u * 0.55;
        car.position.x = side * u * (i % 2 ? 4 : -5);
        car.position.y = u * 3;
      }
      for (const part of this.road.children) if (!this.cars.includes(part)) part.visible = false;
    }
    this.body.visible = t < 49;
    this.body.position.x = this.x;
    this.road.position.z = this.z;
    this.track.position.y = -7 * (1 - smooth(t, 0, 0.7)) - 7 * smooth(t, 47, 49);
    this.drive = (this.drive + speed * dt) % 3;
    for (let i = 0; i < 140; i++) {
      this.cursor.position.set(0, 0, 21 - i * 3 + this.drive);
      this.cursor.updateMatrix();
      this.sleepers.setMatrixAt(i, this.cursor.matrix);
    }
    this.sleepers.instanceMatrix.needsUpdate = true;
  }
}
