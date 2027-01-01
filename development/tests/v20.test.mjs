import {test} from 'node:test';
import assert from 'node:assert/strict';
import {build} from 'esbuild';
import {bindFlightButtons} from '../src/touch.ts';

test('hold fire independently of boost, pointer cancellation, capture loss and blur',()=>{
 const fire=new EventTarget(),boost=new EventTarget(),root=new EventTarget();
 globalThis.window=new EventTarget();globalThis.document=new EventTarget();
 try{
  root.querySelectorAll=()=>[fire,boost];
  for(const b of [fire,boost]){
   b.setPointerCapture=()=>{};b.classList={add(){},remove(){}};
   b.dataset={key:b===fire?'Space':'ShiftLeft'};
  }
  const {held}=bindFlightButtons(root);
  const send=(b,type,id)=>b.dispatchEvent(Object.assign(new Event(type,{cancelable:true}),{pointerId:id,button:0}));
  assert.equal(send(fire,'pointerdown',1),false);
  for(const t of ['contextmenu','touchstart','selectstart'])assert.equal(send(root,t,1),false);
  send(boost,'pointerdown',2);send(boost,'pointercancel',2);
  assert.deepEqual([...held],['Space']);
  send(fire,'pointerdown',3);send(fire,'pointerup',1);
  assert.ok(held.has('Space'));
  send(fire,'lostpointercapture',3);assert.equal(held.size,0);
  send(fire,'pointerdown',4);send(window,'blur',0);assert.equal(held.size,0);
 }finally{delete globalThis.window;delete globalThis.document;}
});

test('secondary detonations occur once and debris pools expire without scene growth',async()=>{
 const result=await build({stdin:{contents:`
 export * as T from 'three';
 export {Wreckage} from './src/wreckage';
 export {Fireballs} from './src/fireball';
 export {ProjectileBatch} from './src/visuals';
 `,resolveDir:process.cwd(),loader:'ts'},bundle:true,format:'esm',write:false,logLevel:'silent'});
 const {T,Wreckage,Fireballs,ProjectileBatch}=await import('data:text/javascript;base64,'+Buffer.from(result.outputFiles[0].contents).toString('base64'));
 const scene=new T.Scene(),ship=new T.Group(),g=new T.BoxGeometry();
 for(const x of [-2,0,2]){const mesh=new T.Mesh(g);mesh.position.x=x;ship.add(mesh);}
 const debris=new Wreckage(scene,{enemy:()=>ship.clone()},{burn(){}},{burst(){}});
 const fires=new Fireballs(scene),batch=new ProjectileBatch(scene);
 const count=scene.children.length;
 ship.position.set(0,9,-63);
 let hits=0;
 const blast=p=>{hits++;fires.ignite(p,5);};
 debris.split(ship,2,false);
 for(let i=0;i<300;i++){debris.update(1/60,30,i/2,blast);fires.update(1/60,30);}
 assert.equal(hits,3);
 assert.ok(debris.slots.every(s=>!s.mesh.visible));
 assert.equal(fires.batch.count,0);
 for(let i=0;i<100;i++){debris.split(ship,1,false);fires.ignite(ship.position,2);}
 fires.update(.02,30);
 assert.equal(fires.batch.count,20);
 batch.update([{missile:true,v:new T.Vector3(0,0,-240),obj:ship}],true);
 assert.equal(batch.rockets.count,1);
 batch.update([]);assert.equal(batch.rockets.count,0);
 assert.equal(scene.children.length,count);
 fires.reset();debris.reset();assert.equal(fires.batch.count,0);
 assert.ok(debris.slots.every(s=>!s.mesh.visible));
});
