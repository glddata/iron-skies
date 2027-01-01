import {test} from 'node:test';
import assert from 'node:assert/strict';
import {Mission,checks,canOffer,relayWindow} from '../src/mission.ts';
import {Sweep,chargeTime,armour} from '../src/sweep.ts';
import {Pursuit,coreWindow,departure} from '../src/pursuit.ts';

test('skill bonuses pay once and reset with the mission',()=>{
 const m=new Mission();
 for(const [key] of checks){
  assert.ok(m.claim(key));assert.ok(!m.claim(key));
 }
 assert.equal(m.grade(true,true,false),'S');
 assert.equal(m.grade(true,false,false),'A');
 assert.equal(m.grade(false,true,true),'C');
 assert.equal(new Mission().skills.size,0);
 assert.equal(new Mission().grade(true,false,false),'B');
});
test('upgrade gates never offer a wasted repair or duplicate chain',()=>{
 assert.ok(!canOffer('Field repairs',100,false));
 assert.ok(canOffer('Field repairs',98,true));
 assert.ok(!canOffer('Chain reaction',73,true));
 assert.ok(canOffer('Chain reaction',100,false));
});
test('relay clears camera before laser warning, even on slow frames',()=>{
 for(const hz of [30,60,120,144]){
  const s=new Sweep();let count=0,ready=.7;
  for(let i=0;i<60*hz;i++){
   const age=i/hz;
   if(age>=ready&&relayWindow(age,s.next,s.charging,s.firing)){
    assert.ok(age+(55+17)/43<s.next-chargeTime);
    count++;ready=age+4.6;
   }
   s.advance(age+1/hz,0,8);
  }
  assert.ok(count>=10);
 }
});
test('core stays in range for seven seconds before withdrawal',()=>{
 assert.equal(coreWindow,7);assert.equal(armour.engine,21);
 const chase=new Pursuit();chase.time=33;chase.step(.01,[true,true,true],true);
 chase.step(coreWindow,[true,true,true],true);
 assert.ok(chase.strike&&chase.time<49);
 chase.step(departure-coreWindow+.01,[true,true,true],true);
 assert.equal(chase.time,49);
});
