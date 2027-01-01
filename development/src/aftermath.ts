import * as T from 'three';

// Soft, ragged dust sprites share one atlas cell and an instanced opacity attribute.
export function vapour(random = Math.random) {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const ctx = c.getContext('2d')!;
  for (let i = 0; i < 140; i++) {
    const a = random() * 6.28,
      r = random() * 42,
      x = 64 + Math.sin(a) * r,
      y = 64 + Math.cos(a) * r;
    const g = ctx.createRadialGradient(x, y, 0, x, y, 10 + random() * 13);
    g.addColorStop(0, 'rgba(255,255,255,.21)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
  }
  return new T.CanvasTexture(c);
}
export class Aftermath {
  private plumes: T.InstancedMesh;
  private bits: T.InstancedMesh;
  private alpha = new T.InstancedBufferAttribute(new Float32Array(320), 1);
  private dummy = new T.Object3D();
  private lamp = new T.PointLight(0xff7623, 0, 43);
  private gun = new T.PointLight(0x70eaff, 0, 7);
  private smoke = Array.from({ length: 320 }, () => ({
    p: new T.Vector3(),
    v: new T.Vector3(),
    time: 0,
    max: 1,
    size: 1,
    color: new T.Color(),
    opacity: 0,
  }));
  private scrap = Array.from({ length: 72 }, () => ({
    p: new T.Vector3(),
    v: new T.Vector3(),
    time: 0,
    rot: 0,
    size: 1,
  }));
  private tint = new T.Color();
  private index = 0;
  private next = 0;
  private dust = 0;
  constructor(scene: T.Scene, player: T.Group) {
    const geo = new T.PlaneGeometry(1, 1);
    geo.setAttribute('fade', this.alpha);
    const mat = new T.MeshBasicMaterial({
      map: vapour(),
      transparent: true,
      depthWrite: false,
      side: T.DoubleSide,
    });
    mat.onBeforeCompile = (s) => {
      s.vertexShader =
        'attribute float fade; varying float densityV;\n' +
        s.vertexShader.replace(
          '#include <begin_vertex>',
          '#include <begin_vertex>\n densityV=fade;',
        );
      s.fragmentShader =
        'varying float densityV;\n' +
        s.fragmentShader.replace(
          '#include <map_fragment>',
          '#include <map_fragment>\n diffuseColor.a*=densityV;',
        );
    };
    this.plumes = new T.InstancedMesh(geo, mat, 320);
    this.bits = new T.InstancedMesh(
      new T.DodecahedronGeometry(1, 0),
      new T.MeshStandardMaterial({ flatShading: true, roughness: 0.55, metalness: 0.32 }),
      72,
    );
    for (const m of [this.plumes, this.bits]) {
      m.count = 0;
      m.frustumCulled = false;
      m.instanceMatrix.setUsage(T.DynamicDrawUsage);
      scene.add(m);
    }
    scene.add(this.lamp);
    player.add(this.gun);
    this.gun.position.set(0, 1, -1.7);
  }
  private puff(
    x: number,
    y: number,
    z: number,
    size: number,
    color: number,
    opacity: number,
    life: number,
    vx: number,
    vy: number,
    vz: number,
  ) {
    const p = this.smoke[this.index++ % this.smoke.length];
    p.p.set(x, y, z);
    p.v.set(vx, vy, vz);
    p.size = size;
    p.color.setHex(color);
    p.opacity = opacity;
    p.time = p.max = life;
  }
  stack(x: number, z: number) {
    this.puff(x, 8.7, z, 4.6, 0x39333e, 0.47, 1.35, 0.5, 4.7, 21);
  }
  burn(p: T.Vector3, k: number, blast: boolean) {
    this.puff(
      p.x,
      p.y,
      p.z,
      k * (blast ? 6 : 2.4),
      0xff6618,
      blast ? 0.92 : 0.79,
      blast ? 0.29 : 0.16,
      0,
      3,
      0,
    );
    this.puff(
      p.x,
      p.y + 0.38,
      p.z,
      k * (blast ? 7 : 3.25),
      0x271f2a,
      0.63,
      blast ? 1.32 : 0.78,
      1,
      4,
      0,
    );
    if (blast) {
      this.lamp.position.copy(p);
      this.lamp.intensity = 270 * k;
    }
  }
  exhaust(p: T.Vector3, v: T.Vector3, launch = false) {
    this.puff(
      p.x,
      p.y,
      p.z,
      launch ? 2.8 : 1.26,
      0xffead5,
      launch ? 0.45 : 0.36,
      launch ? 0.25 : 0.42,
      -v.x * 0.015,
      0.75,
      -v.z * 0.026,
    );
  }
  breakUp(pos: T.Vector3, kind: number) {
    const k = [1, 1.45, 3][kind];
    this.lamp.position.copy(pos);
    this.lamp.intensity = 290 * k;
    for (let i = 0; i < 9 * k; i++) {
      const b = this.scrap[this.next++ % this.scrap.length];
      b.p.copy(pos);
      b.v.set((Math.random() - 0.5) * 27, (Math.random() - 0.28) * 16, Math.random() * 14);
      b.time = 1.1 + Math.random() * 0.85;
      b.size = k * (0.21 + Math.random() * 0.52);
      b.rot = Math.random() * 6;
    }
    for (let i = 0; i < 7; i++)
      this.puff(
        pos.x,
        pos.y,
        pos.z,
        6 * k,
        0x382e35,
        0.72,
        1.4 + Math.random(),
        (Math.random() - 0.5) * 6,
        2 + Math.random() * 3,
        Math.random() * 3,
      );
  }
  reset() {
    for (const b of this.scrap) b.time = 0;
    for (const p of this.smoke) p.time = 0;
    this.lamp.intensity = 0;
    this.bits.count = this.plumes.count = 0;
  }
  update(dt: number, speed: number, player: T.Group, health: number, muzzle: number) {
    const obj = this.dummy;
    this.gun.intensity = muzzle * 222;
    this.lamp.intensity *= Math.exp(-dt * 10);
    this.dust += dt;
    if (this.dust > 0.045) {
      this.dust -= 0.045;
      const side = Math.random() < 0.5 ? -1 : 1;
      this.puff(
        side * (18 + Math.random() * 12),
        -0.9,
        -80 - Math.random() * 100,
        7 + Math.random() * 12,
        0xde8960,
        0.123,
        5,
        side * -1.4,
        0.34,
        speed,
      );
      const p = player.position;

      if (player.visible && health < 35)
        this.puff(p.x + 1, p.y, 3, 2.3, 0x25212a, 0.82, 0.62, 1, 2, 23);
    }
    let n = 0;
    const tint = this.tint;
    for (const b of this.scrap) {
      if (b.time <= 0) continue;
      b.time -= dt;
      b.v.y -= dt * 21;
      b.p.addScaledVector(b.v, dt);
      b.p.z += speed * dt * 0.62;
      if (b.p.y < -3 || b.p.z > 14) {
        b.time = 0;
        continue;
      }
      obj.position.copy(b.p);
      b.rot += dt * 8;
      obj.rotation.set(b.rot * 0.47, b.rot, b.rot * 1.32);
      obj.scale.set(b.size * 1.9, b.size * 0.27, b.size * 0.89);
      obj.updateMatrix();
      this.bits.setMatrixAt(n, obj.matrix);
      this.bits.setColorAt(n++, tint.setHex(b.time > 1.3 ? 0xff681d : 0x394251));
      if (b.size > 0.58 && Math.random() < dt * 14)
        this.puff(b.p.x, b.p.y, b.p.z, 2.65, 0x332935, 0.6, 0.77, 0.1, 1, 4);
    }
    this.bits.count = n;
    n = 0;
    for (const p of this.smoke) {
      if (p.time <= 0) continue;
      p.time -= dt;
      p.p.addScaledVector(p.v, dt);
      if (p.v.z === 0) p.p.z += speed * dt;
      if (p.p.z > 15) {
        p.time = 0;
        continue;
      }
      const age = 1 - Math.max(0, p.time) / p.max;
      obj.position.copy(p.p);
      obj.rotation.set(0, 0, age + p.size);
      obj.scale.setScalar(p.size * (0.4 + age));
      obj.updateMatrix();
      this.plumes.setMatrixAt(n, obj.matrix);
      this.plumes.setColorAt(n, p.color);
      this.alpha.setX(n++, p.opacity * Math.min(1, age * 7) * (1 - age));
    }
    this.plumes.count = n;
    this.alpha.needsUpdate = true;
    for (const m of [this.plumes, this.bits]) {
      m.instanceMatrix.needsUpdate = true;
      if (m.instanceColor) m.instanceColor.needsUpdate = true;
    }
  }
}
