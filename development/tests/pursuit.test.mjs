import {test} from 'node:test';
import assert from 'node:assert/strict';
import {Pursuit,finishAt,gunsAt} from '../src/pursuit.ts';

test('Destroying batteries shortens the chase, including at low frame rates',()=>{
 for(const hz of [30,60,120]){
  for(const plan of ['ignore','partial','escape','strike']){
   const director=new Pursuit();
   let t=0;
   for(;t<55&&director.time<finishAt;t+=1/hz){
    const guns=gunsAt.map((at,i)=>director.time>=at+2&&plan!=='ignore'&&(i!==1||plan!=='partial'));
    director.step(1/hz,guns,true);
    if(plan==='strike'&&director.strike&&!director.broken&&director.exitAge>=2)director.wreck();
   }
   assert.equal(director.time,finishAt);
   assert.equal(director.broken,plan==='strike');
   assert.equal(director.strike,['strike','escape'].includes(plan));
   assert.ok(plan==='ignore'?t>45:plan==='partial'?t>29&&t<43:t<26);
  }
 }
});
test('escort density reacts to low hull, combo and Overdrive without repeated surges',()=>{
 const d=new Pursuit();
 assert.equal(d.escort(1,1,9,20,false),0);
 assert.equal(d.escort(2,0,9,80,false),4);
 assert.equal(d.escort(3,4,9,80,true),0);
 assert.equal(d.escort(4,0,9,80,true),5);
 assert.equal(d.escort(4.1,0,9,80,true),0);
 assert.equal(d.escort(10,0,9,80,false),3);
 d.time=42;
 assert.equal(d.escort(20,0,9,80,true),0);
});
