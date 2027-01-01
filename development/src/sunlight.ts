import * as T from 'three';

// The aircraft stays near the origin, so the two light-space grids never
// chase the camera. Three sorts shadow-casting lights before fill lights.
export const sunAxis = new T.Vector3(-0.48, 0.405, -1).normalize();
const signature = '// IRON SKIES nested sunlight';
function installSunBlend() {
  const chunk = T.ShaderChunk.lights_fragment_begin;
  if (chunk.includes(signature)) return;
  const marker = 'getDirectionalLightInfo( directionalLight, directLight );';
  if (!chunk.includes(marker)) throw Error('Unsupported Three.js directional light shader');
  T.ShaderChunk.lights_fragment_begin = chunk.replace(
    marker,
    marker +
      `
  ${signature}
  #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS == 2 && UNROLLED_LOOP_INDEX < 2
   {
    vec3 uvLight=abs(vDirectionalShadowCoord[0].xyz-.5);
    float wide=smoothstep(.375,.475,max(uvLight.x,max(uvLight.y,uvLight.z)));
    directLight.color*=UNROLLED_LOOP_INDEX==0?1.-wide:wide;
   }
  #endif
 `,
  );
}
export function sunlight(scene: T.Scene, resolution = 2048) {
  installSunBlend();
  function key(z: number, y: number, width: number, height: number, res: number, bias: number) {
    const sun = new T.DirectionalLight(0xffc594, 5.4);
    sun.target.position.set(0, y, z);
    sun.position.copy(sunAxis).multiplyScalar(215).add(sun.target.position);
    sun.castShadow = true;
    const shadow = sun.shadow;
    shadow.mapSize.set(res, res);
    shadow.radius = 1.6;
    shadow.bias = -bias;
    shadow.normalBias = width * 0.00086;
    Object.assign(shadow.camera, {
      left: -width,
      right: width,
      top: height,
      bottom: -height,
      near: 1,
      far: 440,
    });
    shadow.camera.updateProjectionMatrix();
    scene.add(sun.target, sun);
    return sun;
  }
  const near = key(-13, 8, 45, 34, resolution, 0.00012);
  const far = key(-106, 20, 124, 99, resolution, 0.00035);
  scene.add(new T.HemisphereLight(0x97aeff, 0x502433, 0.65));
  const rim = new T.DirectionalLight(0x8cb6ff, 1.06);
  rim.position.set(55, 45, 55);
  scene.add(rim);
  const bounce = new T.DirectionalLight(0xff8264, 0.31);
  bounce.position.set(-50, 15, 30);
  scene.add(bounce);
  return { near, far };
}

// Capture once, before attaching gameplay objects. Reflections retain the
// starting cloud positions while the sky itself continues to move.
export function skyReflection(renderer: T.WebGLRenderer, sky: T.Mesh) {
  const parent = sky.parent,
    stage = new T.Scene(),
    gen = new T.PMREMGenerator(renderer);
  stage.add(sky);
  try {
    return gen.fromScene(stage, 0, 0.1, 1000, { size: 128 });
  } finally {
    stage.remove(sky);
    parent?.add(sky);
    gen.dispose();
    renderer.resetState();
  }
}
