import {skyReflection} from './sunlight';
import * as T from 'three';
export const PALETTE={shadow:0x161d37,rock:0x34334e,slate:0x5c536b,upper:0x777087,player:0xc2ced2,armor:0x384e61,gunmetal:0x283544,cyan:0x58def2,cyanCore:0x91eaff,enemy:0xb53640,enemyDark:0x382b3d,crimson:0xf53e58,gold:0xe9b86c,amber:0xf4a466} as const;
function metal(color:number,metalness=.55,roughness=.4){return new T.MeshStandardMaterial({color,metalness,roughness,flatShading:true,side:T.DoubleSide});}
function emissive(color:number,intensity=.9){return new T.MeshStandardMaterial({color,emissive:color,emissiveIntensity:intensity,metalness:.1,roughness:.37,flatShading:true,side:T.DoubleSide});}
export function makeMaterials(renderer:T.WebGLRenderer,sky:T.Mesh){
 const env=skyReflection(renderer,sky);
 const hull=metal(PALETTE.player,.62,.36),plate=metal(PALETTE.armor,.52,.47),dark=metal(PALETTE.gunmetal,.38,.52),edge=metal(0xc1d0d6,.58,.32),nozzle=metal(0x57616e,.65,.28),recess=metal(0x101924,.22,.66);
 const enemy=metal(PALETTE.enemy,.48,.47),enemyDark=metal(PALETTE.enemyDark,.35,.56);
 const glass=new T.MeshPhysicalMaterial({color:0x102940,metalness:.35,roughness:.14,clearcoat:1,clearcoatRoughness:.15,envMap:env.texture,envMapIntensity:1.25,flatShading:true});
 for(const m of [hull,plate,dark,edge,nozzle,enemy,enemyDark]){m.envMap=env.texture;m.envMapIntensity=.48;}
 return {hull,plate,dark,edge,nozzle,recess,enemy,enemyDark,glass,cyan:emissive(PALETTE.cyan,.75),engine:emissive(PALETTE.cyanCore,4.1),crimson:emissive(PALETTE.crimson,.8),gold:emissive(PALETTE.gold,.68),rock:new T.MeshStandardMaterial({vertexColors:true,roughness:.96,metalness:0,flatShading:false,side:T.DoubleSide}),rockSolid:metal(0x8c859a,0,.95),structure:metal(0x344054,.27,.7),concrete:metal(0x626173,.06,.87),pipe:metal(0x726673,.47,.53),black:metal(0x151b31,.05,.85),env};
}
export type Materials=ReturnType<typeof makeMaterials>;
