import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import type { Materials } from './materials';

type Station = [radius: number, z: number];
const count = 14,
  turn = Math.PI * 2;

// Fixed metal fittings share a draw call. Keep separate meshes for spinning,
// gimballed and variable-area sections so their local pivots stay independent.
class Alloy {
  private parts: T.BufferGeometry[] = [];
  add(g: T.BufferGeometry, colour: number) {
    const geo = g.index ? g.toNonIndexed() : g;
    const rgb = new T.Color(colour),
      n = geo.attributes.position.count;
    const c = new T.Float32BufferAttribute(new Float32Array(n * 3), 3);
    for (let i = 0; i < n; i++) c.setXYZ(i, rgb.r, rgb.g, rgb.b);
    geo.setAttribute('color', c);
    geo.deleteAttribute('uv');
    this.parts.push(geo);
  }
  ring(colour: number, ...profile: Station[]) {
    this.add(
      new T.LatheGeometry(
        profile.map(([r, z]) => new T.Vector2(r, z)),
        count * 2,
      ).rotateX(Math.PI / 2),
      colour,
    );
  }
  merge() {
    const g = mergeGeometries(this.parts);
    this.parts.forEach((part) => part.dispose());
    this.parts = [];
    return g;
  }
}

function mount(parent: T.Object3D, name: string, x: number, y: number, z: number) {
  const o = new T.Group();
  o.name = name;
  o.position.set(x, y, z);
  parent.add(o);
  return o;
}
function rotor(
  parent: T.Object3D,
  geo: T.BufferGeometry,
  m: T.Material,
  n: number,
  r: number,
  z: number,
) {
  const o = new T.InstancedMesh(geo, m, n),
    matrix = new T.Matrix4();
  for (let i = 0; i < n; i++) {
    const a = (i * turn) / n;
    matrix.makeRotationZ(a).setPosition(r * Math.cos(a), r * Math.sin(a), z);
    o.setMatrixAt(i, matrix);
  }
  parent.add(o);
}

// Each overlapping feather is built as a crowned pressed sheet. Heat colours
// run circumferentially from pale steel to straw, violet and dark blue.
function feather() {
  const mesh = new Alloy();
  const bands = [0, 0.06, 0.24, 0.29, 0.34, 0.42, 0.46];
  const colours = [0x353743, 0x96a2ae, 0xca9662, 0x705479, 0x434f67, 0xb8bbc5];
  for (let i = 0; i < colours.length; i++) {
    const pos: number[] = [];
    for (const z of [bands[i], bands[i + 1]]) {
      const w = 0.137 + 0.023 * z;
      pos.push(-w, 0.01, z, -0.75 * w, -0.016, z, 0.57 * w, -0.016, z, w, 0.004, z);
    }
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    g.setIndex([0, 1, 4, 1, 5, 4, 1, 2, 5, 2, 6, 5, 2, 3, 6, 3, 7, 6]);
    g.computeVertexNormals();
    mesh.add(g, colours[i]);
  }
  mesh.add(new T.BoxGeometry(0.052, 0.036, 0.235).translate(0, -0.026, 0.1175), 0x25303e);
  mesh.add(
    new T.CylinderGeometry(0.017, 0.017, 0.19, 6).rotateX(Math.PI / 2).translate(0, -0.047, 0.116),
    0xc8bba5,
  );
  return mesh.merge();
}

function setAperture(leaves: T.InstancedMesh, pivot: T.Object3D, matrix: T.Matrix4, angle: number) {
  pivot.rotation.x = angle;
  pivot.updateMatrix();
  for (let i = 0; i < count; i++) {
    matrix.makeRotationZ((i * turn) / count).multiply(pivot.matrix);
    leaves.setMatrixAt(i, matrix);
  }
  leaves.instanceMatrix.needsUpdate = true;
}

