import * as T from 'three';

// A rolling shell of soot masks the bright centre as the pressure drops.
// Fixed pool, one shared shader and one draw call for all active detonations.
export class Fireballs {
  private slots = Array.from({ length: 20 }, () => ({ p: new T.Vector3(), life: 0, size: 1 }));
  private batch: T.InstancedMesh;
  private age = new T.InstancedBufferAttribute(new Float32Array(20), 1);
  private dummy = new T.Object3D();
  private cursor = 0;
  constructor(scene: T.Scene) {
    const plane = new T.PlaneGeometry(2, 2);
    plane.setAttribute('age', this.age);
    const material = new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      vertexShader: `
    attribute float age;
    varying float t;
    varying vec2 q;
    void main(){
     q=position.xy;t=age;
     vec4 centre=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);
     centre.xy+=q*instanceMatrix[0].x;
     gl_Position=projectionMatrix*centre;
    }`,
      fragmentShader: `
    varying vec2 q;
    varying float t;
    float hash(vec2 p){
     vec3 a=fract(p.xyx*vec3(.1031,.11369,.13787));
     a+=dot(a,a.yzx+19.19);
     return fract((a.x+a.y)*a.z);
    }
    float noise(vec2 p){
     vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
     return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),
       mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
    }
    void main(){
     float r=length(q);
     if(r>1.)discard;
     vec2 uv=q*(4.8-t*2.)-vec2(0.,2.7*t);
     float billow=.59*noise(uv)+.28*noise(uv*2.4)+.13*noise(uv*5.);
     float edge=r+.58*(billow-.5);
     float hot=1.12-edge*.74-t*1.22+(billow-.5)*1.35;
     vec3 c=mix(vec3(.039,.023,.035),vec3(1.7,.105,.008),smoothstep(.05,.42,hot));
     c=mix(c,vec3(3.4,1.18,.065),smoothstep(.42,.74,hot));
     c=mix(c,vec3(4.,3.25,1.6),smoothstep(.75,1.08,hot));
     float a=(1.-smoothstep(.62,.88,edge))*(1.-smoothstep(.46,1.,t));
     gl_FragColor=vec4(c,a*.93);
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
    }`,
    });
    this.batch = new T.InstancedMesh(plane, material, this.slots.length);
    this.batch.count = 0;
    this.batch.frustumCulled = false;
    this.batch.renderOrder = 2;
    this.batch.instanceMatrix.setUsage(T.DynamicDrawUsage);
    scene.add(this.batch);
  }
  ignite(p: T.Vector3, size: number) {
    const b = this.slots[this.cursor++ % this.slots.length];
    b.p.copy(p);
    b.p.z += size * 0.54;
    b.size = size;
    b.life = 1;
  }
  reset() {
    for (const b of this.slots) b.life = 0;
    this.batch.count = 0;
  }
  update(dt: number, speed: number) {
    let n = 0;
    for (const b of this.slots) {
      if (b.life <= 0) continue;
      b.life -= dt / (0.36 + b.size * 0.045);
      b.p.y += dt * b.size * 0.66;
      b.p.z += dt * speed;
      if (b.life <= 0 || b.p.z > 6) {
        b.life = 0;
        continue;
      }
      this.dummy.position.copy(b.p);
      this.dummy.scale.setScalar(b.size * (1 - 0.84 * b.life ** 5));
      this.dummy.updateMatrix();
      this.batch.setMatrixAt(n, this.dummy.matrix);
      this.age.setX(n++, 1 - b.life);
    }
    this.batch.count = n;
    if (n) {
      this.batch.instanceMatrix.needsUpdate = true;
      this.age.needsUpdate = true;
    }
  }
}
