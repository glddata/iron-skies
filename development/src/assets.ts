import { falcon } from './falcon';
import { loft, plate, shape, piece } from './geometry';
import * as T from 'three';
import type { Materials } from './materials';
function nozzle(
  parent: T.Object3D,
  m: Materials,
  x: number,
  y: number,
  z: number,
  scale: number,
  hostile = false,
) {
  const group = new T.Group();
  group.name = 'nozzle' + Math.sign(x);
  group.position.set(x, y, z);
  group.scale.setScalar(scale);
  parent.add(group);
  // A hollow, stepped lathed ring, with dark recessed throat and an inset engine core.
  const ringGeo = new T.LatheGeometry(
    [
      new T.Vector2(0.51, -0.48),
      new T.Vector2(0.58, -0.28),
      new T.Vector2(0.57, 0.28),
      new T.Vector2(0.49, 0.45),
      new T.Vector2(0.38, 0.45),
      new T.Vector2(0.38, 0.26),
      new T.Vector2(0.44, -0.22),
      new T.Vector2(0.42, -0.48),
      new T.Vector2(0.51, -0.48),
    ],
    10,
  );
  const rim = piece(group, ringGeo, m.nozzle);
  rim.rotation.x = Math.PI / 2;
  const throat = piece(group, new T.CylinderGeometry(0.37, 0.37, 0.045, 10), m.recess, 0, 0, -0.21);
  throat.rotation.x = Math.PI / 2;
  const disc = piece(
    group,
    new T.CylinderGeometry(0.25, 0.25, 0.06, 10),
    hostile ? m.crimson : m.engine,
    0,
    0,
    -0.12,
  );
  disc.rotation.x = Math.PI / 2;
  const inner = piece(
    group,
    new T.TorusGeometry(0.32, 0.026, 4, 10),
    hostile ? m.crimson : m.cyan,
    0,
    0,
    0.12,
  );
  inner.name = hostile ? 'weak-point' : 'engine-ring';
  // Mechanical nozzle petals break up the rear silhouette.
  const petal = new T.BoxGeometry(0.297, 0.059, 0.52);
  for (let j = 0; j < 12; j++) {
    const a = (j * Math.PI) / 6,
      pivot = new T.Group();
    pivot.name = 'petal';
    pivot.rotation.z = a - Math.PI / 2;
    pivot.position.set(Math.cos(a) * 0.55, Math.sin(a) * 0.55, 0.14);
    group.add(pivot);
    piece(pivot, petal, j % 2 ? m.nozzle : m.dark, 0, 0, 0.25);
  }
  return group;
}
function craft(m: Materials, hostile = false, heavy = false) {
  const g = new T.Group();
  const hull = hostile ? m.enemy : m.hull,
    plateMat = hostile ? m.enemyDark : m.plate,
    trim = hostile ? m.crimson : m.cyan;
  if (heavy) {
    piece(
      g,
      loft([
        { z: -4.3, w: 0.8, h: 0.8 },
        { z: -2.5, w: 2, h: 1.45 },
        { z: 0.6, w: 2.15, h: 1.75 },
        { z: 3.6, w: 1.55, h: 1.25 },
      ]),
      hull,
    );
    for (const s of [-1, 1]) {
      piece(
        g,
        loft([
          { z: -1.5, w: 0.38, h: 0.65 },
          { z: 0, w: 0.8, h: 1 },
          { z: 3.6, w: 0.64, h: 1.15 },
        ]),
        m.enemyDark,
        s * 2.2,
        0,
        0,
      );
      nozzle(g, m, s * 2.2, 0, 3.72, 1.3, true);
      plate(
        g,
        [
          [s * 0.8, -1.3],
          [s * 4.2, -0.6],
          [s * 4.7, 2.6],
          [s * 2.8, 3.4],
          [s * 0.8, 2.2],
        ],
        m.enemy,
        0.12,
        0.33,
        0.1,
      );
      const turret = piece(
        g,
        loft([
          { z: -0.85, w: 0.25, h: 0.3 },
          { z: -0.3, w: 0.62, h: 0.65 },
          { z: 0.64, w: 0.58, h: 0.5 },
        ]),
        m.enemyDark,
        s * 1.3,
        1,
        0,
      );
      turret.name = 'turret-' + s;
      piece(
        turret,
        new T.CylinderGeometry(0.12, 0.18, 0.85, 6),
        m.crimson,
        0,
        0.18,
        -0.55,
      ).rotation.x = Math.PI / 2;
    }
    piece(
      g,
      loft([
        { z: -2.4, w: 0.22, h: 0.25 },
        { z: -1.6, w: 0.7, h: 0.85 },
        { z: 0.3, w: 0.62, h: 0.45 },
      ]),
      m.glass,
      0,
      0.57,
      0,
    );
    piece(g, new T.BoxGeometry(0.85, 0.24, 0.18), m.crimson, 0, 0.15, -4.05);
    return g;
  }
  // Chined fuselage, separate dorsal plates and twin recessed nacelles.
  piece(
    g,
    loft([
      { z: -4, w: 0.06, h: 0.1, y: 0 },
      { z: -3.1, w: 0.54, h: 0.6 },
      { z: -1.35, w: 1.02, h: 1.1 },
      { z: 0.75, w: 1.26, h: 1.25 },
      { z: 2.65, w: 1.02, h: 0.74 },
      { z: 3.05, w: 0.76, h: 0.55 },
    ]),
    hull,
  );
  if (hostile)
    piece(
      g,
      loft([
        { z: -2.2, w: 0.38, h: 0.45 },
        { z: -1.3, w: 0.64, h: 0.62 },
        { z: 0.15, w: 0.62, h: 0.45 },
        { z: 0.92, w: 0.31, h: 0.2 },
      ]),
      m.glass,
      0,
      0.48,
      0,
    );
  for (const s of [-1, 1]) {
    const wing = new T.Group();
    wing.name = 'wing' + s;
    wing.position.x = s;
    g.add(wing);
    const skin = new T.Group();
    skin.position.x = -s;
    wing.add(skin);
    // Forward-swept outer edge and articulated trailing control surface.
    plate(
      skin,
      [
        [s * 0.9, -1.45],
        [s * 2.16, -0.96],
        [s * 3.94, -2.1],
        [s * 3.63, 0.93],
        [s * 2.86, 1.95],
        [s * 1.04, 2.31],
      ],
      hull,
      0.17,
      0.23,
      0.085,
    );
    plate(
      skin,
      [
        [s * 1.06, -1.17],
        [s * 2.23, -0.43],
        [s * 3.43, -1.48],
        [s * 3.22, 0.66],
        [s * 2.45, 1.49],
        [s * 1.23, 1.57],
      ],
      plateMat,
      0.3,
      0.07,
      0.035,
    );
    plate(
      skin,
      [
        [s * 2.88, -1.53],
        [s * 3.54, -1.88],
        [s * 3.3, -0.68],
        [s * 2.75, -0.3],
      ],
      m.edge,
      0.34,
      0.035,
      0.02,
    );
    const flap = new T.Group();
    flap.position.set(s * 2.45, 0.08, 1.6);
    skin.add(flap);
    flap.name = 'aileron-' + s;
    plate(
      flap,
      [
        [s * 0.1, 0],
        [s * 1.16, -0.46],
        [s * 0.95, 0.45],
        [s * 0.18, 0.55],
      ],
      plateMat,
      0.04,
      0.13,
      0.035,
    );
    // Recessed intake duct, boundary trim and aft armor.
    piece(
      g,
      loft([
        { z: -2.2, w: 0.3, h: 0.36 },
        { z: -0.8, w: 0.65, h: 0.73 },
        { z: 1.2, w: 0.74, h: 0.86 },
        { z: 2.76, w: 0.62, h: 0.73 },
      ]),
      plateMat,
      s * 1.0,
      -0.04,
      0,
    );
    const intake = piece(
      g,
      loft([
        { z: -1.77, w: 0.25, h: 0.29 },
        { z: -1.49, w: 0.43, h: 0.45 },
        { z: -0.9, w: 0.37, h: 0.35 },
      ]),
      m.recess,
      s * 1.11,
      0.15,
      0,
    );
    piece(
      g,
      loft([
        { z: -0.8, w: 0.21, h: 0.18 },
        { z: 1.1, w: 0.32, h: 0.2 },
        { z: 2.55, w: 0.29, h: 0.12 },
      ]),
      m.edge,
      s * 1.12,
      0.57,
      0,
    );
    // Vertical canted tail fins, not flat triangles. Profile is Y/Z, extruded across X.
    const fin = piece(
      g,
      shape(
        [
          [-0.3, 0],
          [0.35, 1.62],
          [1.24, 1.81],
          [1.76, 0.22],
          [1.36, 0],
        ],
        0.13,
        0.045,
      ),
      plateMat,
      s * 1.02,
      0.4,
      0.95,
    );
    fin.rotation.y = -Math.PI / 2;
    fin.rotation.z = s * 0.2;
    const spine = piece(
      g,
      shape(
        [
          [0, 0],
          [0.6, 1.12],
          [0.85, 1.19],
          [1.1, 0],
        ],
        0.06,
        0.02,
      ),
      m.edge,
      s * 1.08,
      0.45,
      1.1,
    );
    spine.rotation.y = -Math.PI / 2;
    spine.rotation.z = s * 0.2;
    nozzle(g, m, s * 0.95, -0.03, 2.98, 0.9, hostile);
    plate(
      g,
      [
        [s * 1.65, 0.27],
        [s * 2.5, 0.03],
        [s * 2.41, 0.16],
        [s * 1.64, 0.4],
      ],
      trim,
      0.34,
      0.025,
      0,
    );
    const tip = piece(skin, new T.BoxGeometry(0.17, 0.095, 0.42), trim, s * 3.62, 0.1, -1.15);
  }

  // Aft center housing and two small service panels.
  piece(
    g,
    loft([
      { z: 0.7, w: 0.34, h: 0.38 },
      { z: 2.4, w: 0.47, h: 0.32 },
      { z: 3.13, w: 0.41, h: 0.25 },
    ]),
    m.dark,
    0,
    0.32,
    0,
  );
  for (let i = 0; i < 3; i++)
    piece(g, new T.BoxGeometry(0.52, 0.035, 0.12), m.edge, 0, 0.54, 1.18 + i * 0.31);
  if (hostile) {
    piece(g, new T.BoxGeometry(0.3, 0.15, 0.46), m.crimson, 0, 0.27, 2.84);
    piece(g, new T.BoxGeometry(0.55, 0.13, 0.25), m.crimson, 0, 0.3, -2.88);
  }
  return g;
}
function fortress(m: Materials) {
  const g = new T.Group();
  piece(
    g,
    loft([
      { z: -8, w: 2.1, h: 1.4 },
      { z: -5, w: 5.2, h: 3.0 },
      { z: 1.4, w: 6.8, h: 3 },
      { z: 6.7, w: 4.2, h: 2.2 },
      { z: 8, w: 2.8, h: 1.7 },
    ]),
    m.enemy,
  );
  for (const s of [-1, 1]) {
    plate(
      g,
      [
        [s * 3, -3.8],
        [s * 11.5, -7],
        [s * 15, -1.5],
        [s * 13, 5],
        [s * 5, 6.5],
      ],
      m.enemyDark,
      0,
      0.9,
      0.45,
    );
    piece(
      g,
      loft([
        { z: -3.8, w: 0.65, h: 1.1 },
        { z: -1.8, w: 2.4, h: 2.2 },
        { z: 4.4, w: 2.2, h: 1.75 },
        { z: 6, w: 1.45, h: 1.35 },
      ]),
      m.dark,
      s * 10,
      0.1,
    );
    nozzle(g, m, s * 10, 0.05, 6.2, 2.3, true);
    const turret = new T.Group();
    turret.position.set(s * 4.6, 2.2, 0.6);
    turret.name = 'turret-' + s;
    g.add(turret);
    piece(
      turret,
      loft([
        { z: -1.5, w: 0.7, h: 0.7 },
        { z: -0.7, w: 1.65, h: 1.4 },
        { z: 1.8, w: 1.35, h: 0.75 },
      ]),
      m.dark,
    );
    for (const side of [-1, 1])
      piece(
        turret,
        new T.CylinderGeometry(0.34, 0.5, 3, 8),
        m.nozzle,
        side * 0.6,
        0.15,
        -1.45,
      ).rotation.x = Math.PI / 2;
    piece(turret, new T.BoxGeometry(0.78, 0.45, 0.25), m.crimson, 0, 0.3, 1.85);
    plate(
      g,
      [
        [s * 5, -0.2],
        [s * 9, -1],
        [s * 10, 0.6],
        [s * 5, 1.5],
      ],
      m.hull,
      1.45,
      0.15,
      0.08,
    );
  }
  piece(
    g,
    loft([
      { z: -4.9, w: 0.8, h: 0.8 },
      { z: -2.4, w: 2.2, h: 1.3 },
      { z: 0.3, w: 1.9, h: 1.45 },
    ]),
    m.glass,
    0,
    2,
    0,
  );
  nozzle(g, m, -1.5, -0.1, 7.6, 1.7, true);
  nozzle(g, m, 1.5, -0.1, 7.6, 1.7, true);
  return g;
}
export class CraftFactory {
  private templates: T.Group[];
  constructor(m: Materials) {
    this.templates = [falcon(m), craft(m, true), craft(m, true, true), fortress(m)];
  }
  player() {
    return this.templates[0].clone(true);
  }
  enemy(kind: number) {
    const g = this.templates[kind + 1].clone(true);
    if (kind !== 2) {
      g.rotation.y = Math.PI;
      g.scale.setScalar(kind === 1 ? 1 : 0.9);
    }
    return g;
  }
}
export function animateSurfaces(ship: T.Group, bank: number, pitch: number, dt: number) {
  for (const s of [-1, 1]) {
    const o = ship.getObjectByName('aileron-' + s);
    if (o)
      o.rotation.x = T.MathUtils.lerp(
        o.rotation.x,
        -pitch * 0.75 - bank * s * 0.42,
        1 - Math.exp(-dt * 12),
      );
  }
}
export function updateDamageParts(
  ship: T.Group,
  fraction: number,
  onBreak: (p: T.Vector3) => void,
) {
  for (const [i, s] of [-1, 1].entries()) {
    const p = ship.getObjectByName('turret-' + s);
    if (p && p.visible && fraction < (i === 0 ? 0.66 : 0.33)) {
      p.visible = false;
      onBreak(p.getWorldPosition(new T.Vector3()));
    }
  }
}
