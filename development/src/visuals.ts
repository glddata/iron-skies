import { sunAxis } from './sunlight';
import { cloudMap, skyFragment, skyTime } from './atmosphere';
import * as T from 'three';

export const CYBER = {
  fog: 0xae8083,
  sky: 0x0b102b,
  horizon: 0xff9445,
  neon: 0x4bf0ff,
  hot: 0xff3cae,
  ember: 0xff9348,
} as const;
export class TwilightSky {
  readonly clouds = cloudMap();
  readonly mesh: T.Mesh;
  private horizonColor = new T.Color(CYBER.horizon);
  constructor(scene: T.Scene) {
    const mat = new T.ShaderMaterial({
      side: T.BackSide,
      depthWrite: false,
      depthTest: false,
      uniforms: {
        clouds: { value: this.clouds },
        skyTime,
        zenith: { value: new T.Color(0x071831) },
        dusk: { value: new T.Color(0x453669) },
        horizon: { value: new T.Color(0xe08c6b) },
        sunDirection: { value: sunAxis },
      },
      vertexShader: `
   varying vec3 vDirection;void main(){vDirection=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
  `,
      fragmentShader: skyFragment,
    });
    this.mesh = new T.Mesh(new T.SphereGeometry(650, 28, 16), mat);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = -1000;
    scene.add(this.mesh);
  }
  update(camera: T.Camera, fog: T.Color) {
    this.mesh.position.copy(camera.position);
    const horizon = (this.mesh.material as T.ShaderMaterial).uniforms.horizon.value as T.Color;
    horizon.copy(fog).lerp(this.horizonColor, 0.64);
  }
}

