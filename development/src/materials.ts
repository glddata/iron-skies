import { skyReflection } from './sunlight';
import * as T from 'three';
export const PALETTE = {
  shadow: 0x161d37,
  rock: 0x34334e,
  slate: 0x5c536b,
  upper: 0x777087,
  player: 0xc2ced2,
  armor: 0x384e61,
  gunmetal: 0x283544,
  cyan: 0x58def2,
  cyanCore: 0x91eaff,
  enemy: 0xb53640,
  enemyDark: 0x382b3d,
  crimson: 0xf53e58,
  gold: 0xe9b86c,
  amber: 0xf4a466,
} as const;
function metal(color: number, metalness = 0.55, roughness = 0.4) {
  return new T.MeshStandardMaterial({
    color,
    metalness,
    roughness,
    flatShading: true,
    side: T.DoubleSide,
  });
}
function emissive(color: number, intensity = 0.9) {
  return new T.MeshStandardMaterial({
    color,
    emissive: color,
    emissiveIntensity: intensity,
    metalness: 0.1,
    roughness: 0.37,
    flatShading: true,
    side: T.DoubleSide,
  });
}
export function makeMaterials(renderer: T.WebGLRenderer, sky: T.Mesh) {
  const env = skyReflection(renderer, sky);
  const hull = metal(PALETTE.player, 0.62, 0.36),
    plate = metal(PALETTE.armor, 0.52, 0.47),
    dark = metal(PALETTE.gunmetal, 0.38, 0.52),
    edge = metal(0xc1d0d6, 0.58, 0.32),
    nozzle = metal(0x57616e, 0.65, 0.28),
    recess = metal(0x101924, 0.22, 0.66);
  const enemy = metal(PALETTE.enemy, 0.48, 0.47),
    enemyDark = metal(PALETTE.enemyDark, 0.35, 0.56);
  const glass = new T.MeshPhysicalMaterial({
    color: 0x102940,
    metalness: 0.35,
    roughness: 0.14,
    clearcoat: 1,
    clearcoatRoughness: 0.15,
    envMap: env.texture,
    envMapIntensity: 1.25,
    flatShading: true,
  });
  for (const m of [hull, plate, dark, edge, nozzle, enemy, enemyDark]) {
    m.envMap = env.texture;
    m.envMapIntensity = 0.48;
  }
  return {
    hull,
    plate,
    dark,
    edge,
    nozzle,
    recess,
    enemy,
    enemyDark,
    glass,
    cyan: emissive(PALETTE.cyan, 0.75),
    engine: emissive(PALETTE.cyanCore, 4.1),
    crimson: emissive(PALETTE.crimson, 0.8),
    gold: emissive(PALETTE.gold, 0.68),
    rock: new T.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.96,
      metalness: 0,
      flatShading: false,
      side: T.DoubleSide,
    }),
    rockSolid: metal(0x8c859a, 0, 0.95),
    structure: metal(0x344054, 0.27, 0.7),
    concrete: metal(0x626173, 0.06, 0.87),
    pipe: metal(0x726673, 0.47, 0.53),
    black: metal(0x151b31, 0.05, 0.85),
    env,
  };
}
export type Materials = ReturnType<typeof makeMaterials>;
