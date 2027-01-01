import * as T from 'three';
import { floorAt } from './canyon-profile';
import { vapour } from './aftermath';

type Vent = { strip: T.Object3D; x: number; z: number; top: number };
const limit = T.MathUtils.clamp;
export function pressure(height: number, load: number) {
  return (1 - T.MathUtils.smoothstep(height, 3.5, 8)) * (0.18 + 0.82 * load);
}

// Separate from combat smoke. A deterministic stream keeps cosmetic debris
// independent of the random sequence used to spawn formations.
export class Wake {
  private shutters: T.InstancedMesh;
  private alpha = new T.InstancedBufferAttribute(new Float32Array(320), 1);
  private clouds: T.InstancedMesh;
  private dummy = new T.Object3D();
  private tint = new T.Color();
  private point = new T.Vector3();
  private wings: T.Object3D[];
  private particles = Array.from({ length: 320 }, () => ({
    p: new T.Vector3(),
    v: new T.Vector3(),
    life: 0,
    max: 1,
    width: 1,
    height: 1,
    angle: 0,
    opacity: 0,
    colour: 0,
    kind: 0,
  }));
  private seed = 92;
  private next = 0;
  private timer = 0;
  private load = 0;
  private random() {
    this.seed = (Math.imul(1664525, this.seed) + 1013904223) >>> 0;
    return this.seed / 4294967296;
  }
  constructor(
    scene: T.Scene,
    private ship: T.Group,
    private vents: Vent[],
    private yards: T.Group[] = [],
  ) {
    this.wings = [ship.getObjectByName('wing-1')!, ship.getObjectByName('wing1')!];
    // The vanes stay inside the existing hazard footprint.
    this.shutters = new T.InstancedMesh(
      new T.BoxGeometry(0.47, 0.12, 3.45),
      new T.MeshStandardMaterial({ color: 0x82757b, roughness: 0.56, metalness: 0.42 }),
      Math.max(1, vents.length * 7),
    );
    this.shutters.count = 0;
    this.shutters.frustumCulled = false;
    this.shutters.instanceMatrix.setUsage(T.DynamicDrawUsage);
    scene.add(this.shutters);
    const geo = new T.PlaneGeometry();
    geo.setAttribute('density', this.alpha);
    const material = new T.ShaderMaterial({
      uniforms: { smoke: { value: vapour(() => this.random()) } },
      transparent: true,
      depthWrite: false,
      vertexShader: `
    attribute float density;
    varying vec4 tint;
    varying vec2 tex;
    void main(){
     vec4 p=modelViewMatrix*instanceMatrix*vec4(position,1.);
     tex=uv;
     tint=vec4(instanceColor,density*(1.-smoothstep(92.,190.,-p.z)));
     gl_Position=projectionMatrix*p;
    }`,
      fragmentShader: `
    uniform sampler2D smoke;
    varying vec4 tint;
    varying vec2 tex;
    void main(){
     gl_FragColor=vec4(tint.rgb,tint.a*texture2D(smoke,tex).a);
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
    }`,
    });
    this.clouds = new T.InstancedMesh(geo, material, 320);
    // Bind instanceColor before the empty hangar draw compiles the shader.
    this.clouds.setColorAt(0, this.tint);
    this.clouds.count = 0;
    this.clouds.frustumCulled = false;
    this.clouds.instanceMatrix.setUsage(T.DynamicDrawUsage);
    scene.add(this.clouds);
  }
  reset() {
    this.timer = this.load = this.clouds.count = this.shutters.count = 0;
    for (const p of this.particles) p.life = 0;
  }
  private emit(
    kind: number,
    x: number,
    y: number,
    z: number,
    vx: number,
    vy: number,
    vz: number,
    width: number,
    height: number,
    angle: number,
    colour: number,
    alpha: number,
    life: number,
  ) {
    const p = this.particles[this.next++ % this.particles.length];
    p.p.set(x, y, z);
    p.v.set(vx, vy, vz);
    p.life = p.max = life;
    p.width = width;
    p.height = height;
    p.angle = angle;
    p.colour = colour;
    p.opacity = alpha;
    p.kind = kind;
  }
  update(dt: number, speed: number, travel: number, time: number, heat: number, rolling: boolean) {
    const ship = this.ship,
      pos = ship.position,
      bank = ship.rotation.z;
    const g = rolling ? 1 : Math.max(Math.abs(Math.sin(bank)) * 1.8, Math.abs(ship.rotation.x) * 4);
    this.load = T.MathUtils.damp(
      this.load,
      T.MathUtils.smoothstep(g, 0.36, 0.96) * (0.62 + 0.38 * heat),
      14,
      dt,
    );
    let vanes = 0;
    for (const v of this.vents) {
      const z = v.strip.position.z + v.z;
      if (z > 14 || z < -164) continue;
      const pressure =
        heat * (1 - T.MathUtils.smoothstep(Math.hypot(pos.x - v.x, pos.y - v.top, z), 4, 18));
      const open = T.MathUtils.smoothstep(
        0.5 + 0.5 * Math.sin(time * 2.8 + v.x) + pressure,
        0.19,
        0.62,
      );
      this.dummy.scale.setScalar(1);
      this.dummy.rotation.z = open * 1.25;
      for (let i = -3; i <= 3; i++) {
        this.dummy.position.set(v.x + i * 0.525, v.top + 0.09, z);
        this.dummy.updateMatrix();
        this.shutters.setMatrixAt(vanes++, this.dummy.matrix);
      }
    }
    this.shutters.count = vanes;
    this.shutters.instanceMatrix.needsUpdate = true;
    this.timer += dt;
    while (this.timer >= 1 / 36) {
      this.timer -= 1 / 36;
      const ground = floorAt(travel - 1, pos.x),
        wash = pressure(pos.y - ground, heat);
      for (let j = 0; j < 2; j++) {
        const s = 2 * j - 1;
        if (this.load > 0.03) {
          const p = this.point.set(
            s * (0.52 + this.random() * 1.46),
            0.51,
            -0.9 + this.random() * 0.9,
          );
          this.wings[j].localToWorld(p);
          this.emit(
            1,
            p.x,
            p.y,
            p.z,
            s * 1.2,
            0.47,
            0,
            2.72,
            1.1,
            bank,
            0xe6f9ff,
            0.72 * this.load,
            0.18,
          );
        }
        if (wash > 0.035) {
          const x = pos.x + s * (2.55 + this.random() * 2.8),
            y = floorAt(travel + 2, x);
          this.emit(
            2,
            x,
            y + 0.68,
            -2,
            s * (5 + wash * 19),
            3 + wash * 10,
            1,
            6 + wash * 4,
            5.3,
            s * 0.28,
            this.random() < 0.5 ? 0xffb878 : 0xcd7950,
            0.74 * wash,
            0.58,
          );
          if (wash > 0.5)
            this.emit(
              3,
              x,
              y + 0.3,
              -2,
              s * (8 + this.random() * 11),
              5 + this.random() * 9,
              1,
              0.12 + this.random() * 0.3,
              0.13,
              s * 0.42,
              0xffc18a,
              0.98,
              0.47,
            );
        }
      }
      // Chimneys follow the same recycled strips as the ore conveyors.
      for (const yard of this.yards) {
        const z = yard.position.z - 47;
        if (z > 8 || z < -175) continue;
        for (let j = 0; j < 2; j++) {
          const side = j * 2 - 1;
          if (this.random() < 0.34)
            this.emit(
              4,
              side * 32,
              18.78,
              z,
              -side * (4 + Math.sin(time * 2)) + this.random(),
              6 + this.random() * 4,
              1,
              8,
              8,
              side * 0.5,
              this.random() < 0.5 ? 0x615060 : 0x322c3c,
              0.52,
              2.9,
            );
        }
      }
      for (const v of this.vents) {
        const z = v.strip.position.z + v.z;
        if (z > 12 || z < -162) continue;
        const pulse = 0.5 + 0.5 * Math.sin(time * 2.8 + v.x);
        const side = Math.sign(v.x - pos.x) || 1;
        const near =
          heat * (1 - T.MathUtils.smoothstep(Math.hypot(pos.x - v.x, pos.y - v.top, z), 4, 18));
        if (near > 0.13) {
          this.emit(
            3,
            v.x,
            v.top,
            z,
            side * this.random() * 15,
            this.random() * 12,
            6,
            0.56,
            0.12,
            0.6,
            0xffb563,
            1,
            0.46,
          );
        }
        if (pulse > 0.38 || near > 0.1)
          this.emit(
            0,
            v.x,
            v.top,
            z,
            side * (1.6 + near * 16) + this.random() - 0.5,
            3 + pulse * 4 + near * 7,
            near * 6,
            3.25 + near * 5,
            4.7 + near * 4,
            side * 0.22,
            0xffe3ce,
            0.225 * pulse + 0.47 * near,
            1.44,
          );
      }
    }
    let count = 0;
    const obj = this.dummy;
    for (const p of this.particles) {
      if (p.life <= 0) continue;
      p.life -= dt;
      const a = limit(1 - p.life / p.max, 0, 1);
      if (p.kind === 3) p.v.y -= dt * 28;
      if (p.kind === 0 && heat > 0.25) {
        const dx = p.p.x - pos.x;
        const strength =
          heat * (1 - T.MathUtils.smoothstep(Math.hypot(dx, p.p.y - pos.y, p.p.z), 2, 15));
        p.v.x += Math.sign(dx) * strength * dt * 115;
        p.v.z += dt * strength * 94;
      }
      p.p.addScaledVector(p.v, dt);
      p.p.z += speed * dt * (p.kind === 1 ? 0.42 : p.kind === 2 ? 0.69 : 1);
      if (p.p.z > 14) {
        p.life = 0;
        continue;
      }
      obj.position.copy(p.p);
      obj.rotation.z = p.angle + (p.kind === 1 ? 0 : a * (p.kind === 3 ? 4 : 0.65));
      const scale = p.kind === 3 ? 1 : p.kind === 1 ? 0.84 + a * 0.6 : 0.36 + a * 1.56;
      obj.scale.set(p.width * scale, p.height * scale, 1);
      obj.updateMatrix();
      this.clouds.setMatrixAt(count, obj.matrix);
      this.clouds.setColorAt(count, this.tint.setHex(p.colour));
      this.alpha.setX(count++, p.opacity * Math.min(1, a * 9) * (1 - a));
    }
    this.clouds.count = count;
    this.alpha.needsUpdate = true;
    this.clouds.instanceMatrix.needsUpdate = true;
    if (this.clouds.instanceColor) this.clouds.instanceColor.needsUpdate = true;
  }
}