// Trail geometry is preallocated. Older samples drift towards the viewer as the world advances.
class Ribbon {
  private points: T.Vector3[];
  private count = 26;
  private strength = new Float32Array(26);
  private timer = 0;
  private vertices: Float32Array;
  private geo: T.BufferGeometry;
  private mesh: T.Mesh;
  private filled = false;
  private last = new T.Vector3();
  private material: T.ShaderMaterial;
  constructor(scene: T.Scene, color: number) {
    this.points = Array.from({ length: this.count }, () => new T.Vector3());
    this.vertices = new Float32Array(this.count * 6);
    this.geo = new T.BufferGeometry();
    this.geo.setAttribute(
      'position',
      new T.BufferAttribute(this.vertices, 3).setUsage(T.DynamicDrawUsage),
    );
    const uv = new Float32Array(this.count * 4);
    const indices: number[] = [];
    for (let i = 0; i < this.count; i++) {
      const t = i / (this.count - 1);
      uv.set([0, t, 1, t], i * 4);
      if (i < this.count - 1) {
        const a = i * 2;
        indices.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
      }
    }
    this.geo.setAttribute('uv', new T.BufferAttribute(uv, 2));
    this.geo.setIndex(indices);
    this.material = new T.ShaderMaterial({
      uniforms: { color: { value: new T.Color(color) }, opacity: { value: 0 } },
      transparent: true,
      depthWrite: false,
      side: T.DoubleSide,
      blending: T.AdditiveBlending,
      vertexShader:
        'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `varying vec2 vUv;uniform vec3 color;uniform float opacity;void main(){float edge=max(0.,1.-abs(vUv.x*2.-1.));float alpha=pow(edge,.65)*pow(max(0.,1.-vUv.y),1.35)*opacity;gl_FragColor=vec4(mix(color,vec3(1.),pow(edge,6.)*.65),alpha);}`,
    });
    this.mesh = new T.Mesh(this.geo, this.material);
    this.mesh.frustumCulled = false;
    this.mesh.visible = false;
    scene.add(this.mesh);
  }
  reset() {
    this.filled = false;
    this.strength.fill(0);
    this.timer = 0;
    this.mesh.visible = false;
    this.material.uniforms.opacity.value = 0;
  }
  update(pos: T.Vector3, speed: number, dt: number, width: number, strength: number) {
    if (!this.filled) {
      for (const p of this.points) p.copy(pos);
      this.last.copy(pos);
      this.filled = true;
    }
    // Emit at 60 Hz even on faster displays. Preserve the strength at birth
    // so a bank cannot light up a trail from the previous straight section.
    for (let i = 1; i < this.count; i++) this.points[i].z += speed * dt;
    this.timer += dt;
    while (this.timer >= 1 / 60) {
      this.timer -= 1 / 60;
      for (let i = this.count - 1; i > 1; i--) {
        this.points[i].copy(this.points[i - 1]);
        this.strength[i] = this.strength[i - 1];
      }
      this.points[1].lerpVectors(pos, this.last, this.timer / Math.max(dt, 0.0001));
      this.points[1].z += speed * this.timer;
      this.strength[1] = strength;
    }
    this.points[0].copy(pos);
    this.last.copy(pos);
    this.strength[0] = strength;
    let peak = 0;
    for (let i = 0; i < this.count; i++) {
      const p = this.points[i],
        t = i / (this.count - 1),
        w = width * (1 - t * 0.78) * this.strength[i],
        k = 6 * i;
      peak = Math.max(peak, this.strength[i]);
      this.vertices[k] = p.x - w;
      this.vertices[k + 3] = p.x + w;
      this.vertices[k + 1] = this.vertices[k + 4] = p.y;
      this.vertices[k + 2] = this.vertices[k + 5] = p.z;
    }
    this.material.uniforms.opacity.value = peak;
    this.mesh.visible = peak > 0.015;
    this.geo.attributes.position.needsUpdate = true;
  }
}
export class FlightTrails {
  private wings: Ribbon[];
  private tmp = new T.Vector3();
  private phase = 0;
  constructor(scene: T.Scene) {
    this.wings = [new Ribbon(scene, 0xe3faff), new Ribbon(scene, 0xe3faff)];
  }
  reset() {
    for (const t of this.wings) t.reset();
    this.phase = 0;
  }
  update(
    player: T.Group,
    dt: number,
    speed: number,
    boost: boolean,
    bank: number,
    rolling: boolean,
  ) {
    this.phase += dt * 32;
    const g = rolling ? 1 : T.MathUtils.smoothstep(Math.abs(Math.sin(bank)), 0.17, 0.55);
    for (let i = 0; i < 2; i++) {
      const s = i === 0 ? -1 : 1;
      this.tmp.set(s * 2.62, 0.05, -0.84);
      player.getObjectByName('wing' + s)!.localToWorld(this.tmp);
      this.tmp.y += Math.sin(this.phase) * g * 0.044;
      this.tmp.x += s * Math.cos(this.phase) * g * 0.044;
      this.wings[i].update(this.tmp, speed, dt, boost ? 0.146 : 0.105, g * 0.94);
    }
  }
}

