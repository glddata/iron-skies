import * as T from 'three';
import type { Role } from './director';
const steel = new T.MeshStandardMaterial({ color: 0x232638, metalness: 0.73, roughness: 0.36 });
const ember = new T.MeshBasicMaterial({ color: 0xff411a }),
  gold = new T.MeshBasicMaterial({ color: 0xffcd4c });
const unit = new T.BoxGeometry(),
  rim = new T.TorusGeometry(3, 0.14, 6, 24);
const iris = new T.MeshBasicMaterial({ color: 0xed70ff });
function rail(
  group: T.Group,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  d: number,
  mat: T.Material,
) {
  const mesh = new T.Mesh(unit, mat);
  mesh.position.set(x, y, z);
  mesh.scale.set(w, h, d);
  group.add(mesh);
  return mesh;
}
export function silhouette(g: T.Group, r: Role) {
  if (r === 'swarm') {
    g.scale.multiplyScalar(0.74);
    return;
  }
  if (r === 'suppressor') {
    g.add(new T.Mesh(rim, iris));
    return;
  }
  for (const side of [-1, 1]) {
    if (r === 'lancer') rail(g, side * 1.3, 0, -2, 0.35, 0.4, 5, ember).rotation.y = -side * 0.22;
    if (r === 'artillery') {
      rail(g, side * 1.6, 1, -1, 1.15, 1, 4, steel);
      rail(g, side * 1.6, 1, -3, 0.9, 0.7, 0.15, ember);
    }
    if (r === 'bulwark') {
      rail(g, side * 1.5, 0, -1.9, 2.6, 3, 0.48, steel).rotation.y = -side * 0.4;
      rail(g, side * 1.6, 0, -2.55, 0.35, 2.5, 0.17, gold).rotation.z = side * 0.44;
    }
    if (r === 'hunter') rail(g, side * 2.2, 1, 0, 0.28, 3, 0.7, ember).rotation.z = -side * 0.48;
  }
}
export class DriveRig extends T.Group {
  arms: T.Group[] = [];
  pulse = 0;
  constructor() {
    super();
    for (const s of [-1, 1]) {
      const a = new T.Group();
      this.add(a);
      this.arms.push(a);
      for (let j = 0; j < 3; j++) {
        const x = Math.cos(j * 2.094) * 0.19,
          y = Math.sin(j * 2.094) * 0.19;
        rail(a, x, y, 0, 0.18, 0.18, 3.1, steel);
        rail(a, x, y, -1.46, 0.19, 0.19, 0.31, gold);
      }
      rail(a, 0, 0, 1.32, 0.62, 0.56, 0.23, gold);
      a.position.set(s * 2.5, 0.4, -0.6);
    }
  }
  step(dt: number, on: boolean, fire: boolean) {
    this.pulse = T.MathUtils.damp(this.pulse, +on, 10, dt);
    this.visible = this.pulse > 0.01;
    this.arms.forEach((a, i) => {
      a.rotation.z += dt * (fire ? 35 : 7);
      a.position.x = (i ? 1 : -1) * (2.3 + this.pulse * 0.92);
      a.position.y = 0.19 + this.pulse * 0.51;
      a.scale.setScalar(this.pulse);
    });
  }
}
