import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import type {Materials} from './materials';

// Longitudinal stations define both the pressure seal and windscreen.
const stations=[
 [-2.50,.084,.04],[-2.34,.252,.16],[-2.01,.376,.37],
 [-1.53,.464,.64],[-1.13,.503,.826],[-.78,.537,.937],
 [-.46,.54,.98],[-.21,.535,.936],[.06,.49,.788],
 [.27,.411,.516],[.40,.318,.27],[.48,.24,.048]
];
const base=.67;
const point=(i:number,t:number)=>new T.Vector3(stations[i][1]*Math.cos(t),base+stations[i][2]*Math.sin(t),stations[i][0]);

export function buildCockpit(ship:T.Group,m:Materials){
 const cabin=new T.Group();cabin.name='cockpit';ship.add(cabin);
 const batches=new Map<T.Material,T.BufferGeometry[]>();
 const shell=new T.MeshStandardMaterial({color:0xf6edd5,metalness:.24,roughness:.29});
 const paint=new T.MeshStandardMaterial({color:0xfb4d12,roughness:.38});
 const visor=new T.MeshPhysicalMaterial({color:0x482e16,metalness:.82,roughness:.096,envMap:m.env.texture,envMapIntensity:1.4,clearcoat:.9});
 const display=new T.MeshBasicMaterial({color:0x31dabb});
 const warning=new T.MeshBasicMaterial({color:0xffbe39});
 const hud=new T.MeshBasicMaterial({color:0x5be6cd,transparent:true,opacity:.27,depthWrite:false,side:T.DoubleSide});
 function add(mat:T.Material,g:T.BufferGeometry){
  if(!batches.has(mat))batches.set(mat,[]);
  batches.get(mat)!.push(g);
 }
 function box(mat:T.Material,x:number,y:number,z:number,w:number,h:number,d:number,pitch=0,bank=0){
  add(mat,new T.BoxGeometry(w,h,d).rotateX(pitch).rotateZ(bank).translate(x,y,z));
 }
 function line(mat:T.Material,r:number,pt:T.Vector3[],segments=8){
  add(mat,new T.TubeGeometry(new T.CatmullRomCurve3(pt),segments,r,6,false));
 }
 const v=(x:number,y:number,z:number)=>new T.Vector3(x,y,z);
 // Seat, headrest, oxygen hose and shoulder harness.
 box(m.recess,0,.711,-.77,.76,.098,1.8);
 box(m.plate,0,.996,-.105,.56,.59,.134,.16);
 box(m.recess,0,1.292,-.112,.34,.244,.134,.15);
 box(m.dark,0,.884,-.49,.485,.37,.3,.15);
 for(const s of [-1,1]){
  box(m.nozzle,s*.24,1.044,-.135,.051,.51,.092,.17);
  box(warning,s*.24,1.26,-.14,.055,.055,.1,.17);
  box(paint,s*.14,.98,-.655,.071,.27,.033,.12,-s*.24);
  box(m.recess,s*.332,.802,-.77,.115,.131,1.04);
  for(let j=0;j<6;j++)box(j<2?warning:m.edge,s*.329,.877,-.95+j*.087,.068,.016,.024);
 }
 line(m.recess,.034,[v(.081,1.17,-.69),v(.254,1.1,-.7),v(.292,.938,-.49),v(.285,.904,-.34)]);
 add(shell,new T.SphereGeometry(1,20,14).scale(.226,.253,.254).translate(0,1.274,-.492));
 add(visor,new T.SphereGeometry(1,20,10).scale(.214,.124,.177).translate(0,1.289,-.616));
 box(m.recess,0,1.185,-.708,.139,.118,.079,-.29);
 line(paint,.018,[v(0,1.277,-.246),v(0,1.452,-.313),v(0,1.525,-.49),v(0,1.453,-.675)],14);

 // Inclined instrument consoles, illuminated indicators and combiner glass.
 for(const s of [-1,1]){
  const x=s*.162;
  box(m.recess,x,.89,-1.343,.293,.276,.12,-.31);
  box(m.glass,x,.911,-1.276,.23,.187,.018,-.31);
  for(let i=0;i<4;i++){
   box(display,x-.035,.868+i*.03,-1.25-i*.0096,.106-i*.014,.011,.011);
   box(i===2?warning:m.cyan,x+.071,.868+i*.03,-1.25-i*.0096,.031,.012,.011);
  }
  line(m.nozzle,.012,[v(s*.165,.997,-1.35),v(s*.179,1.05,-1.34),v(s*.186,1.218,-1.39)]);
 }
 box(hud,0,1.141,-1.366,.355,.206,.008,-.267);
 box(display,0,1.139,-1.351,.14,.007,.005);
 box(display,0,1.14,-1.35,.009,.06,.006,-.267);

 const subdivisions=24;
 const arc=(i:number)=>Array.from({length:subdivisions+1},(_,j)=>point(i,j*Math.PI/subdivisions));
 const pos:number[]=[],idx:number[]=[];
 for(let i=0;i<stations.length;i++){
  const ring=arc(i);
  if(i===2||i===9)line(m.nozzle,.025,ring,24);
  if(i===3||i===10)line(m.dark,.041,ring,24);
  for(let j=0;j<=subdivisions;j++){
   const a=pos.length/3,b=a+subdivisions+1;
   pos.push(...ring[j].toArray());
   if(i<stations.length-1&&j<subdivisions)idx.push(a,a+1,b,b,a+1,b+1);
  }
 }
 for(const a of [0,Math.PI]){
  line(m.dark,.048,stations.map((_,i)=>point(i,a)),22);
  line(m.edge,.012,stations.map((_,i)=>point(i,a).add(v(.012*Math.cos(a),.047,0))),22);
 }
 line(m.plate,.026,[9,10,11].map(i=>point(i,Math.PI/2)));
 for(const [mat,geos] of batches){
  const mesh=new T.Mesh(mergeGeometries(geos),mat);
  if(mat===hud){mesh.name='combiner';mesh.renderOrder=1}
  cabin.add(mesh);
 }
 const glass=new T.BufferGeometry();
 glass.setAttribute('position',new T.Float32BufferAttribute(pos,3));
 glass.setIndex(idx);glass.computeVertexNormals();
 const canopy=new T.Mesh(glass,new T.MeshPhysicalMaterial({
  color:0xffaa35,metalness:.31,roughness:.105,clearcoat:1,clearcoatRoughness:.075,
  iridescence:.64,iridescenceIOR:1.45,iridescenceThicknessRange:[190,410],
  envMap:m.env.texture,envMapIntensity:1.35,transparent:true,opacity:.46,depthWrite:false
 }));
 canopy.renderOrder=2;canopy.name='canopy';cabin.add(canopy);
}