// Two instanced batches keep even large explosions within a fixed draw-call budget.
type Debris = {
  p: T.Vector3;
  v: T.Vector3;
  life: number;
  max: number;
  size: number;
  color: T.Color;
  fire: boolean;
};
export class BurstPool {
  private sparks: T.InstancedMesh;
  private fire: T.InstancedMesh;
  private particles: Debris[] = [];
  private spare: Debris[] = Array.from({ length: 300 }, () => ({
    p: new T.Vector3(),
    v: new T.Vector3(),
    life: 0,
    max: 0,
    size: 0,
    color: new T.Color(),
    fire: false,
  }));
  private dummy = new T.Object3D();
  private max = 300;
  private forward = new T.Vector3(0, 0, 1);
  private normal = new T.Vector3();
  private color = new T.Color();
  private waves: {
    mesh: T.Mesh<T.TorusGeometry, T.MeshBasicMaterial>;
    life: number;
    max: number;
    size: number;
  }[] = [];
  constructor(scene: T.Scene) {
    this.sparks = new T.InstancedMesh(
      new T.BoxGeometry(0.13, 0.13, 1),
      new T.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        blending: T.AdditiveBlending,
        depthWrite: false,
      }),
      this.max,
    );
    this.fire = new T.InstancedMesh(
      new T.IcosahedronGeometry(0.55, 0),
      new T.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.88,
        depthWrite: false,
        blending: T.AdditiveBlending,
      }),
      this.max,
    );
    const ring = new T.TorusGeometry(1, 0.035, 4, 32);
    for (let i = 0; i < 12; i++) {
      const mesh = new T.Mesh(
        ring,
        new T.MeshBasicMaterial({
          color: 0xffd6a0,
          transparent: true,
          depthWrite: false,
          opacity: 0,
          blending: T.AdditiveBlending,
        }),
      );
      mesh.visible = false;
      scene.add(mesh);
      this.waves.push({ mesh, life: 0, max: 1, size: 1 });
    }
    for (const b of [this.sparks, this.fire]) {
      b.instanceMatrix.setUsage(T.DynamicDrawUsage);
      b.frustumCulled = false;
      b.count = 0;
      scene.add(b);
    }
  }
  reset() {
    while (this.particles.length) this.spare.push(this.particles.pop()!);
    this.fire.count = this.sparks.count = 0;
    for (const w of this.waves) {
      w.life = 0;
      w.mesh.visible = false;
    }
  }
  shockwave(p: T.Vector3, large: boolean, tint = 0xffd6a0) {
    const w = this.waves.find((w) => w.life <= 0) || this.waves[0];
    w.life = w.max = large ? 0.6 : 0.34;
    w.size = large ? 11 : 4.2;
    w.mesh.material.color.setHex(tint);
    w.mesh.position.copy(p);
    w.mesh.visible = true;
    w.mesh.scale.setScalar(0.5);
  }
  ricochet(p: T.Vector3, kind: number) {
    const side = Math.random() < 0.5 ? -1 : 1;
    for (let i = 0; i < (kind ? 8 : 4) && this.spare.length; i++) {
      const b = this.spare.pop()!;
      b.p.copy(p);
      b.p.z += kind === 2 ? 5 : 1.25;
      b.v.set(side * (9 + Math.random() * 22), Math.random() * 29 - 9, 6 + Math.random() * 19);
      b.life = b.max = 0.08 + Math.random() * 0.14;
      b.size = 0.47 + Math.random() * 0.4;
      b.fire = false;
      b.color.setHex(i % 2 ? 0xffad39 : 0xfff4d4).multiplyScalar(3);
      this.particles.push(b);
    }
  }
  burst(p: T.Vector3, n: number, large = false) {
    const count = Math.min(n, this.max - this.particles.length),
      colors = [0xffd8a4, 0xff7639, 0xff4909, 0xffbd57, 0xffecaf];
    for (let i = 0; i < count; i++) {
      const life = (0.22 + Math.random() * 0.6) * (large ? 1.55 : 1),
        speed = large ? 42 : 18,
        fire = i % 4 === 0 && n >= 10;
      const part = this.spare.pop()!;
      part.v.set(
        (Math.random() - 0.5) * speed,
        (Math.random() - 0.3) * speed,
        (Math.random() - 0.35) * speed,
      );
      part.p.copy(p);
      part.life = part.max = life;
      part.size = (0.5 + Math.random() * 1.3) * (large ? 2.4 : 1);
      part.color.setHex(colors[i % colors.length]).multiplyScalar(fire ? 1.44 : 1.7);
      part.fire = fire;
      this.particles.push(part);
    }
  }
  update(dt: number) {
    for (const w of this.waves) {
      if (w.life <= 0) continue;
      w.life -= dt;
      const t = Math.max(0, w.life / w.max);
      w.mesh.scale.setScalar(0.5 + (1 - t) * w.size);
      w.mesh.material.opacity = t * 0.55;
      w.mesh.visible = w.life > 0;
    }
    let sc = 0,
      fc = 0;
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life -= dt;
      if (p.life <= 0) {
        this.spare.push(p);
        this.particles[i] = this.particles[this.particles.length - 1];
        this.particles.pop();
        continue;
      }
      const t = p.life / p.max;
      p.p.addScaledVector(p.v, dt);
      p.v.y -= dt * 5;
      this.dummy.position.copy(p.p);
      this.dummy.quaternion.setFromUnitVectors(this.forward, this.normal.copy(p.v).normalize());
      if (p.fire) {
        this.dummy.scale.setScalar(p.size * (0.54 + (1 - t) * 0.82) * Math.min(1, t * 3));
        this.dummy.updateMatrix();
        this.fire.setMatrixAt(fc, this.dummy.matrix);
        this.fire.setColorAt(fc++, this.color.copy(p.color).multiplyScalar(t));
      } else {
        this.dummy.scale.set(p.size * 0.9, p.size * 0.9, p.size * (1.5 + t * 2.2));
        this.dummy.updateMatrix();
        this.sparks.setMatrixAt(sc, this.dummy.matrix);
        this.sparks.setColorAt(sc++, this.color.copy(p.color).multiplyScalar(t));
      }
    }
    this.sparks.count = sc;
    this.fire.count = fc;
    for (const b of [this.sparks, this.fire]) {
      b.instanceMatrix.needsUpdate = true;
      if (b.instanceColor) b.instanceColor.needsUpdate = true;
    }
  }
}
export class CameraJuice {
  roll = 0;
  private kick = new T.Vector2();
  private base = new T.Vector3();
  private velocity = new T.Vector3();
  private force = new T.Vector3();
  private ready = false;
  follow(camera: T.Camera, target: T.Vector3, dt: number) {
    if (!this.ready) {
      this.base.copy(target);
      this.ready = true;
    }
    const h = Math.min(dt, 0.04);
    this.force.copy(target).sub(this.base).multiplyScalar(70).addScaledVector(this.velocity, -16);
    this.velocity.addScaledVector(this.force, h);
    this.base.addScaledVector(this.velocity, h);
    camera.position.copy(this.base);
  }
  impact(x: number, y: number, power: number) {
    this.kick.x += T.MathUtils.clamp(x, -1, 1) * power;
    this.kick.y += T.MathUtils.clamp(y, -1, 1) * power;
  }
  update(camera: T.PerspectiveCamera, bank: number, rolling: boolean, dt: number) {
    this.roll = T.MathUtils.lerp(
      this.roll,
      rolling ? Math.sin(bank) * 0.11 : T.MathUtils.clamp(bank, -0.7, 0.7) * 0.32,
      1 - Math.exp(-dt * 5.5),
    );
    camera.rotateZ(this.roll);
    camera.position.x += this.kick.x;
    camera.position.y += this.kick.y;
    this.kick.multiplyScalar(Math.exp(-dt * 13));
  }
  reset() {
    this.roll = 0;
    this.kick.set(0, 0);
    this.velocity.set(0, 0, 0);
    this.ready = false;
  }
}

