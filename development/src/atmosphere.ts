import * as T from 'three';

// A tileable cloud field with the slope towards the sun baked into the green channel.
export function cloudMap() {
  const n = 512,
    field = new Float32Array(n * n),
    data = new Uint8Array(n * n * 4);
  let seed = 873;
  const random = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  for (let size = 4, amp = 0.48; size <= n; size *= 2, amp *= 0.54) {
    const grid = Float32Array.from({ length: size * size }, random);
    const read = (x: number, y: number) => grid[(x & (size - 1)) + size * (y & (size - 1))];
    for (let y = 0; y < n; y++)
      for (let x = 0; x < n; x++) {
        const u = (x * size) / n,
          v = (y * size) / n,
          i = Math.floor(u),
          j = Math.floor(v);
        const a = T.MathUtils.smoothstep(u - i, 0, 1),
          b = T.MathUtils.smoothstep(v - j, 0, 1);
        field[x + y * n] +=
          amp *
          T.MathUtils.lerp(
            T.MathUtils.lerp(read(i, j), read(i + 1, j), a),
            T.MathUtils.lerp(read(i, j + 1), read(i + 1, j + 1), a),
            b,
          );
      }
  }
  for (let i = 0; i < field.length; i++) {
    const a = field[i],
      b = field[(i + field.length - 2 * n - 3) % field.length];
    data[i * 4] = Math.min(255, a * 255);
    data[i * 4 + 1] = T.MathUtils.clamp(126 + (a - b) * 1050, 0, 255);
    data[i * 4 + 3] = 255;
  }
  const tex = new T.DataTexture(data, n, n);
  tex.wrapS = tex.wrapT = T.RepeatWrapping;
  tex.magFilter = T.LinearFilter;
  tex.minFilter = T.LinearMipmapLinearFilter;
  tex.generateMipmaps = true;
  tex.needsUpdate = true;
  return tex;
}

export const skyTime = { value: 0 };
export const skyFragment = `
 uniform sampler2D clouds;
 uniform float skyTime;
 varying vec3 vDirection;
 uniform vec3 zenith,dusk,horizon,sunDirection;
 void main(){
  vec3 d=normalize(vDirection);
  float h=max(.0,d.y);
  float sunDist=length(d-sunDirection);
  float glow=exp(-sunDist*3.9);
  vec3 c=mix(horizon,dusk,smoothstep(.0,.42,h));
  c=mix(c,zenith,smoothstep(.21,.76,h));
  c+=vec3(1.,.29,.085)*glow*1.65;
  vec2 p=d.xz/(h+.038)*vec2(.085,.14)+vec2(.0028*skyTime,.0007*skyTime);
  vec2 a=texture2D(clouds,p).rg;
  vec2 b=texture2D(clouds,p*2.7+vec2(.31,skyTime*.001)).rg;
  float mass=a.r*.82+b.r*.18;
  float density=smoothstep(.39,.61,mass)*smoothstep(.02,.13,h);
  float fringe=1.-smoothstep(.43,.58,mass);
  vec3 under=mix(vec3(.29,.125,.116),vec3(.048,.033,.114),smoothstep(.03,.46,h));
  vec3 rim=vec3(1.,.33,.14)*(.13+glow*2.9)*(fringe+.48*max(.0,a.g-.36));
  c=mix(c,under*(1.17-mass*.83)+rim,density*.93);
  c+=vec3(1.,.54,.18)*exp(-sunDist*13.)*.9;
  c=mix(c,vec3(9.,5.,1.85),(1.-smoothstep(.064,.066,sunDist))*(1.-density*.79));
  // Cool high cirrus and a darker lower hemisphere for the reflection probe.
  float veil=smoothstep(.48,.68,texture2D(clouds,p*vec2(.8,3.)+vec2(.1,.33)).r);
  c+=vec3(.29,.105,.083)*veil*smoothstep(.12,.38,h)*(.28+glow);
  c=mix(vec3(.054,.022,.035),c,smoothstep(-.31,.015,d.y));
  gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }`;
