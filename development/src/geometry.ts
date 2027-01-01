import * as T from 'three';
type Point = [number, number];
type Section = { z: number; w: number; h: number; y?: number };

const cross: Point[] = [
  [-0.6, 0.62],
  [0.6, 0.62],
  [1, 0.25],
  [0.88, -0.37],
  [0.48, -0.6],
  [-0.48, -0.6],
  [-0.88, -0.37],
  [-1, 0.25],
];
function loft(sections: Section[], profile: Point[] = cross) {
  const verts: number[] = [],
    indices: number[] = [];
  const n = profile.length;
  for (const s of sections)
    for (const [x, y] of profile) verts.push(x * s.w, (s.y ?? 0) + y * s.h, s.z);
  for (let i = 0; i < sections.length - 1; i++)
    for (let j = 0; j < n; j++) {
      const a = i * n + j,
        b = i * n + ((j + 1) % n);
      indices.push(a, a + n, b, b, a + n, b + n);
    }
  for (let j = 1; j < n - 1; j++) {
    indices.push(0, j, j + 1);
    const a = (sections.length - 1) * n;
    indices.push(a, a + j + 1, a + j);
  }
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(verts, 3));
  g.setIndex(indices);
  g.computeVertexNormals();
  return g;
}
function shape(points: Point[], thickness = 0.16, bevel = 0.06) {
  const s = new T.Shape();
  points.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y)));
  s.closePath();
  return new T.ExtrudeGeometry(s, {
    depth: thickness,
    bevelEnabled: bevel > 0,
    bevelSize: bevel,
    bevelThickness: bevel,
    bevelSegments: 1,
    steps: 1,
    curveSegments: 1,
  });
}
function piece(parent: T.Object3D, g: T.BufferGeometry, m: T.Material, x = 0, y = 0, z = 0) {
  const o = new T.Mesh(g, m);
  o.position.set(x, y, z);
  parent.add(o);
  return o;
}
function plate(
  parent: T.Object3D,
  points: Point[],
  m: T.Material,
  y: number,
  thickness = 0.14,
  bevel = 0.06,
) {
  const o = piece(parent, shape(points, thickness, bevel), m, 0, y, 0);
  o.rotation.x = Math.PI / 2;
  return o;
}
export { loft, plate, shape, piece };