// All projectile instances share two meshes; gameplay collision objects remain independent.
type RenderShot = {
  pattern?: number;
  obj: { position: T.Vector3 };
  v: T.Vector3;
  hostile: boolean;
  missile?: boolean;
  mode?: string;
};
export class ProjectileBatch {
  private rockets: T.InstancedMesh;
  private core: T.InstancedMesh;
  private halo: T.InstancedMesh;
  private dummy = new T.Object3D();
  private up = new T.Vector3(0, 1, 0);
  private direction = new T.Vector3();
  private color = new T.Color();
  private capacity = 512;
  constructor(scene: T.Scene) {
    const geo = new T.CylinderGeometry(0.12, 0.12, 2.4, 6);
    this.rockets = new T.InstancedMesh(
      new T.CylinderGeometry(0.3, 0.015, 4.2, 10).translate(0, -3.9, 0),
      new T.MeshBasicMaterial({
        color: 0xffa032,
        transparent: true,
        opacity: 0.92,
        blending: T.AdditiveBlending,
        depthWrite: false,
      }),
      this.capacity,
    );
    this.rockets.count = 0;
    this.rockets.frustumCulled = false;
    this.rockets.instanceMatrix.setUsage(T.DynamicDrawUsage);
    scene.add(this.rockets);
    this.core = new T.InstancedMesh(
      geo,
      new T.MeshBasicMaterial({ color: 0xffffff }),
      this.capacity,
    );
    this.halo = new T.InstancedMesh(
      geo,
      new T.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.22,
        depthWrite: false,
        blending: T.AdditiveBlending,
      }),
      this.capacity,
    );
    for (const mesh of [this.core, this.halo]) {
      mesh.count = 0;
      mesh.frustumCulled = false;
      mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
      scene.add(mesh);
    }
  }
  update(shots: RenderShot[], drive = false) {
    const count = Math.min(shots.length, this.capacity);
    let missiles = 0;
    for (let i = 0; i < count; i++) {
      const s = shots[i],
        width = s.hostile ? 2.3 : s.pattern === 2 ? 3.8 : s.missile ? 2.4 : drive ? 1.85 : 1.32,
        length = s.hostile ? 0.45 : s.missile ? 1.58 : 1.72;
      this.dummy.position.copy(s.obj.position);
      this.dummy.quaternion.setFromUnitVectors(this.up, this.direction.copy(s.v).normalize());
      if (s.missile && !s.hostile) {
        this.dummy.scale.set(1, 1, 1);
        this.dummy.updateMatrix();
        this.rockets.setMatrixAt(missiles++, this.dummy.matrix);
      }
      this.dummy.scale.set(width, length, width);
      this.dummy.updateMatrix();
      this.core.setMatrixAt(i, this.dummy.matrix);
      this.core.setColorAt(
        i,
        this.color.setHex(
          s.hostile
            ? 0xff2548
            : s.pattern === 2
              ? 0xffb14b
              : s.pattern === 1
                ? 0x42f5ff
                : s.missile
                  ? 0xffedbf
                  : drive
                    ? 0xffd569
                    : 0xa1fbff,
        ),
      );
      this.dummy.scale.set(width * 2.7, length * 1.15, width * 2.7);
      this.dummy.updateMatrix();
      this.halo.setMatrixAt(i, this.dummy.matrix);
      this.halo.setColorAt(
        i,
        this.color.setHex(
          s.hostile ? 0xff2648 : s.pattern === 2 || drive || s.missile ? 0xff812a : 0x2bceff,
        ),
      );
    }
    this.rockets.count = missiles;
    if (missiles) this.rockets.instanceMatrix.needsUpdate = true;
    for (const mesh of [this.core, this.halo]) {
      mesh.count = count;
      mesh.instanceMatrix.needsUpdate = true;
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    }
  }
}

