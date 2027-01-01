import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import type { Materials } from './materials';
import { buildTurbine } from './turbine';
import { buildCockpit } from './cockpit';
import { loft, plate, piece } from './geometry';

function pivot(p: T.Object3D, name: string, x = 0, y = 0, z = 0) {
  const g = new T.Group();
  g.name = name;
  g.position.set(x, y, z);
  p.add(g);
  return g;
}
// Bake rigid components together in the frame of their common hinge.
function batch(p: T.Group) {
  const bins = new Map<T.Material, T.BufferGeometry[]>();
  for (const o of p.children.slice()) {
    if (!(o instanceof T.Mesh) || o.name || o instanceof T.InstancedMesh) continue;
    o.updateMatrix();
    const geo = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone();
    geo.applyMatrix4(o.matrix);
    if (!geo.getAttribute('uv'))
      geo.setAttribute(
        'uv',
        new T.Float32BufferAttribute(new Float32Array(geo.attributes.position.count * 2), 2),
      );
    if (!bins.has(o.material)) bins.set(o.material, []);
    bins.get(o.material)!.push(geo);
    p.remove(o);
  }
  for (const [mat, geos] of bins) piece(p, mergeGeometries(geos), mat);
}
function panel(
  p: T.Object3D,
  m: T.Material,
  path: [number, number][],
  y: number,
  d = 0.04,
  b = 0.008,
) {
  return plate(p, path, m, y, d, b);
}
function rod(
  p: T.Object3D,
  m: T.Material,
  x: number,
  y: number,
  z: number,
  r: number,
  len: number,
  tip = r,
) {
  return piece(p, new T.CylinderGeometry(r, tip, len, 10), m, x, y, z).rotateX(Math.PI / 2);
}
function serial() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 256;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#eae5d7';
  ctx.font = 'bold 114px monospace';
  ctx.fillText('XF-09', 16, 115);
  ctx.fillStyle = '#ffa249';
  ctx.font = 'bold 46px monospace';
  ctx.fillText('◀ DANGER', 20, 181);
  for (let i = 0; i < 13; i++) ctx.fillRect(21 + i * 28, 200, 18, 11);
  const map = new T.CanvasTexture(c);
  map.colorSpace = T.SRGBColorSpace;
  return new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false, side: T.DoubleSide });
}
export function falcon(m: Materials) {
  const paint = new T.MeshStandardMaterial({
    color: 0xf6430b,
    metalness: 0.26,
    roughness: 0.36,
    side: T.DoubleSide,
    flatShading: true,
  });
  const ivory = new T.MeshStandardMaterial({
    color: 0xe6e4d9,
    metalness: 0.23,
    roughness: 0.46,
    side: T.DoubleSide,
    flatShading: true,
  });
  // Local coordinates keep the directional scuff pattern locked to each panel.
  for (const material of [ivory, paint]) {
    material.onBeforeCompile = (shader) => {
      shader.vertexShader =
        'varying vec3 panelP;\n' +
        shader.vertexShader.replace(
          '#include <begin_vertex>',
          '#include <begin_vertex>\npanelP=position;',
        );
      shader.fragmentShader =
        'varying vec3 panelP;\n' +
        shader.fragmentShader.replace(
          '#include <roughnessmap_fragment>',
          `
    #include <roughnessmap_fragment>
    vec2 uvPanel=vec2(panelP.x+.54*panelP.y,panelP.z);
    vec2 groove=uvPanel*vec2(154.,7.);
    float tooth=fract(52.982*fract(dot(floor(groove),vec2(.06711,.005837))));
    float fade=1.-smoothstep(.3,1.4,fwidth(groove.x));
    float scuff=(tooth-.5)*fade;
    diffuseColor.rgb*=1.+scuff*.23;
    roughnessFactor=clamp(roughnessFactor+scuff*.22,.15,.8);
   `,
        );
    };
  }
  const ship = new T.Group(),
    mark = serial(),
    deck = pivot(ship, 'keel');
  ship.name = 'XF-09';
  piece(
    deck,
    loft([
      { z: -5.4, w: 0.02, h: 0.05 },
      { z: -3.1, w: 0.57, h: 0.67 },
      { z: -1.7, w: 0.81, h: 1.06 },
      { z: 0.6, w: 0.83, h: 1.07 },
      { z: 2.65, w: 0.45, h: 0.59 },
      { z: 3.33, w: 0.18, h: 0.26 },
    ]),
    m.plate,
  );
  piece(
    deck,
    loft([
      { z: -4.04, w: 0.4, h: 0.42 },
      { z: -2.46, w: 0.69, h: 0.92 },
      { z: -1.3, w: 0.76, h: 0.99 },
      { z: 0.58, w: 0.69, h: 0.98 },
      { z: 1.36, w: 0.51, h: 0.76 },
    ]),
    ivory,
    0,
    0.09,
  );
  piece(
    deck,
    loft([
      { z: 0.31, w: 0.39, h: 0.7 },
      { z: 1.36, w: 0.43, h: 0.78 },
      { z: 2.7, w: 0.33, h: 0.36 },
      { z: 3.35, w: 0.19, h: 0.23 },
    ]),
    m.dark,
    0,
    0.3,
  );
  panel(
    deck,
    paint,
    [
      [-0.13, 0.64],
      [0.13, 0.64],
      [0.08, 1.34],
      [-0.08, 1.34],
    ],
    0.8,
    0.12,
  );
  for (let i = 0; i < 7; i++)
    panel(
      deck,
      m.nozzle,
      [
        [-0.24, 0],
        [0.24, 0],
        [0.21, 0.088],
        [-0.21, 0.088],
      ],
      0.79 - i * 0.03,
      0.105,
    ).translateY(1.46 + i * 0.15);
  rod(deck, m.recess, 0, 0.04, 3.22, 0.183, 0.46);
  rod(deck, m.cyan, 0, 0.04, 3.46, 0.09, 0.025);
  for (const s of [-1, 1]) {
    buildTurbine(ship, m, s);
    const side = pivot(deck, 'strake' + s);
    side.scale.x = s;
    panel(
      side,
      m.hull,
      [
        [0.25, -4.2],
        [0.78, -2.35],
        [1.87, -0.85],
        [1.9, 0.25],
        [0.49, 0.18],
      ],
      0.22,
      0.17,
      0.028,
    );
    panel(
      side,
      m.dark,
      [
        [0.5, -3.33],
        [0.8, -2.17],
        [1.53, -1],
        [0.67, -0.66],
      ],
      0.26,
      0.05,
    );
    piece(
      side,
      loft([
        { z: -1.58, w: 0.06, h: 0.1 },
        { z: -0.77, w: 0.38, h: 0.5 },
        { z: 0.92, w: 0.43, h: 0.61 },
        { z: 2.2, w: 0.24, h: 0.36 },
      ]),
      ivory,
      1.07,
      0.39,
    );
    for (let i = 0; i < 6; i++)
      panel(
        side,
        m.recess,
        [
          [0.91, 0],
          [1.23, 0.075],
          [1.2, 0.14],
          [0.91, 0.061],
        ],
        0.781,
        0.077,
      ).translateY(0.06 + i * 0.126);
    const brake = pivot(ship, 'brake' + s, s * 0.56, 0.76, 0.75);
    panel(
      brake,
      m.nozzle,
      [
        [-0.155, 0],
        [0.155, 0],
        [0.136, 0.83],
        [0.02, 1],
        [-0.14, 0.9],
      ],
      0.025,
      0.062,
    );
    panel(
      brake,
      paint,
      [
        [-0.124, 0.66],
        [0.125, 0.66],
        [0.121, 0.78],
        [-0.124, 0.78],
      ],
      0.036,
    );
    const jack = pivot(ship, 'jack' + s, s * 0.56, 0.44, 1.3);
    piece(jack, new T.CylinderGeometry(0.04, 0.07, 1, 8), m.edge, 0, 0.5, 0);
    const fin = pivot(ship, 'fin' + s, s * 1.12, 0.58, 0.54);
    fin.rotation.z = -s * 0.49;
    const blade = pivot(fin, 'blade');
    blade.rotation.z = Math.PI / 2;
    panel(
      blade,
      m.dark,
      [
        [0, -0.25],
        [1.91, 1.32],
        [1.86, 1.89],
        [0.31, 1.47],
        [0, 1.98],
      ],
      0,
      0.126,
      0.026,
    );
    for (const y of [0.045, -0.15]) {
      panel(
        blade,
        ivory,
        [
          [0.1, -0.08],
          [1.27, 1.03],
          [1.17, 1.23],
          [0.14, 0.82],
        ],
        y,
        0.016,
        0.004,
      );
      panel(
        blade,
        paint,
        [
          [1.43, 0.96],
          [1.91, 1.32],
          [1.86, 1.89],
          [1.49, 1.78],
        ],
        y,
        0.019,
        0.005,
      );
    }
    const rudder = pivot(fin, 'rudder' + s, 0, 0.27, 1.5);
    const leaf = pivot(rudder, 'leaf');
    leaf.rotation.z = Math.PI / 2;
    panel(
      leaf,
      m.plate,
      [
        [0, 0],
        [1.52, 0.43],
        [1.5, 0.69],
        [0.05, 0.59],
      ],
      0,
      0.12,
    );
    panel(
      leaf,
      m.cyan,
      [
        [1.32, 0.58],
        [1.48, 0.6],
        [1.48, 0.7],
        [1.32, 0.69],
      ],
      0.01,
      0.14,
    );
    // Shoulder pivots carry the forward-swept panels, flaperons and pylons.
    const wing = pivot(ship, 'wing' + s, s * 1.14, 0.11, 0);
    const skin = pivot(wing, 'skin', -s * 1.14);
    skin.scale.x = s;
    panel(
      skin,
      m.dark,
      [
        [1, -1.32],
        [2.18, -0.66],
        [3.98, -2.32],
        [3.82, -0.56],
        [3.16, 0.81],
        [2.22, 1.28],
        [1, 1.66],
      ],
      0.045,
      0.19,
      0.028,
    );
    panel(
      skin,
      ivory,
      [
        [1.28, -1.09],
        [2.22, -0.54],
        [3.91, -2.16],
        [3.76, -0.62],
        [3.1, 0.72],
        [2.16, 1.17],
        [1.29, 1.23],
      ],
      0.097,
      0.046,
    );
    panel(
      skin,
      m.plate,
      [
        [1.61, -0.77],
        [2.22, -0.42],
        [3.24, -1.31],
        [2.95, 0.54],
        [2.07, 0.96],
        [1.63, 0.75],
      ],
      0.13,
      0.036,
    );
    panel(
      skin,
      paint,
      [
        [3.36, -1.54],
        [3.91, -2.13],
        [3.73, -0.62],
        [3.1, 0.69],
        [3.03, 0.54],
      ],
      0.142,
      0.044,
    );
    panel(
      skin,
      m.recess,
      [
        [3.31, -1.49],
        [3.37, -1.54],
        [3.02, 0.52],
        [2.95, 0.57],
      ],
      0.15,
      0.05,
    );
    panel(
      skin,
      m.cyan,
      [
        [2.12, -0.61],
        [2.2, -0.58],
        [3.14, -1.46],
        [3.04, -1.29],
        [2.22, -0.49],
      ],
      0.129,
      0.025,
    );
    const tag = piece(skin, new T.PlaneGeometry(0.81, 0.41), mark, 2.56, 0.154, 0.04);
    tag.rotation.x = -Math.PI / 2;
    tag.scale.x = s;
    for (let j = 0; j < 12; j++)
      piece(
        skin,
        new T.SphereGeometry(0.015, 5, 4),
        m.edge,
        2.15 + j * 0.065,
        0.134,
        0.83 - j * 0.031,
      );
    rod(skin, m.nozzle, 3.76, 0.033, -1.46, 0.108, 1.37, 0.074);
    rod(skin, m.glass, 3.76, 0.033, -2.26, 0.074, 0.26, 0.008);
    rod(skin, m.cyan, 3.76, 0.033, -0.78, 0.076, 0.05);
    const flap = pivot(wing, 'aileron-' + s, s * 1.19, 0, 1.23);
    flap.rotation.y = s * 0.45;
    flap.scale.x = s;
    panel(
      flap,
      m.nozzle,
      [
        [-0.41, 0],
        [0.91, 0],
        [0.49, 0.37],
        [-0.4, 0.46],
      ],
      0.04,
      0.131,
    );
    const elev = pivot(ship, 'elevator' + s, s * 1.45, 0.03, 1.87);
    elev.scale.x = s;
    panel(
      elev,
      m.dark,
      [
        [-0.35, 0],
        [0.38, -0.47],
        [1.58, 0.32],
        [1.33, 0.7],
        [0.08, 1.02],
      ],
      0,
      0.12,
      0.02,
    );
    panel(
      elev,
      ivory,
      [
        [0.12, 0.04],
        [0.43, -0.32],
        [1.43, 0.32],
        [1.23, 0.62],
        [0.14, 0.9],
      ],
      0.041,
      0.04,
    );
    panel(
      elev,
      paint,
      [
        [0.96, 0.03],
        [1.43, 0.32],
        [1.23, 0.61],
        [0.96, 0.68],
      ],
      0.061,
      0.024,
    );
    const gun = pivot(ship, 'gun' + s, s * 1.75, 0.35, -1.5);
    rod(side, m.plate, 1.75, 0.35, -0.36, 0.21, 1.45, 0.18);
    for (let j = 0; j < 6; j++)
      rod(
        gun,
        m.nozzle,
        0.108 * Math.cos((j * Math.PI) / 3),
        0.108 * Math.sin((j * Math.PI) / 3),
        0.31,
        0.042,
        0.62,
      );
    for (const z of [0.07, 0.45]) rod(gun, m.recess, 0, 0, z, 0.155, 0.08);
    panel(
      skin,
      m.plate,
      [
        [2.4, -0.37],
        [2.61, -0.42],
        [2.61, 0.66],
        [2.4, 0.72],
      ],
      -0.108,
      0.28,
    );
    const rack = pivot(wing, 'rack' + s, s * 1.36, -0.54, 0);
    rod(rack, ivory, 0, 0, 0, 0.124, 1.82);
    rod(rack, m.dark, 0, 0, -1.11, 0.124, 0.43, 0.012);
    rod(rack, paint, 0, 0, -0.71, 0.13, 0.125);
    for (let i = 0; i < 4; i++)
      panel(
        rack,
        m.dark,
        [
          [0, 0.41],
          [0.3, 0.76],
          [0.3, 0.93],
          [0, 0.89],
        ],
        0.015,
        0.029,
        0.005,
      ).rotateY((i * Math.PI) / 2);
    for (const node of [blade, side, skin, rack, gun, elev, brake]) batch(node);
  }
  batch(deck);
  buildCockpit(ship, m);
  return ship;
}
