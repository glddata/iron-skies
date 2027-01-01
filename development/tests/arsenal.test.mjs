import {test} from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {build} from 'esbuild';
const bundle=await build({entryPoints:['src/arsenal.ts'],bundle:true,format:'esm',write:false,logLevel:'silent'});
const {Arsenal,trainPosition,mounts,batteryFor,railX}=await import('data:text/javascript;base64,'+Buffer.from(bundle.outputFiles[0].contents).toString('base64'));

test('three volleys per mount, then the train clears the gate',()=>{
 assert.deepEqual(Array.from({length:9},(_,i)=>batteryFor(i)),[0,0,0,1,1,1,2,2,2]);
 assert.ok(trainPosition(0)>91);
 assert.ok(trainPosition(49)<-400);
});
test('each deployed gun tracks its wagon on both branches and resets between runs',()=>{
 const scene=new T.Scene(),train=new Arsenal(scene);
 const guns=[...train.guns];
 for(const side of [-1,1]){
  train.advance(4,1/60,50,side);
  for(let i=0;i<3;i++){
   const gun=train.deploy(i);
   scene.add(gun);
   assert.equal(gun,guns[i]);
   for(let t=[5,18,31][i];t<44;t+=.25){
    train.advance(t,.25,60,side);
    train.aim(i,0,8,.5);
    assert.equal(gun.position.x,side*railX);
    assert.equal(gun.position.z,trainPosition(t)+mounts[i]);
    assert.ok(gun.position.z<0 && gun.position.z>-110);
   }
   train.destroy(i);
   assert.equal(train.destroyed,i+1);
  }
  train.advance(49,.25,50,side);
  assert.equal(train.body.visible,false);
  train.reset();
  assert.equal(train.destroyed,0);
  assert.ok(guns.every(g=>!g.parent));
 }
});