export function buildTurbine(ship: T.Group, m: Materials, s: number) {
  const shell = mount(ship, 'turbine' + s, s * 0.95, -0.03, 0);
  const titanium = new T.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.34,
    metalness: 0.64,
    envMap: m.env.texture,
    envMapIntensity: 0.65,
    flatShading: true,
    side: T.DoubleSide,
  });
  const cowl = new Alloy();
  cowl.ring(0x202838, [0.443, -1.82], [0.465, -2.22], [0.472, -2.27]);
  cowl.ring(0xd6d6d2, [0.472, -2.27], [0.523, -2.27], [0.55, -2.19], [0.564, -2.02]);
  cowl.ring(0x202532, [0.564, -2.02], [0.57, -1.94], [0.61, -1.7]);
  cowl.ring(0x536075, [0.57, -1.94], [0.632, -1.41], [0.66, 0.35], [0.63, 1.5], [0.606, 2.14]);
  cowl.ring(0x171b25, [0.608, 1.97], [0.582, 2.83], [0.57, 3.05]);
  cowl.ring(0x8d98a9, [0.626, 1.89], [0.64, 1.92], [0.64, 2.07], [0.595, 2.12]);
  for (const z of [2.2, 2.36, 2.52, 2.72]) {
    cowl.ring(
      0x716052,
      [0.59, z - 0.045],
      [0.614, z - 0.024],
      [0.614, z + 0.02],
      [0.59, z + 0.045],
    );
  }
  // Longitudinal hydraulic lines and external actuator housings.
  for (let i = 0; i < count; i++) {
    const a = (turn * i) / count;
    cowl.add(
      new T.CylinderGeometry(0.021, 0.021, 0.74, 6)
        .rotateX(Math.PI / 2)
        .translate(0.62, 0, 2.43)
        .rotateZ(a),
      0xa89a82,
    );
    cowl.add(new T.BoxGeometry(0.067, 0.094, 0.34).translate(0.616, 0, 2.29).rotateZ(a), 0x444e5d);
  }
  shell.add(new T.Mesh(cowl.merge(), titanium));
  const fan = mount(shell, 'fan' + s, 0, 0, -1.91);
  const disc = new T.Mesh(new T.CircleGeometry(0.45, 28), m.recess);
  disc.position.z = 0.055;
  fan.add(disc);
  const blade = new T.BoxGeometry(0.32, 0.09, 0.018).rotateX(0.53).rotateZ(0.31);
  rotor(fan, blade, m.edge, 18, 0.278, 0);
  const cap = new T.Mesh(new T.ConeGeometry(0.145, 0.31, 16), m.nozzle);
  cap.rotation.x = -Math.PI / 2;
  cap.position.z = -0.115;
  fan.add(cap);

  const nozzle = mount(ship, 'nozzle' + s, s * 0.95, -0.03, 2.98);
  const liner = new Alloy();
  liner.ring(
    0x545768,
    [0.558, -0.26],
    [0.622, -0.135],
    [0.618, -0.017],
    [0.55, 0.08],
    [0.43, 0.08],
  );
  liner.ring(0x1a2032, [0.43, 0.08], [0.395, -0.06], [0.384, -0.2]);
  liner.ring(0xc4a682, [0.622, -0.1], [0.628, -0.07], [0.622, -0.045]);
  nozzle.add(new T.Mesh(liner.merge(), titanium));
  const burner = new T.Mesh(new T.CircleGeometry(0.303, 28), m.engine);
  burner.name = 'burner';
  burner.position.z = -0.088;
  nozzle.add(burner);
  const veil = new T.Mesh(new T.TorusGeometry(0.385, 0.018, 5, 28), m.cyan);
  veil.position.z = 0.025;
  nozzle.add(veil);
  const pivot = mount(nozzle, 'petal', 0, -0.54, 0.052);
  const leaves = new T.InstancedMesh(feather(), titanium, count);
  leaves.name = 'leaves' + s;
  nozzle.add(leaves);
  setAperture(leaves, pivot, new T.Matrix4(), -0.244);
  leaves.boundingSphere = new T.Sphere(new T.Vector3(0, 0, 0.26), 0.8);
}

export function turbineDrive(ship: T.Group, s: number) {
  const nozzle = ship.getObjectByName('nozzle' + s)!;
  const fan = ship.getObjectByName('fan' + s)!;
  const leaves = nozzle.getObjectByName('leaves' + s) as T.InstancedMesh;
  const pivot = nozzle.getObjectByName('petal')!;
  const burner = nozzle.getObjectByName('burner') as T.Mesh<
    T.BufferGeometry,
    T.MeshStandardMaterial
  >;
  burner.material = burner.material.clone();
  const matrix = new T.Matrix4(),
    damp = T.MathUtils.damp;
  let heat = 0.36;
  return (dt: number, power: number, pitch: number, yaw: number, roll: number) => {
    heat = damp(heat, T.MathUtils.clamp(power, 0, 1), 11, dt);
    fan.rotation.z = (fan.rotation.z + dt * (5 + heat * 28) * s) % turn;
    nozzle.rotation.x = damp(nozzle.rotation.x, -pitch * 0.81 + s * roll * 0.105, 16, dt);
    nozzle.rotation.y = damp(nozzle.rotation.y, yaw * 1.3, 16, dt);
    setAperture(leaves, pivot, matrix, -0.35 + 0.49 * heat * heat);
    burner.material.emissiveIntensity = 0.95 + heat * 4.3;
  };
}
