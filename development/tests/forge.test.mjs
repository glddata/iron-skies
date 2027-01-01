import {test} from 'node:test';
import assert from 'node:assert/strict';
import {Forge} from '../src/forge.ts';

test('boost through a wake, roll, then fire one stolen round',()=>{
 const f=new Forge();
 f.drop(-4,6,-55,2);
 assert.equal(f.tick(.5,55,-4,6,true),0);
 assert.equal(f.tick(.5,55,-4,6,true),2);
 assert.equal(f.fire(),0);
 assert.equal(f.roll(),2);
 assert.equal(f.roll(),0);
 assert.equal(f.fire(),2);
 assert.equal(f.fire(),0);
});
test('misses expire even if boost starts after crossing',()=>{
 for(const [x,y,boosting] of [[0,0,false],[4.001,0,true],[3,3,true]]){
  const f=new Forge();
  f.drop(0,0,-.3,1);
  assert.equal(f.tick(.035,55,x,y,boosting),0);
  assert.equal(f.tick(.035,55,0,0,true),0);
  assert.equal(f.roll(),0);
 }
});
test('swept crossing accepts an exact radius hit at common refresh rates',()=>{
 for(const hz of [30,60,120,144]){
  const f=new Forge();
  f.drop(0,8,-23.5,1);
  let captures=0;
  for(let i=0;i<hz;i++)captures+=f.tick(1/hz,55,0,12,true);
  assert.equal(captures,1);
 }
});
test('single socket blocks overwrites both before and after rolling',()=>{
 const f=new Forge();
 f.drop(0,5,-1,1);f.drop(0,5,-1,2);
 assert.equal(f.tick(.03,55,0,5,true),1);
 for(const phase of ['stored','loaded']){
  if(phase==='loaded')assert.equal(f.roll(),1);
  f.drop(0,5,-1,2);
  assert.equal(f.tick(.03,55,0,5,true),0);
  assert.equal(f[phase],1);
  assert.ok(f.wakes.every(w=>!w.kind));
 }
 assert.equal(f.fire(),1);
 f.drop(0,5,-1,2);
 assert.equal(f.tick(.03,55,0,5,true),2);
});
test('pool stays bounded, excludes passed spawns and resets between runs',()=>{
 const f=new Forge();
 for(const z of [0,1])f.drop(0,5,z,1);
 assert.ok(f.wakes.every(w=>!w.kind));
 for(let i=0;i<30;i++)f.drop(0,5,-1-i,1);
 assert.equal(f.wakes.length,12);
 assert.equal(f.wakes.filter(w=>w.kind).length,12);
 f.reset();
 assert.equal(f.tick(1,55,0,5,true),0);
 f.drop(0,5,-1,2);f.tick(.03,55,0,5,true);f.roll();f.reset();
 assert.equal(f.fire(),0);
 assert.equal(f.roll(),0);
});
test('closest core wins a simultaneous crossing regardless of insertion order',()=>{
 for(const order of [[1,2],[2,1]]){
  const f=new Forge();
  for(const k of order)f.drop(k===1?3:1,5,-1,k);
  assert.equal(f.tick(.03,55,0,5,true),2);
 }
});
