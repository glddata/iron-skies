import * as T from 'three';
const shared = `uniform sampler2D cloud;uniform float phase,drift,flash;uniform vec3 pilot;varying vec3 P;`;
const sky = `
void main(){
 vec3 d=normalize(P-cameraPosition);
 float y=max(0.,d.y);
 vec2 uv=d.xz/(y+.048)*.074+vec2(phase*.002,0.);
 vec2 n=texture2D(cloud,uv).rg;
 float f=n.r*.77+.23*texture2D(cloud,uv*2.8-.003*phase).r;
 float light=clamp((.67-f)*2.4+.27*n.g,.0,1.);
 vec3 high=mix(vec3(.006,.014,.034),vec3(.078,.195,.323),light*light);
 float glow=exp(-abs(d.x+.38)*3.);
 vec3 sunset=mix(vec3(.21,.32,.41),vec3(2.,.48,.105),glow);
 vec3 col=mix(sunset,high,smoothstep(.003,.115,y+(.51-f)*-.37));
 col+=vec3(5.,1.9,.22)*(1.-smoothstep(.048,.051,length(d.xy-vec2(-.38,.047))));
 col+=vec3(2.7,.63,.12)*glow*exp(-y*28.);
 float u=d.x-.41+y*.36;
 float jag=(texture2D(cloud,vec2(y*4.,.23)).r-.5)*.23;
 col+=flash*vec3(.48,.7,1.)*(exp(-abs(u)*4.)*.65+(1.-smoothstep(.1,.4,y))*exp(-abs(u+jag)*550.)*6.);
 gl_FragColor=vec4(col,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`;
const sea = `uniform vec3 ship;uniform float skim;
void main(){
 vec2 q=P.xz-vec2(0.,drift);
 vec2 a=texture2D(cloud,q*vec2(.018,.052)+phase*.008).rg;
 vec2 b=texture2D(cloud,q*vec2(.008,.013)-phase*.013).rg;
 vec3 N=normalize(cross(dFdx(P),dFdy(P)));
 if(N.y<0.)N=-N;
 N=normalize(N+vec3((a.g-.5)*.55,0.,(b.g-.5)*.75+(a.r-.5)*.38));
 vec3 V=normalize(cameraPosition-P);
 vec3 R=reflect(-V,N);
 float fres=pow(1.-max(0.,dot(V,N)),3.);
 vec3 c=mix(vec3(.003,.031,.053),vec3(.014,.13,.165),clamp(.35+P.y*.56+.35*N.z,0.,1.));
 c+=vec3(.1,.25,.38)*(.08+fres)*(.41+N.z);
 c+=vec3(1.95,.64,.21)*pow(max(0.,dot(R,normalize(vec3(-.38,.09,-1.)))),48.);
 c+=vec3(.58,.83,1.)*pow(max(0.,dot(R,normalize(vec3(.41,.22,-1.)))),14.)*flash;
 float foam=smoothstep(.61,.77,a.r*.38+b.r*.46+P.y*.26);
 foam*=.25+.75*texture2D(cloud,q*vec2(.23,.44)).g;
 float aft=P.z-pilot.z;
 float dx=abs(P.x-pilot.x);
 float track=abs(dx-2.3-aft*.53);
 float white=(1.-smoothstep(.15,1.6,track)) * smoothstep(-2.,2.,aft)*skim;
 c+=vec3(.33,.86,1.)*white*(.4+a.g)*1.4;
 c*=1.-.61*exp(-.1*dx*dx-.08*aft*aft);
 float hull=abs(P.x-ship.x);
 float bow=abs(P.z-ship.z);
 if(ship.y>0.){
  float nearHull=(1.-smoothstep(ship.y,ship.y+6.,hull))*(1.-smoothstep(2.,17.,bow));
  c*=1.-.76*nearHull;
  c+=nearHull*vec3(.87,.09,.03)*smoothstep(.35,.78,a.g);
  foam+=nearHull*(1.-smoothstep(0.,6.,bow))*a.g*2.;
 }
 c+=vec3(.49,.8,.92)*foam;
 c=mix(c,vec3(.19,.29,.36),smoothstep(60.,310.,-P.z));
 gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`;
