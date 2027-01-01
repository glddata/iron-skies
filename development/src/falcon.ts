import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import type {Materials} from './materials';
import {buildTurbine} from './turbine';
import {buildCockpit} from './cockpit';
import {loft,plate,piece} from './geometry';

function pivot(p:T.Object3D,name:string,x=0,y=0,z=0){
 const g=new T.Group();g.name=name;g.position.set(x,y,z);p.add(g);return g;
}
// Bake rigid components together in the frame of their common hinge.
function batch(p:T.Group){
 const bins=new Map<T.Material,T.BufferGeometry[]>();
 for(const o of p.children.slice()){
  if(!(o instanceof T.Mesh)||o.name||o instanceof T.InstancedMesh)continue;
  o.updateMatrix();
  const geo=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();
  geo.applyMatrix4(o.matrix);
  if(!geo.getAttribute('uv'))geo.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(geo.attributes.position.count*2),2));
  if(!bins.has(o.material))bins.set(o.material,[]);
  bins.get(o.material)!.push(geo);p.remove(o);
 }
 for(const [mat,geos] of bins)piece(p,mergeGeometries(geos),mat);
}
function panel(p:T.Object3D,m:T.Material,path:[number,number][],y:number,d=.04,b=.008){
 return plate(p,path,m,y,d,b);
}
function rod(p:T.Object3D,m:T.Material,x:number,y:number,z:number,r:number,len:number,tip=r){
 return piece(p,new T.CylinderGeometry(r,tip,len,10),m,x,y,z).rotateX(Math.PI/2);
}
function serial(){
 const c=document.createElement('canvas');c.width=512;c.height=256;
 const ctx=c.getContext('2d')!;ctx.fillStyle='#eae5d7';ctx.font='bold 114px monospace';ctx.fillText('XF-09',16,115);
 ctx.fillStyle='#ffa249';ctx.font='bold 46px monospace';ctx.fillText('◀ DANGER',20,181);
 for(let i=0;i<13;i++)ctx.fillRect(21+i*28,200,18,11);
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;
 return new T.MeshBasicMaterial({map,transparent:true,depthWrite:false,side:T.DoubleSide});
}
export function falcon(m:Materials){
 const paint=new T.MeshStandardMaterial({color:0xf6430b,metalness:.26,roughness:.36,side:T.DoubleSide,flatShading:true});
 const ivory=new T.MeshStandardMaterial({color:0xe6e4d9,metalness:.23,roughness:.46,side:T.DoubleSide,flatShading:true});
 // Local coordinates keep the directional scuff pattern locked to each panel.
 for(const material of [ivory,paint]){
  material.onBeforeCompile=shader=>{
   shader.vertexShader='varying vec3 panelP;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\npanelP=position;');
   shader.fragmentShader='varying vec3 panelP;\n'+shader.fragmentShader.replace('#include <roughnessmap_fragment>',`
    #include <roughnessmap_fragment>
    vec2 uvPanel=vec2(panelP.x+.54*panelP.y,panelP.z);
    vec2 groove=uvPanel*vec2(154.,7.);
    float tooth=fract(52.982*fract(dot(floor(groove),vec2(.06711,.005837))));
    float fade=1.-smoothstep(.3,1.4,fwidth(groove.x));
    float scuff=(tooth-.5)*fade;
    diffuseColor.rgb*=1.+scuff*.23;
    roughnessFactor=clamp(roughnessFactor+scuff*.22,.15,.8);
   `);
  };
 }
 const ship=new T.Group(),mark=serial(),deck=pivot(ship,'keel');
 ship.name='XF-09';
 piece(deck,loft([{z:-5.4,w:.02,h:.05},{z:-3.1,w:.57,h:.67},{z:-1.7,w:.81,h:1.06},{z:.6,w:.83,h:1.07},{z:2.65,w:.45,h:.59},{z:3.33,w:.18,h:.26}]),m.plate);
 piece(deck,loft([{z:-4.04,w:.4,h:.42},{z:-2.46,w:.69,h:.92},{z:-1.3,w:.76,h:.99},{z:.58,w:.69,h:.98},{z:1.36,w:.51,h:.76}]),ivory,0,.09);
 piece(deck,loft([{z:.31,w:.39,h:.7},{z:1.36,w:.43,h:.78},{z:2.7,w:.33,h:.36},{z:3.35,w:.19,h:.23}]),m.dark,0,.3);
 panel(deck,paint,[[-.13,.64],[.13,.64],[.08,1.34],[-.08,1.34]],.8,.12);
 for(let i=0;i<7;i++)panel(deck,m.nozzle,[[-.24,0],[.24,0],[.21,.088],[-.21,.088]],.79-i*.03,.105).translateY(1.46+i*.15);
 rod(deck,m.recess,0,.04,3.22,.183,.46);rod(deck,m.cyan,0,.04,3.46,.09,.025);
 for(const s of [-1,1]){
  buildTurbine(ship,m,s);
  const side=pivot(deck,'strake'+s);side.scale.x=s;
  panel(side,m.hull,[[.25,-4.2],[.78,-2.35],[1.87,-.85],[1.9,.25],[.49,.18]],.22,.17,.028);
  panel(side,m.dark,[[.5,-3.33],[.8,-2.17],[1.53,-1],[.67,-.66]],.26,.05);
  piece(side,loft([{z:-1.58,w:.06,h:.1},{z:-.77,w:.38,h:.5},{z:.92,w:.43,h:.61},{z:2.2,w:.24,h:.36}]),ivory,1.07,.39);
  for(let i=0;i<6;i++)panel(side,m.recess,[[.91,0],[1.23,.075],[1.2,.14],[.91,.061]],.781,.077).translateY(.06+i*.126);
  const brake=pivot(ship,'brake'+s,s*.56,.76,.75);
  panel(brake,m.nozzle,[[-.155,0],[.155,0],[.136,.83],[.02,1],[-.14,.9]],.025,.062);
  panel(brake,paint,[[-.124,.66],[.125,.66],[.121,.78],[-.124,.78]],.036);
  const jack=pivot(ship,'jack'+s,s*.56,.44,1.3);
  piece(jack,new T.CylinderGeometry(.04,.07,1,8),m.edge,0,.5,0);
  const fin=pivot(ship,'fin'+s,s*1.12,.58,.54);fin.rotation.z=-s*.49;
  const blade=pivot(fin,'blade');blade.rotation.z=Math.PI/2;
  panel(blade,m.dark,[[0,-.25],[1.91,1.32],[1.86,1.89],[.31,1.47],[0,1.98]],0,.126,.026);
  for(const y of [.045,-.15]){
   panel(blade,ivory,[[.1,-.08],[1.27,1.03],[1.17,1.23],[.14,.82]],y,.016,.004);
   panel(blade,paint,[[1.43,.96],[1.91,1.32],[1.86,1.89],[1.49,1.78]],y,.019,.005);
  }
  const rudder=pivot(fin,'rudder'+s,0,.27,1.5);
  const leaf=pivot(rudder,'leaf');leaf.rotation.z=Math.PI/2;
  panel(leaf,m.plate,[[0,0],[1.52,.43],[1.5,.69],[.05,.59]],0,.12);
  panel(leaf,m.cyan,[[1.32,.58],[1.48,.6],[1.48,.7],[1.32,.69]],.01,.14);
  // Shoulder pivots carry the forward-swept panels, flaperons and pylons.
  const wing=pivot(ship,'wing'+s,s*1.14,.11,0);
  const skin=pivot(wing,'skin',-s*1.14);skin.scale.x=s;
  panel(skin,m.dark,[[1,-1.32],[2.18,-.66],[3.98,-2.32],[3.82,-.56],[3.16,.81],[2.22,1.28],[1,1.66]],.045,.19,.028);
  panel(skin,ivory,[[1.28,-1.09],[2.22,-.54],[3.91,-2.16],[3.76,-.62],[3.1,.72],[2.16,1.17],[1.29,1.23]],.097,.046);
  panel(skin,m.plate,[[1.61,-.77],[2.22,-.42],[3.24,-1.31],[2.95,.54],[2.07,.96],[1.63,.75]],.13,.036);
  panel(skin,paint,[[3.36,-1.54],[3.91,-2.13],[3.73,-.62],[3.1,.69],[3.03,.54]],.142,.044);
  panel(skin,m.recess,[[3.31,-1.49],[3.37,-1.54],[3.02,.52],[2.95,.57]],.15,.05);
  panel(skin,m.cyan,[[2.12,-.61],[2.2,-.58],[3.14,-1.46],[3.04,-1.29],[2.22,-.49]],.129,.025);
  const tag=piece(skin,new T.PlaneGeometry(.81,.41),mark,2.56,.154,.04);tag.rotation.x=-Math.PI/2;tag.scale.x=s;
  for(let j=0;j<12;j++)piece(skin,new T.SphereGeometry(.015,5,4),m.edge,2.15+j*.065,.134,.83-j*.031);
  rod(skin,m.nozzle,3.76,.033,-1.46,.108,1.37,.074);
  rod(skin,m.glass,3.76,.033,-2.26,.074,.26,.008);
  rod(skin,m.cyan,3.76,.033,-.78,.076,.05);
  const flap=pivot(wing,'aileron-'+s,s*1.19,0,1.23);flap.rotation.y=s*.45;flap.scale.x=s;
  panel(flap,m.nozzle,[[-.41,0],[.91,0],[.49,.37],[-.4,.46]],.04,.131);
  const elev=pivot(ship,'elevator'+s,s*1.45,.03,1.87);elev.scale.x=s;
  panel(elev,m.dark,[[-.35,0],[.38,-.47],[1.58,.32],[1.33,.7],[.08,1.02]],0,.12,.02);
  panel(elev,ivory,[[.12,.04],[.43,-.32],[1.43,.32],[1.23,.62],[.14,.9]],.041,.04);
  panel(elev,paint,[[.96,.03],[1.43,.32],[1.23,.61],[.96,.68]],.061,.024);
  const gun=pivot(ship,'gun'+s,s*1.75,.35,-1.5);
  rod(side,m.plate,1.75,.35,-.36,.21,1.45,.18);
  for(let j=0;j<6;j++)rod(gun,m.nozzle,.108*Math.cos(j*Math.PI/3),.108*Math.sin(j*Math.PI/3),.31,.042,.62);
  for(const z of [.07,.45])rod(gun,m.recess,0,0,z,.155,.08);
  panel(skin,m.plate,[[2.4,-.37],[2.61,-.42],[2.61,.66],[2.4,.72]],-.108,.28);
  const rack=pivot(wing,'rack'+s,s*1.36,-.54,0);
  rod(rack,ivory,0,0,0,.124,1.82);rod(rack,m.dark,0,0,-1.11,.124,.43,.012);rod(rack,paint,0,0,-.71,.13,.125);
  for(let i=0;i<4;i++)panel(rack,m.dark,[[0,.41],[.3,.76],[.3,.93],[0,.89]],.015,.029,.005).rotateY(i*Math.PI/2);
  for(const node of [blade,side,skin,rack,gun,elev,brake])batch(node);
 }
 batch(deck);buildCockpit(ship,m);
 return ship;
}
