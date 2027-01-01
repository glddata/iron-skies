import * as T from 'three';
import type { Reactor } from './reactor';

// Armoured vanes fan forward on boost. The gold outer rails deploy only at full power.
export class ShieldRig {
  private field = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
    uniforms: {
      tier: { value: 0 },
      charge: { value: 0 },
      clock: { value: 0 },
      impact: { value: 0 },
      cool: { value: 0 },
      gold: { value: 0 },
    },
    vertexShader: `varying vec3 unitP,N,E;
   void main(){unitP=position;N=normalMatrix*normal;vec4 p=modelViewMatrix*vec4(position,1.);E=-p.xyz;gl_Position=projectionMatrix*p;}`,
    fragmentShader: `varying vec3 unitP,N,E;
   uniform float tier,charge,clock,impact,cool,gold;
   void main(){
    vec3 p=normalize(unitP);
    float f=clamp(1.-abs(dot(normalize(N),normalize(E))),0.,1.);
    float arc=atan(p.y,p.x);
    float gaps=smoothstep(.03,.15,abs(sin(arc*6.)));
    float pulse=pow(.5+.5*cos(arc*4.-clock*3.),6.);
    // Measure distance to the silhouette in pixels, even on the flattened top.
    float facing=1.-f;
    float inset=facing/max(.0001,2.*fwidth(facing));
    float outer=1.-smoothstep(.6,2.4,inset);
    float inner=1.-smoothstep(.35,1.55,abs(inset-6.));
    float sweep=pow(.5+.5*cos(16.*p.z+clock*5.),12.);
    float ready=step(.5,tier);
    vec3 col=mix(vec3(.11,.42,.92),vec3(.03,1.,.71),ready);
    col=mix(col,vec3(.025,.82,1.55),step(1.5,tier));
    col=mix(col,vec3(1.65,1.05,.27),gold);
    col=mix(col,vec3(.27,.38,.52),cool);
    float energy=(.42+charge*.48+ready*.27);
    float alpha=outer*(.51+gaps*.64+pulse*.37)+inner*gaps*step(1.5,tier)*.72;
    alpha+=pow(f,1.45)*(.047+sweep*.09+impact);
    alpha+=step(.75,charge)*pulse*f*.15;
    gl_FragColor=vec4(col,clamp(energy*alpha,0.,1.));
   }`,
  });
  private shell = new T.Mesh(new T.SphereGeometry(1, 56, 32), this.field);
  private vanes: T.Mesh[] = [];
  private wings: T.Group[] = [];
  private edge = new T.MeshBasicMaterial({
    color: 0x35ffda,
    transparent: true,
    depthWrite: false,
    side: T.DoubleSide,
    blending: T.AdditiveBlending,
  });
  private gold = new T.MeshBasicMaterial({ color: 0xffde75, toneMapped: false });
  private deployment = 0;
  private time = 0;
  private surge = 0;
  constructor(ship: T.Group) {
    this.shell.name = 'kinetic-envelope';
    this.shell.renderOrder = 4;
    ship.add(this.shell);
    const vane = new T.Shape();
    vane.moveTo(0, 0.03);
    vane.lineTo(0.27, 0.42);
    vane.lineTo(0.94, 0.13);
    vane.lineTo(0.75, -0.09);
    vane.lineTo(0.22, 0.22);
    vane.closePath();
    const plate = new T.ExtrudeGeometry(vane, { depth: 0.14, bevelEnabled: false });
    const rail = new T.BoxGeometry(2, 0.14, 0.57),
      barrel = new T.CylinderGeometry(0.085, 0.15, 2.3, 8);
    const steel = new T.MeshStandardMaterial({ color: 0x536779, roughness: 0.34, metalness: 0.38 });
    for (const sign of [-1, 1]) {
      for (let i = 0; i < 4; i++) {
        const o = new T.Mesh(plate, this.edge);
        o.scale.x = sign;
        ship.add(o);
        this.vanes.push(o);
      }
      const wing = new T.Group();
      wing.scale.x = sign;
      ship.add(wing);
      this.wings.push(wing);
      const arm = new T.Mesh(rail, steel);
      arm.position.x = 1;
      wing.add(arm);
      const stripe = new T.Mesh(rail, this.gold);
      stripe.position.set(1, 0.09, 0.28);
      stripe.scale.set(1, 0.39, 0.12);
      wing.add(stripe);
      for (const x of [1.5, 1.87]) {
        const gun = new T.Mesh(barrel, steel);
        gun.rotation.x = -Math.PI / 2;
        gun.position.set(x, 0, -0.52);
        wing.add(gun);
        const core = new T.Mesh(barrel, this.gold);
        core.rotation.x = -Math.PI / 2;
        core.scale.set(0.83, 0.12, 0.83);
        core.position.set(x, 0, 0.69);
        wing.add(core);
      }
    }
  }
  update(r: Reactor, boost: boolean, dt: number, evading = false) {
    this.time += dt;
    this.deployment = T.MathUtils.damp(this.deployment, !evading && r.canRam(0) ? 1 : 0, 15, dt);
    this.surge = T.MathUtils.damp(this.surge, r.active ? 1 : 0, 11, dt);
    const d = this.deployment;
    const u = this.field.uniforms;
    u.tier.value = evading ? 0 : r.canRam(1) ? 2 : r.canRam(0) ? 1 : 0;
    u.charge.value = r.shield / 100;
    u.clock.value = this.time;
    u.impact.value = r.guard * 3;
    u.gold.value = +r.active;
    u.cool.value = +(r.ramCD > 0 || evading);
    this.shell.visible = r.shield > 0 || r.guard > 0;
    this.shell.scale.set(
      4.3 + 0.64 * d + this.surge,
      0.98 + 1.06 * d + 0.44 * u.charge.value,
      4.1 + d * (boost ? 2.6 : 1.6),
    );
    this.shell.position.z = -d * 0.64;
    this.edge.color.setHex(r.active ? 0xffdf85 : r.ramCD > 0 ? 0x647e91 : 0x37ffda);
    this.edge.opacity = 0.4 + 0.36 * d + 0.12 * Math.sin(this.time * (r.shield > 74 ? 18 : 5));
    this.vanes.forEach((v, j) => {
      const i = j % 4,
        s = j < 4 ? -1 : 1;
      v.visible = r.shield > i * 25;
      v.position.set(
        s * (0.26 + i * 0.97 + d * 0.13),
        0.94 - i * 0.12 + d * 0.64,
        -0.87 + i * 0.28 - d * (3.6 - i * 0.29),
      );
      v.rotation.y = -s * (0.18 + d * 0.46);
      v.rotation.x = 0.1 + d * 0.34;
      v.scale.y = 0.45 + d * 0.98 + r.shield * 0.004;
    });
    this.wings.forEach((w, i) => {
      const s = i === 0 ? -1 : 1;
      w.visible = this.surge > 0.025;
      w.position.set(s * (1.75 + this.surge * 1.5), 0.15 + 0.27 * this.surge, 0.56);
      w.scale.x = s * this.surge;
      w.rotation.z = s * this.surge * 0.22;
    });
  }
}