export class Ocean extends T.Group {
  u;
  rain: T.LineSegments;
  burst: T.Points;
  sky: T.Mesh;
  constructor(cloud: T.Texture, mobile: boolean) {
    super();
    const u = (this.u = {
      cloud: { value: cloud },
      phase: { value: 0 },
      drift: { value: 0 },
      flash: { value: 0 },
      pilot: { value: new T.Vector3() },
      ship: { value: new T.Vector3() },
      skim: { value: 0 },
    });
    const shader = (code: string, frag: string) =>
      new T.ShaderMaterial({
        uniforms: u,
        side: T.DoubleSide,
        vertexShader:
          shared +
          'void main(){vec3 p=position;' +
          code +
          ' P=(modelMatrix*vec4(p,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}',
        fragmentShader: shared + frag,
      });
    this.sky = new T.Mesh(new T.SphereGeometry(610, 32, 20), shader('', sky));
    (this.sky.material as T.Material).depthWrite = false;
    this.sky.renderOrder = -999;
    this.add(this.sky);
    const grid = new T.PlaneGeometry(1, 1, mobile ? 138 : 206, mobile ? 156 : 238);
    const water = new T.Mesh(
      grid,
      shader(
        `
   float k=uv.y;
   p.z=30.-85.*k-310.*pow(k,5.);
   float x=uv.x-.5;p.x=x*(108.+k*k*205.+x*x*(380.+3200.*k*k));
   vec2 r=p.xz-vec2(0.,drift);
   p.y=.34*sin(.44*r.y+.18*r.x+phase)+.31*sin(.81*r.x-.63*r.y+1.2*phase)+.15*sin(1.72*r.y+.91*r.x+phase*2.);
   p.y*=.6+smoothstep(7.,52.,-p.z);
  `,
        sea,
      ),
    );
    water.frustumCulled = false;
    this.add(water);
    const drops = [],
      spray = [];
    for (let i = 0; i < (mobile ? 440 : 900); i++) {
      const x = Math.random() * 96 - 48,
        y = Math.random() * 46,
        z = 16 - Math.random() * 110;
      drops.push(x, y, z, x + 0.18, y - 0.97, z + 0.55);
      const t = Math.random() * 12;
      spray.push(
        (i % 2 ? -1 : 1) * (2.3 + t * 0.53 + Math.random() * 1.3),
        Math.random() * Math.sqrt(t) * 0.78,
        t,
      );
    }
    const geo = (a: number[]) =>
      new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(a, 3));
    this.rain = new T.LineSegments(
      geo(drops),
      new T.LineBasicMaterial({
        color: 0xc9e9ff,
        transparent: true,
        opacity: 0.18,
        depthWrite: false,
      }),
    );
    this.burst = new T.Points(
      geo(spray),
      new T.PointsMaterial({ size: 0.105, color: 0xeefcff, transparent: true, depthWrite: false }),
    );
    this.add(this.rain, this.burst);
  }
  step(dt: number, speed: number, p: T.Vector3, storm: boolean, quiet: boolean) {
    const u = this.u,
      t = (u.phase.value += dt);
    u.drift.value += dt * speed;
    u.pilot.value.copy(p);
    u.skim.value = 1 - T.MathUtils.smoothstep(p.y, 2.8, 4.4);
    const cycle = t % 8.7;
    u.flash.value = quiet
      ? 0
      : (storm ? 1 : 0.3) * Math.exp(-cycle * 5) * (0.7 + 0.3 * Math.cos(cycle * 34));
    this.rain.position.y = -((t * 27) % 22);
    this.rain.position.z = (t * 34) % 14;
    (this.rain.material as T.LineBasicMaterial).opacity = storm ? 0.25 : 0.09;
    this.burst.position.set(p.x, 0, (t * 19) % 1);
    (this.burst.material as T.PointsMaterial).opacity = u.skim.value * 0.76;
  }
}
