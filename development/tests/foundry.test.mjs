import {test} from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {build} from 'esbuild';
test('foundry moving assemblies stay clear of gameplay and updates add no geometry',async()=>{
 const bundle=await build({entryPoints:['src/foundry.ts'],bundle:true,format:'esm',write:false,logLevel:'silent'});
 const {Foundry}=await import('data:text/javascript;base64,'+Buffer.from(bundle.outputFiles[0].contents).toString('base64'));
 const groups=Array.from({length:20},()=>new T.Group());
 const f=new Foundry(groups,{env:{texture:null}});
 const count=groups.reduce((n,g)=>n+g.children.length,0);
 assert.equal(f.wheels.length,6);assert.equal(f.lifts.length,4);
 for(let i=0;i<1000;i++){
  f.update(1/30,i/30);
  for(const o of f.lifts)assert.ok(o.position.y>22&&Math.abs(o.position.x)<32);
  for(const o of f.wheels){
   o.updateMatrixWorld();
   const b=new T.Box3().setFromObject(o,true);
   assert.ok(b.min.x>22||b.max.x< -22||b.min.y>17,'wheel intrudes into flight path');
  }
 }
 assert.equal(groups.reduce((n,g)=>n+g.children.length,0),count);
});
