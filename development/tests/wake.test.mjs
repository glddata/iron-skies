import {test} from 'node:test';
import assert from 'node:assert/strict';
import {build} from 'esbuild';
import * as T from 'three';

const result=await build({stdin:{contents:`
 export {Wake,pressure} from './src/wake';
 export {Powerplant} from './src/powerplant';
`,resolveDir:process.cwd(),loader:'ts'},bundle:true,format:'esm',write:false,logLevel:'silent'});
const {Wake,pressure,Powerplant}=await import('data:text/javascript;base64,'+Buffer.from(result.outputFiles[0].contents).toString('base64'));
function craft(){
 const ship=new T.Group();
 for(const side of [-1,1])for(const name of ['wing','nozzle']){
  const o=new T.Group();o.name=name+side;o.position.set(side,0,name==='wing'?0:3);ship.add(o);
 }
 return ship;
}
test('exhaust axes follow a roll and power recovers after braking',()=>{
 const ship=craft(),engine=new Powerplant(ship),cam=new T.PerspectiveCamera(63,1.77,.1,500);
 cam.position.set(0,6,18);cam.lookAt(0,0,0);cam.updateMatrixWorld();
 engine.update(1,1);engine.project(cam);
 assert.ok(engine.load>.99);
 assert.ok(engine.jets[0].x<engine.jets[1].x);
 ship.rotation.z=Math.PI;engine.project(cam);
 assert.ok(engine.jets[0].x>engine.jets[1].x);
 assert.ok(engine.jets.every(v=>v.toArray().every(Number.isFinite)));
 engine.update(.6,0);assert.ok(engine.load<.01);
 engine.update(.6,.36);assert.ok(engine.load>.1&&engine.load<.15);
});
test('low flight and throttle govern dust',()=>{
 assert.equal(pressure(10,1),0);
 assert.ok(pressure(4,1)>pressure(4,.2));
 assert.ok(pressure(4,1)>pressure(7,1));
});
test('wake uses bounded pools and clears on restart',()=>{
 globalThis.document={createElement:()=>({getContext:()=>({createRadialGradient:()=>({addColorStop(){}}),fillRect(){}})})};
 try{
  const ship=craft(),scene=new T.Scene(),strip=new T.Group();
  const wake=new Wake(scene,ship,[{strip,x:4,z:0,top:4}]);
  ship.position.y=1.4;
  for(let i=0;i<360;i++){
   wake.update(1/60,55,i, i/60,1,true);
   assert.ok(wake.clouds.count<=320);
  }
  assert.ok(wake.clouds.count>0);
  assert.equal(wake.shutters.count,7);
  assert.ok(wake.clouds.instanceMatrix.array.every(Number.isFinite));
  assert.equal(scene.children.length,2);
  wake.reset();assert.equal(wake.clouds.count+wake.shutters.count,0);
  strip.position.z=-500;ship.position.y=15;
  wake.update(.032,30,1,1,.1,false);assert.equal(wake.clouds.count+wake.shutters.count,0);
 }finally{delete globalThis.document;}
});
