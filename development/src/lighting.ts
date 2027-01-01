import * as T from 'three';
import { sunAxis, sunlight } from './sunlight';
import { meter, shafts, contacts, resolve } from './optics';

const vertexShader = 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';
const buffer = () => new T.WebGLRenderTarget(1, 1, { type: T.HalfFloatType, depthBuffer: false });
type Signal = { value: number };

export class Lighting {
  private cam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  private size = new T.Vector2();
  private hdr = new T.WebGLRenderTarget(1, 1, {
    type: T.HalfFloatType,
    depthTexture: new T.DepthTexture(1, 1),
  });
  private fog = buffer();
  private occlusion = buffer();
  private current = buffer();
  private previous = buffer();
  private quad = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial());
  private scatter: T.ShaderMaterial;
  private combine: T.ShaderMaterial;
  private contact: T.ShaderMaterial;
  private exposure: T.ShaderMaterial;
  private enabled: boolean;
  private lastTime = 0;
  constructor(
    private renderer: T.WebGLRenderer,
    private camera: T.PerspectiveCamera,
    private sun: ReturnType<typeof sunlight>,
    dust: T.Texture,
    travel: Signal,
    private clock: Signal,
  ) {
    this.enabled = renderer.extensions.has('EXT_color_buffer_float');
    // Seed adaptation explicitly. Never sample a texture before it has storage.
    if (this.enabled) {
      const saved = renderer.getRenderTarget();
      renderer.setRenderTarget(this.previous);
      renderer.clear();
      renderer.setRenderTarget(this.current);
      renderer.clear();
      renderer.setRenderTarget(saved);
    }
    this.quad.frustumCulled = false;
    this.quad.material.dispose();
    const common = {
      image: { value: this.hdr.texture },
      pixel: { value: new T.Vector2() },
      zTex: { value: this.hdr.depthTexture },
      invP: { value: camera.projectionMatrixInverse },
    };
    const pass = (fragmentShader: string, extra: Record<string, T.IUniform> = {}) =>
      new T.ShaderMaterial({
        vertexShader,
        fragmentShader,
        depthTest: false,
        depthWrite: false,
        uniforms: { ...common, ...extra },
      });
    this.exposure = pass(meter, { previous: { value: null }, dt: { value: 0 } });
    this.scatter = pass(shafts, {
      atlas: { value: null },
      marine: { value: 0 },
      shadowX: { value: sun.far.shadow.matrix },
      axis: { value: sunAxis },
      world: { value: camera.matrixWorld },
      travel,
      clock,
      dust: { value: dust },
    });
    this.contact = pass(contacts);
    this.combine = pass(resolve, {
      heat: { value: 0 },
      jets: { value: [new T.Vector4(), new T.Vector4()] },
      clock,
      fx: { value: this.occlusion.texture },
      fogTex: { value: this.fog.texture },
      adapt: { value: null },
    });
  }
  sea(active: boolean) {
    this.scatter.uniforms.marine.value = active ? 1 : 0;
  }
  setHeat(jets: T.Vector4[], load: number) {
    this.combine.uniforms.jets.value = jets;
    this.combine.uniforms.heat.value = load;
  }
  private run(material: T.ShaderMaterial, target: T.WebGLRenderTarget | null) {
    this.quad.material = material;
    this.renderer.setRenderTarget(target);
    this.renderer.render(this.quad, this.cam);
  }
  draw(scene: T.Scene) {
    const r = this.renderer;
    if (!this.enabled) {
      r.render(scene, this.camera);
      return;
    }
    r.getDrawingBufferSize(this.size);
    const { x, y } = this.size;
    if (!x || !y) return;
    this.hdr.setSize(x, y);
    this.fog.setSize(Math.ceil(x / 4), Math.ceil(y / 4));
    this.occlusion.setSize(Math.ceil(x / 2), Math.ceil(y / 2));
    this.scatter.uniforms.pixel.value.set(1 / x, 1 / y);
    r.setRenderTarget(this.hdr);
    r.render(scene, this.camera);
    this.exposure.uniforms.dt.value = Math.max(0, this.clock.value - this.lastTime);
    this.lastTime = this.clock.value;
    this.exposure.uniforms.previous.value = this.previous.texture;
    this.run(this.exposure, this.current);
    this.scatter.uniforms.atlas.value = this.sun.far.shadow.map?.texture;
    this.run(this.scatter, this.fog);
    this.run(this.contact, this.occlusion);
    this.combine.uniforms.adapt.value = this.current.texture;
    this.run(this.combine, null);
    const tmp = this.previous;
    this.previous = this.current;
    this.current = tmp;
  }
}