// A small localised fresnel pulse appears only at the point of damage.
export class ImpactShimmer {
  private mesh: T.Mesh<T.SphereGeometry, T.ShaderMaterial>;
  private life = 0;
  private direction = new T.Vector3();
  constructor(private player: T.Group) {
    const mat = new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      side: T.FrontSide,
      uniforms: { strength: { value: 0 }, hitDir: { value: new T.Vector3(0, 0, -1) } },
      vertexShader:
        'varying vec3 n;varying vec3 viewN;varying vec3 eye;void main(){n=normalize(position);viewN=normalize(normalMatrix*normal);vec4 p=modelViewMatrix*vec4(position,1.);eye=normalize(-p.xyz);gl_Position=projectionMatrix*p;}',
      fragmentShader:
        'varying vec3 n;varying vec3 viewN;varying vec3 eye;uniform float strength;uniform vec3 hitDir;void main(){float d=max(0.,dot(normalize(n),hitDir));float impactMask=pow(d,7.);float edge=pow(1.-abs(dot(normalize(viewN),normalize(eye))),2.);gl_FragColor=vec4(.28,.88,1.,strength*impactMask*(.24+edge*.76));}',
    });
    this.mesh = new T.Mesh(new T.SphereGeometry(1, 24, 16), mat);
    this.mesh.scale.set(4.4, 1.85, 3.8);
    this.mesh.visible = false;
    player.add(this.mesh);
  }
  hit(source?: T.Vector3) {
    if (source) {
      this.direction.copy(source);
      this.player.worldToLocal(this.direction);
      this.direction.normalize();
    } else this.direction.set(0, 0.2, -1).normalize();
    this.mesh.material.uniforms.hitDir.value.copy(this.direction);
    this.life = 0.22;
    this.mesh.visible = true;
  }
  update(dt: number) {
    this.life = Math.max(0, this.life - dt);
    this.mesh.visible = this.life > 0;
    this.mesh.material.uniforms.strength.value = (this.life / 0.22) * 0.8;
  }
  reset() {
    this.life = 0;
    this.mesh.visible = false;
  }
}
