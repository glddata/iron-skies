import * as T from 'three';
import type { Sweep } from './sweep';
const light = (color: number, opacity = 1) =>
  new T.MeshBasicMaterial({
    color,
    transparent: true,
    opacity,
    depthWrite: false,
    fog: false,
    blending: T.AdditiveBlending,
  });
export class WardenArt {
  private root = new T.Group();
  private emitter = new T.Group();
  private beam = new T.Group();
  private lane = new T.Group();
  private target = new T.Vector3();
  private axis = new T.Vector3(0, 1, 0);
  private ring = new T.Mesh(new T.TorusGeometry(1, 0.078, 5, 40), light(0xff822e));
  private core = new T.Mesh(new T.IcosahedronGeometry(1, 1), light(0xffebba));
  private halo = new T.Mesh(new T.SphereGeometry(1, 14, 10), light(0xff2206, 0.22));
  private ticks = new T.Group();
  constructor(scene: T.Scene) {
    this.root.add(this.emitter, this.lane, this.beam);
    this.emitter.add(this.ring, this.core, this.halo, this.ticks);
    const spoke = new T.BoxGeometry(0.28, 2.4, 0.14),
      flare = light(0xff6324);
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI) / 6,
        m = new T.Mesh(spoke, flare);
      m.position.set(3 * Math.sin(a), 3 * Math.cos(a), 0);
      m.rotation.z = -a;
      this.ticks.add(m);
    }
    for (const [r, c, o] of [
      [0.44, 0xfff7cb, 1],
      [0.92, 0xff280a, 0.85],
      [1.65, 0xff1d01, 0.21],
    ]) {
      const g = new T.CylinderGeometry(r, r, 1, 8);
      g.translate(0, 0.5, 0);
      const mesh = new T.Mesh(g, light(c, o));
      mesh.frustumCulled = false;
      this.beam.add(mesh);
    }
    // Mark the altitude of the cut just ahead of the player's wings.
    const dash = new T.BoxGeometry(1.28, 0.105, 0.08);
    const danger = new T.MeshBasicMaterial({
      color: 0xff3921,
      transparent: true,
      opacity: 0.88,
      fog: false,
    });
    for (let i = -14; i <= 14; i++) {
      const m = new T.Mesh(dash, danger);
      m.position.x = i * 2;
      this.lane.add(m);
    }
    scene.add(this.root);
    this.hide();
  }
  hide() {
    this.root.visible = false;
  }
  update(s: Sweep, boss: T.Vector3, time: number) {
    this.root.visible = s.charging || s.firing;
    if (!this.root.visible) return;
    const power = s.intensity;
    this.lane.position.set(0, s.height, -1);
    this.emitter.position.copy(boss);
    this.emitter.position.z += 7;
    this.core.scale.setScalar(0.7 + power * 2.25);
    this.halo.scale.setScalar(2.6 + power * 3.8 + 0.26 * Math.sin(time * 21));
    this.ring.scale.setScalar(14 - 10 * power);
    this.ticks.scale.setScalar(3.9 - 2.45 * power);
    this.ticks.rotation.z = time * 3;
    this.beam.visible = s.firing;
    if (!s.firing) return;
    this.beam.position.copy(this.emitter.position);
    this.target.set(s.x, s.height, 0).sub(this.beam.position);
    this.beam.scale.y = this.target.length() + 5;
    this.beam.quaternion.setFromUnitVectors(this.axis, this.target.normalize());
  }
}
