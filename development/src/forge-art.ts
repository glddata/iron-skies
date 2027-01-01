import * as T from 'three';

type Wake = { x: number; y: number; z: number; kind: number };
type Arm = { pivot: T.Group; drum: T.Group; mode: T.Mesh; tip: T.Mesh; sign: number };
const CYAN = 0x42f5ff,
  AMBER = 0xffa335;
const lit = (color: number) =>
  new T.MeshBasicMaterial({ color, toneMapped: false, side: T.DoubleSide });
function armour(points: number[][], depth: number) {
  const path = new T.Shape();
  points.forEach(([x, y], i) => (i ? path.lineTo(x, y) : path.moveTo(x, y)));
  path.closePath();
  return new T.ExtrudeGeometry(path, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.025,
    bevelSize: 0.025,
    bevelSegments: 1,
    steps: 1,
  });
}
// Open centres leave the enemy flight path readable. The same glyphs sit on the drum faces.
function glyph(drill: boolean) {
  const verts: number[] = [],
    idx: number[] = [];
  function strip(a: number, r: number, w: number, z: number, join: boolean) {
    const i = verts.length / 3;
    for (const d of [r - w, r + w]) verts.push(d * Math.cos(a), d * Math.sin(a), z);
    if (join) idx.push(i - 2, i - 1, i, i, i - 1, i + 1);
  }
  for (let k = 0; k < (drill ? 3 : 2); k++) {
    const base = (k * 2 * Math.PI) / (drill ? 3 : 2);
    if (drill) {
      for (let j = 0; j <= 20; j++) {
        const t = j / 20;
        strip(base + t * 1.82, 1.05 - 0.25 * t, 0.015 + 0.084 * t, 0, j > 0);
      }
    } else {
      for (const r of [0.77, 1.04]) {
        strip(base - 0.81, r, 0.026, 0, false);
        strip(base, r * 0.78, 0.085, 0, true);
        strip(base + 0.81, r, 0.026, 0, true);
      }
    }
  }
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(verts, 3));
  g.setIndex(idx);
  return g;
}
export class ForgeArt {
  private arms: Arm[] = [];
  private split = glyph(false);
  private drill = glyph(true);
  private splitMat = lit(CYAN);
  private drillMat = lit(AMBER);
  private idle = lit(0x526778);
  private wakes: T.Mesh[] = [];
  private clock = 0;
  private open = 0;
  private spin = 0;
  constructor(
    scene: T.Scene,
    private player: T.Group,
  ) {
    const carbon = new T.MeshStandardMaterial({
      color: 0x24354a,
      metalness: 0.51,
      roughness: 0.39,
      flatShading: true,
    });
    const silver = new T.MeshStandardMaterial({
      color: 0xc2d4dd,
      metalness: 0.42,
      roughness: 0.36,
      flatShading: true,
    });
    const jaw = armour(
      [
        [0, 0],
        [0.3, -0.09],
        [1.23, 0.04],
        [1.52, 0.36],
        [1.07, 0.31],
        [0.7, 0.21],
        [0.16, 0.28],
      ],
      0.42,
    );
    const edge = armour(
      [
        [0.51, 0.15],
        [1.16, 0.12],
        [1.39, 0.29],
        [1.06, 0.23],
        [0.71, 0.23],
      ],
      0.04,
    );
    const body = new T.CylinderGeometry(0.36, 0.4, 0.9, 10),
      hub = new T.CylinderGeometry(0.29, 0.29, 0.08, 10);
    const lug = new T.BoxGeometry(0.1, 0.08, 0.58);
    for (const sign of [-1, 1]) {
      const mount = new T.Group();
      mount.name = 'forge-wing-' + sign;
      mount.position.set(sign * 2.03, 0.43, 1.24);
      mount.scale.x = sign;
      player.add(mount);
      const pivot = new T.Group();
      mount.add(pivot);
      const plate = new T.Mesh(jaw, silver);
      pivot.add(plate);
      const tip = new T.Mesh(edge, this.idle);
      tip.position.z = 0.46;
      pivot.add(tip);
      const drum = new T.Group();
      drum.position.z = 0.26;
      mount.add(drum);
      const core = new T.Mesh(body, carbon);
      core.rotation.x = Math.PI / 2;
      drum.add(core);
      const cap = new T.Mesh(hub, carbon);
      cap.rotation.x = Math.PI / 2;
      cap.position.z = 0.48;
      drum.add(cap);
      for (let i = 0; i < 6; i++) {
        const tooth = new T.Mesh(lug, silver),
          angle = (i * Math.PI) / 3;
        tooth.position.set(0.36 * Math.cos(angle), 0.36 * Math.sin(angle), 0.15);
        tooth.rotation.z = angle;
        drum.add(tooth);
      }
      const mode = new T.Mesh(this.split, this.splitMat);
      mode.position.z = 0.81;
      mode.scale.setScalar(0.28);
      mount.add(mode);
      this.arms.push({ pivot, drum, tip, mode, sign });
    }
    for (let i = 0; i < 12; i++) {
      const mesh = new T.Mesh(this.split, this.splitMat);
      mesh.visible = false;
      mesh.name = 'slipstream-' + i;
      scene.add(mesh);
      this.wakes.push(mesh);
    }
  }
  update(
    dt: number,
    boosting: boolean,
    stored: number,
    loaded: number,
    missiles: number,
    flash: number,
    wakes: readonly Wake[],
  ) {
    this.clock += dt;
    const type = stored || loaded,
      active = type === 2 ? this.drillMat : this.splitMat;
    const kick = Math.min(1, Math.max(0, flash) * 4);
    this.open = T.MathUtils.lerp(
      this.open,
      (boosting ? 0.91 : stored ? 0.63 : loaded ? 0.29 : 0.03) + kick * 0.19,
      1 - Math.exp(-dt * 15),
    );
    this.spin += dt * (boosting ? 9 : stored ? 3 : missiles ? 0.45 : 0) + dt * kick * 15;
    for (const a of this.arms) {
      a.pivot.rotation.z = this.open;
      a.pivot.rotation.y = -0.43 * this.open;
      a.drum.rotation.z = this.spin;
      a.drum.position.z = 0.26 + 0.13 * kick;
      a.mode.visible = !!type;
      a.mode.material = active;
      a.mode.geometry = type === 2 ? this.drill : this.split;
      a.mode.rotation.z = type === 2 ? this.spin : 0;
      a.tip.material = type ? active : boosting ? this.splitMat : this.idle;
      a.tip.scale.y = 1 + 0.27 * kick;
    }
    for (let i = 0; i < this.wakes.length; i++) {
      const mesh = this.wakes[i],
        w = wakes[i];
      mesh.visible = !!(this.player.visible && w && w.z < 6 && w.kind);
      if (!mesh.visible) continue;
      const drill = w.kind === 2;
      mesh.material = drill ? this.drillMat : this.splitMat;
      mesh.geometry = drill ? this.drill : this.split;
      mesh.position.set(w.x, w.y, w.z);
      mesh.rotation.z = drill ? this.clock * 2.25 : 0;
      mesh.scale.setScalar(3.05 + 0.12 * Math.sin(this.clock * 6 + i));
    }
  }
}
