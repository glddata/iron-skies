import * as T from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { floorAt } from './canyon-profile';
import type { CraftFactory } from './assets';
import type { Aftermath } from './aftermath';
import type { BurstPool } from './visuals';

// Bake the actual starboard, central and port assemblies once per airframe.
// The original enemy can be removed immediately without losing its silhouette.
function fracture(template: T.Group) {
  template.rotation.set(0, 0, 0);
  template.scale.setScalar(1);
  template.updateMatrixWorld();
  const groups: T.BufferGeometry[][] = [[], [], []];
  const centre = new T.Vector3();
  template.traverse((o) => {
    if (!(o instanceof T.Mesh)) return;
    const g: T.BufferGeometry = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone();
    g.applyMatrix4(o.matrixWorld);
    for (const k of Object.keys(g.attributes))
      if (k !== 'position' && k !== 'normal') g.deleteAttribute(k);
    if (!g.attributes.normal) g.computeVertexNormals();
    g.computeBoundingBox();
    g.boundingBox!.getCenter(centre);
    groups[centre.x < -0.75 ? 0 : centre.x > 0.75 ? 2 : 1].push(g);
  });
  return groups.map((parts) => {
    const geometry = mergeGeometries(parts);
    for (const part of parts) part.dispose();
    geometry.computeBoundingBox();
    const offset = geometry.boundingBox!.getCenter(new T.Vector3());
    geometry.translate(-offset.x, -offset.y, -offset.z);
    return { geometry, offset };
  });
}

export class Wreckage {
  private pieces;
  private slots;
  private cursor = 0;
  private axis = new T.Vector3();
  constructor(
    scene: T.Scene,
    crafts: CraftFactory,
    private smoke: Aftermath,
    private fx: BurstPool,
  ) {
    this.pieces = [0, 1, 2].map((k) => fracture(crafts.enemy(k)));
    const metal = new T.MeshStandardMaterial({
      color: 0x662f38,
      metalness: 0.48,
      roughness: 0.54,
      flatShading: true,
    });
    this.slots = Array.from({ length: 30 }, () => {
      const mesh = new T.Mesh(this.pieces[0][0].geometry, metal);
      mesh.visible = false;
      scene.add(mesh);
      return {
        mesh,
        v: new T.Vector3(),
        spin: new T.Vector3(),
        age: 0,
        delay: 0,
        kind: 0,
        side: 0,
        landed: false,
        trail: 0,
      };
    });
  }
  reset() {
    for (const s of this.slots) s.mesh.visible = false;
    this.cursor = 0;
  }
  split(obj: T.Group, kind: number, ram: boolean) {
    obj.updateWorldMatrix(true, false);
    for (let i = 0; i < 3; i++) {
      const part = this.pieces[kind][i],
        s = this.slots[this.cursor++ % this.slots.length],
        side = i - 1;
      const m = s.mesh;
      m.visible = true;
      m.geometry = part.geometry;
      m.position.copy(part.offset).applyMatrix4(obj.matrixWorld);
      m.quaternion.copy(obj.quaternion);
      m.scale.copy(obj.scale);
      s.age = s.trail = 0;
      s.kind = kind;
      s.side = side;
      s.landed = false;
      s.delay = kind === 2 ? 0.12 + i * 0.155 : kind === 1 ? 0.09 + i * 0.105 : 0.08 + i * 0.045;
      this.axis.set(side, 0, 0).applyQuaternion(obj.quaternion);
      s.v.set(
        this.axis.x * (ram ? 29 : kind === 2 ? 17 : 11),
        side ? 5 + side * 3 : -2,
        side ? 3 : 7,
      );
      s.spin
        .set(side * 2.3 + 0.7, side * 0.85, side * 4.6 + 0.54)
        .multiplyScalar(kind === 2 ? 0.48 : 1);
    }
  }
  update(
    dt: number,
    speed: number,
    travel: number,
    onBlast: (p: T.Vector3, boss: boolean) => void,
  ) {
    for (const s of this.slots) {
      const m = s.mesh;
      if (!m.visible) continue;
      const p = m.position;
      s.age += dt;
      s.trail -= dt;
      p.z += speed * dt;
      if (p.z > 9 || s.age > 4) {
        m.visible = false;
        continue;
      }
      if (!s.landed) {
        s.v.y -= 19 * dt;
        p.addScaledVector(s.v, dt);
        m.rotation.x += s.spin.x * dt;
        m.rotation.y += s.spin.y * dt;
        m.rotation.z += s.spin.z * dt;
        if (p.y < 2) {
          const bed = floorAt(travel - p.z, p.x);
          if (p.y < bed + 0.32) {
            s.landed = true;
            p.y = bed + 0.32;
            m.rotation.x = m.rotation.z = 0;
            this.fx.burst(p, 10);
            this.smoke.burn(p, 1.3, true);
          }
        }
      }
      if (s.age >= s.delay && s.age - dt < s.delay && (s.kind > 0 || !s.side)) {
        this.fx.burst(p, s.kind === 2 ? 24 : 12, s.kind === 2);
        this.smoke.burn(p, 1 + s.kind, true);
        if (!s.side || s.kind === 2) onBlast(p, s.kind === 2);
      }
      if (s.trail <= 0) {
        this.smoke.burn(p, s.kind === 2 ? 2.2 : s.side ? 0.72 : 1.1, false);
        s.trail = s.landed ? 0.105 : 0.062;
      }
      if (s.age > 3.4) m.scale.multiplyScalar(Math.exp(-dt * 6));
    }
  }
}
