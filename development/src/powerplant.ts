import * as T from 'three';

// Both surfaces share the same standing shock train. Advection moves the
// turbulent edges downstream without sliding the compression nodes.
const vertexShader = `
 uniform float power,time;
 varying vec2 tex;
 varying float compression;
 void main(){
  tex=uv;
  float t=1.-uv.y;
  float a=6.283185*uv.x;
  float flow=t*34.-time*29.;
  float cell=t*(13.+power*14.)+t*t*4.+.14*sin(time*13.);
  compression=.5+.5*cos(cell);
  float noise=sin(3.*a+flow)*.072+sin(7.*a+flow*1.67)*.039;
  float radius=(1.-.53*t-.44*t*t)*(1.-.39*compression+noise*t);
  vec3 p=position;
  p.xz*=radius*(.93+.33*power);
  p.x+=t*t*.063*sin(flow);
  p.y=-t*(.72+power*6.25+.075*sin(time*47.));
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
 }`;
const fragmentShader = `
 uniform float power,time,core,drive;
 varying vec2 tex;
 varying float compression;
 void main(){
  float t=1.-tex.y;
  float node=pow(compression,3.);
  vec3 cold=mix(vec3(.055,.15,1.),vec3(.05,.83,1.),node);
  vec3 hot=mix(vec3(.19,.89,1.),vec3(1.),node);
  vec3 colour=mix(cold,hot,core);
  colour=mix(colour,mix(vec3(1.,.21,.025),vec3(1.,.94,.55),core),drive);
  float fade=(1.-smoothstep(.45,1.,t))*(1.-.54*t);
  gl_FragColor=vec4(colour*(1.35+power*2.1),fade*(.12+.52*power)*(.26+node*.7+core*.43));
 }`;

export class Powerplant {
  private power = { value: 0 };
  private time = { value: 0 };
  private drive = { value: 0 };
  private lights: T.Mesh[] = [];
  private bounce = new T.PointLight(0x24bfff, 0, 34, 1.65);
  private nozzles: T.Object3D[] = [];
  private projected = new T.Vector3();
  readonly jets = [new T.Vector4(), new T.Vector4()];
  get load() {
    return this.power.value;
  }
  constructor(ship: T.Group) {
    this.bounce.position.set(0, 0.12, 4.35);
    ship.add(this.bounce);
    const shell = (core: number) =>
      new T.ShaderMaterial({
        uniforms: { power: this.power, time: this.time, drive: this.drive, core: { value: core } },
        transparent: true,
        depthWrite: false,
        blending: T.AdditiveBlending,
        side: T.DoubleSide,
        forceSinglePass: true,
        vertexShader,
        fragmentShader,
      });
    const outer = shell(0),
      inner = shell(1);
    const tube = new T.CylinderGeometry(0.47, 0.47, 1, 20, 96, true),
      lamp = new T.SphereGeometry(0.062, 6, 4);
    const strobe = new T.MeshBasicMaterial({ color: 0xe6fcff, toneMapped: false });
    for (const s of [-1, 1]) {
      const nozzle = ship.getObjectByName('nozzle' + s)!;
      this.nozzles.push(nozzle);
      for (const material of [outer, inner]) {
        const o = new T.Mesh(tube, material);
        o.rotation.x = -Math.PI / 2;
        o.position.z = 0.45;
        if (material === inner) o.scale.set(0.51, 0.91, 0.51);
        o.frustumCulled = false;
        nozzle.add(o);
      }
      const light = new T.Mesh(lamp, strobe);
      light.position.set(s * 2.62, 0.035, -0.82);
      ship.getObjectByName('wing' + s)!.add(light);
      this.lights.push(light);
    }
  }
  project(camera: T.Camera) {
    const p = this.projected;
    for (let i = 0; i < 2; i++) {
      const nozzle = this.nozzles[i],
        line = this.jets[i];
      nozzle.updateWorldMatrix(true, false);
      p.set(0, 0, 0.45).applyMatrix4(nozzle.matrixWorld).project(camera);
      line.x = 0.5 + 0.5 * p.x;
      line.y = 0.5 + 0.5 * p.y;
      p.set(0, 0, 3.2 + this.load * 5.9)
        .applyMatrix4(nozzle.matrixWorld)
        .project(camera);
      line.z = 0.5 + 0.5 * p.x;
      line.w = 0.5 + 0.5 * p.y;
    }
  }
  update(dt: number, power: number | boolean, drive = false) {
    this.time.value += dt;
    this.power.value = T.MathUtils.damp(this.load, Math.pow(Number(power), 2), 13, dt);
    this.drive.value = T.MathUtils.damp(this.drive.value, Number(drive), 14, dt);
    this.bounce.color.setHex(drive ? 0xff8225 : 0x27baff);
    this.bounce.intensity = 2 + this.load * (113 + 8 * Math.sin(this.time.value * 41));
    const phase = this.time.value % 1.55;
    for (const l of this.lights) l.visible = phase < 0.055 || (phase > 0.15 && phase < 0.21);
  }
}
