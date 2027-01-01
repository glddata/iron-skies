import { sunAxis } from './sunlight';
import * as T from 'three';

// Tileable octave noise baked once. Red carries sediment, green grit, blue erosion.
function noiseMap() {
  const n = 256,
    data = new Uint8Array(n * n * 4);
  let seed = 1781;
  const fields = [4, 8, 16, 32, 64, 128, 256].map((size) => {
    const grid = Float32Array.from(
      { length: size * size },
      () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296,
    );
    return (x: number, y: number) => {
      const u = (x * size) / n,
        v = (y * size) / n,
        i = Math.floor(u),
        j = Math.floor(v);
      const at = (a: number, b: number) => grid[(a & (size - 1)) + size * (b & (size - 1))];
      const sx = u - i,
        sy = v - j;
      return T.MathUtils.lerp(
        T.MathUtils.lerp(at(i, j), at(i + 1, j), sx),
        T.MathUtils.lerp(at(i, j + 1), at(i + 1, j + 1), sx),
        sy,
      );
    };
  });
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      const [a, b, c, d, e, f, g] = fields.map((fn) => fn(x, y)),
        i = (y * n + x) * 4;
      data[i] = 255 * (0.4 * a + 0.25 * b + 0.2 * c + 0.1 * d + 0.05 * e);
      data[i + 1] = 255 * (0.2 * e + 0.3 * f + 0.5 * g);
      data[i + 2] = 255 * Math.abs(c * 0.55 + d * 0.3 + e * 0.15 - 0.5) * 2;
      data[i + 3] = 255;
    }
  const t = new T.DataTexture(data, n, n);
  t.wrapS = t.wrapT = T.RepeatWrapping;
  t.generateMipmaps = true;
  t.minFilter = T.LinearMipMapLinearFilter;
  t.magFilter = T.LinearFilter;
  t.needsUpdate = true;
  return t;
}
export const terrainScroll = { value: 0 };
export function finishSurfaces(m: Record<string, unknown>) {
  const texture = noiseMap();
  for (const name of [
    'rock',
    'rockSolid',
    'hull',
    'plate',
    'edge',
    'enemy',
    'concrete',
    'structure',
    'pipe',
  ]) {
    const mat = m[name] as T.MeshStandardMaterial;
    const stone = name.startsWith('rock'),
      fixed = stone || ['concrete', 'structure', 'pipe'].includes(name);
    mat.customProgramCacheKey = () => (stone ? 'strata' : fixed ? 'weathered' : 'airframe');
    mat.onBeforeCompile = (shader) => {
      shader.uniforms.surfaceNoise = { value: texture };
      shader.uniforms.travel = terrainScroll;
      shader.vertexShader =
        'varying vec3 surfaceP;uniform float travel;\n' +
        shader.vertexShader.replace(
          '#include <project_vertex>',
          `
    vec4 localSurface=vec4(transformed,1.);
    #ifdef USE_INSTANCING
     localSurface=instanceMatrix*localSurface;
    #endif
    surfaceP=${fixed ? '(modelMatrix*localSurface).xyz-vec3(0.,0.,travel)' : 'localSurface.xyz'};
    #include <project_vertex>`,
        );
      shader.fragmentShader =
        'varying vec3 surfaceP;uniform sampler2D surfaceNoise;\n' +
        shader.fragmentShader.replace(
          '#include <color_fragment>',
          `
    #include <color_fragment>
    vec3 sp=surfaceP;
    vec2 st=vec2(sp.x+.34*sp.y,sp.z+.77*sp.y);
    ${
      stone
        ? `
    // Project on all three axes. The longitudinal periods divide the scroll cycle.
    vec3 dxP=dFdx(sp),dyP=dFdy(sp);
    vec3 face=normalize(cross(dxP,dyP));
    vec3 weights=pow(abs(face),vec3(4.));
    weights/=max(.00001,dot(weights,vec3(1.)));
    vec3 q=sp/48.;
    vec3 coarse=texture2D(surfaceNoise,q.zy).rgb*weights.x+
                texture2D(surfaceNoise,q.xz).rgb*weights.y+
                texture2D(surfaceNoise,q.xy).rgb*weights.z;
    vec3 fine=sp/6.;
    vec3 grain=texture2D(surfaceNoise,fine.zy).rgb*weights.x+
               texture2D(surfaceNoise,fine.xz).rgb*weights.y+
               texture2D(surfaceNoise,fine.xy).rgb*weights.z;
    float axis=sp.z+.47*sp.x;
    float shift=texture2D(surfaceNoise,vec2(axis/96.,sp.y/40.)).r;
    float h=sp.y+sp.x*.047+shift*5.+.58*coarse.r+.11*grain.r;
    vec3 bed=texture2D(surfaceNoise,vec2(axis/64.,h/14.)).rgb;
    float striation=texture2D(surfaceNoise,vec2(axis/32.,h/3.)).r;
    float fissure=texture2D(surfaceNoise,vec2(axis/16.+.08*shift,h/54.)).b;
    float crack=(1.-smoothstep(.01,.085,fissure))*smoothstep(.31,.62,coarse.r);
    float seam=(1.-smoothstep(.08,.24,bed.b))*smoothstep(.48,.71,striation);
    float dust=smoothstep(.42,.94,face.y)*smoothstep(.16,.68,grain.r+.18*coarse.r);
    float ochre=smoothstep(.29,.67,bed.r*.77+coarse.r*.23);
    vec3 tint=mix(vec3(.51,.24,.34),vec3(2.54,1.13,.56),ochre);
    float salt=smoothstep(.56,.75,bed.r*.64+striation*.36);
    tint=mix(tint,vec3(2.68,1.78,1.04),salt*.82);
    tint=mix(tint,vec3(1.66,1.12,.84),dust*.84);
    // Cool, iron-rich lower beds contrast with sun-bleached caprock.
    tint*=mix(vec3(.64,.81,1.32),vec3(1.06,1.,.95),smoothstep(-2.,19.,sp.y+4.*coarse.r));
    float cavities=1.-.35*crack-.32*seam;
    diffuseColor.rgb*=tint*cavities*(.38+.54*grain.r+.31*grain.g+.36*striation);
    float relief=.17*coarse.r+.046*grain.r+.027*striation-.019*crack-.017*seam;
    `
        : `
    vec3 wear=texture2D(surfaceNoise,st*${fixed ? '.12' : '1.45'}).rgb;
    float scratch=texture2D(surfaceNoise,st*vec2(8.,.52)).g;
    diffuseColor.rgb*=.72+.39*wear.r+.21*scratch;
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.39,.32,.24),.25*smoothstep(.54,.8,wear.b));
    `
    }`,
        );
      if (stone)
        shader.fragmentShader = shader.fragmentShader
          .replace(
            '#include <roughnessmap_fragment>',
            `
    #include <roughnessmap_fragment>
    roughnessFactor=clamp(.4+.5*smoothstep(.21,.77,coarse.r*.49+grain.g*.24+striation*.27+dust*.26),.4,.9);
   `,
          )
          .replace(
            '#include <normal_fragment_maps>',
            `
    #include <normal_fragment_maps>
    // Surface-gradient bump mapping in view coordinates, independent of mesh UVs.
    vec3 px=-dFdx(vViewPosition),py=-dFdy(vViewPosition);
    vec3 tx=cross(py,normal),ty=cross(normal,px);
    float det=dot(px,tx);
    vec3 gradient=sign(det)*(dFdx(relief)*tx+dFdy(relief)*ty);
    normal=normalize(normal-gradient/max(.00001,abs(det))*.64);
   `,
          )
          .replace(
            '#include <opaque_fragment>',
            `
    vec3 sunView=normalize(mat3(viewMatrix)*vec3(${sunAxis.toArray().join(',')}));
    float backLight=pow(max(0.,dot(-normalize(vViewPosition),sunView)),3.);
    float edgeLight=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.);
    float thinRock=0.;
    #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS == 2
     // Approximate optical thickness along the incoming light. The first
     // occluder wins, so a second ridge behind a thick one stays dark.
     vec3 sc=vDirectionalShadowCoord[1].xyz;
     if(all(greaterThan(sc,vec3(0.)))&&all(lessThan(sc,vec3(1.)))){
      float entry=unpackRGBAToDepth(texture2D(directionalShadowMap[1],sc.xy));
      float thickness=max(0.,sc.z-entry)*439.;
      thinRock=smoothstep(.12,.52,thickness)*exp(-thickness*.53)*(.35+.65*striation);
     }
    #endif
    outgoingLight+=.1*vec3(1.,.28,.075)*thinRock*backLight*(.3+edgeLight*3.);
    #include <opaque_fragment>
   `,
          );
    };
  }
}
