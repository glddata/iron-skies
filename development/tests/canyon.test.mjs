import {test} from 'node:test';
import assert from 'node:assert/strict';
import {CHUNK_COUNT,CHUNK_LENGTH,CANYON_PERIOD,terrainProfile,floorAt,canyonArchetype} from '../src/canyon-profile.ts';
test('canyon profile wraps continuously at the recycling boundary',()=>{
 for(let i=0;i<=64;i++){const d=i*20,a=terrainProfile(d),b=terrainProfile(d+CANYON_PERIOD);
 for(const key of Object.keys(a))assert.ok(Math.abs(a[key]-b[key])<1e-8);
 assert.ok(Math.abs(floorAt(d,12)-floorAt(d+CANYON_PERIOD,12))<1e-8);}
});
test('terrain clears the existing flight envelope and wing span',()=>{
 for(let d=0;d<CANYON_PERIOD;d+=1){const p=terrainProfile(d);assert.ok(p.width-Math.abs(p.center)>22);for(const x of [-22,0,22])assert.ok(floorAt(d,x)<0);}
});
test('chunk sequence contains arches, bridges, trenches, valleys and factories',()=>{
 const kinds=new Set(Array.from({length:CHUNK_COUNT},(_,i)=>canyonArchetype(i)));
 for(const type of ['arch','bridge','trench','wide','industrial','relay'])assert.ok(kinds.has(type));
 assert.equal(CHUNK_COUNT*CHUNK_LENGTH,CANYON_PERIOD);
});
import {cliffSection,wallLimit} from '../src/canyon-profile.ts';
test('physical wall matches mesh vertices and remains reachable in both directions',()=>{
 for(const s of [-1,1]){
  let hits=0;
  for(let d=0;d<CANYON_PERIOD;d+=4){
   const points=cliffSection(d,s);
   for(const p of points.slice(1,6))assert.ok(Math.abs(wallLimit(d,p.y,s)-p.x)<1e-6);
   if(s*wallLimit(d,4,s)<28)hits++;
  }
  assert.ok(hits>0);
  assert.ok(Math.abs(wallLimit(-.25,4,s)-wallLimit(CANYON_PERIOD-.25,4,s))<1e-6);
 }
});
import {build} from 'esbuild';
const review=await build({entryPoints:['src/canyon.ts'],bundle:true,write:false,format:'esm',logLevel:'silent'});
const {terrainGeometry,archGeo}=await import('data:text/javascript;base64,'+Buffer.from(review.outputFiles[0].contents).toString('base64'));
test('position, albedo and shading normals join at every chunk boundary, including recycling',()=>{
 const chunks=Array.from({length:CHUNK_COUNT},(_,i)=>terrainGeometry(i));
 for(const [i,geo] of chunks.entries()){
  const next=chunks[(i+1)%CHUNK_COUNT];
  for(const [offset,n] of [[0,33],[17*33,13],[17*46,13]]){
   for(let j=0;j<n;j++)for(const attr of ['position','normal','color']){
    const a=geo.getAttribute(attr),b=next.getAttribute(attr);
    for(let axis=0;axis<3;axis++){
     const d=attr==='position'&&axis===2?CHUNK_LENGTH:0;
     assert.ok(Math.abs(a.getComponent(offset+16*n+j,axis)+d-b.getComponent(offset+j,axis))<1e-4,'join '+i+' '+attr);
    }
   }
  }
  geo.dispose();
 }
});
test('wall contact follows actual triangle interiors including undercuts',()=>{
 for(let i=0;i<CHUNK_COUNT;i++){
  const geo=terrainGeometry(i),p=geo.getAttribute('position'),ids=geo.index;
  for(let f=16*32*6;f<ids.count;f+=15){
   let x=0,y=0,z=0;
   for(let j=0;j<3;j++){
    const a=ids.getX(f+j);x+=p.getX(a)/3;y+=p.getY(a)/3;z+=p.getZ(a)/3;
   }
   const hit=wallLimit(i*CHUNK_LENGTH-z,y,Math.sign(x));
   assert.ok(Math.abs(x-hit)<.0002,'wall at chunk '+i+' expected '+x+' got '+hit);
  }
  geo.dispose();
 }
});
test('all rock bridges leave the flight envelope open along their full length',()=>{
 for(let i=0;i<CHUNK_COUNT;i++)if(canyonArchetype(i)==='arch'){
  const geo=archGeo(i),pos=geo.getAttribute('position'),index=geo.index;
  for(let f=0;f<index.count;f+=3){
   const ids=[0,1,2].map(j=>index.getX(f+j));
   for(let j=0;j<3;j++){
    const a=ids[j],b=ids[(j+1)%3];
    for(let k=0;k<=40;k++){
     const t=k/40,x=pos.getX(a)*(1-t)+pos.getX(b)*t,y=pos.getY(a)*(1-t)+pos.getY(b)*t;
     assert.ok(Math.abs(x)>=29.4||y>20.4,'arch '+i);
    }
   }
  }
  geo.dispose();
 }
});
