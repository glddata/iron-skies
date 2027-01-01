import {test} from 'node:test';
import assert from 'node:assert/strict';
import {Sweep,armour} from '../src/sweep.ts';

test('Mission 1 armour values',()=>{
 assert.deepEqual([...armour.guns,armour.engine,armour.warden],[9,12,15,21,225]);
});
test('1.8 second warning then one hit per alternating sweep every five seconds',()=>{
 for(const hz of [30,60,90,120,144]){
  const s=new Sweep(),warn=[],fired=[],hits=[];
  for(let i=0;i<19*hz;i++){
   const age=i/hz,charging=s.charging,live=s.firing;
   if(s.advance(age,0,8))hits.push(s.direction);
   if(!charging&&s.charging)warn.push(age);
   if(!live&&s.firing)fired.push(age);
  }
  assert.deepEqual(warn,[3.2,8.2,13.2,18.2].map(t=>Math.ceil(t*hz)/hz));
  assert.deepEqual(fired,[5,10,15]);
  assert.deepEqual(hits,[1,-1,1]);
 }
});
test('height locks during charge, either vertical escape works and reset clears the beam',()=>{
 for(const dy of [-3,3]){
  const s=new Sweep();s.advance(3.2,0,8);
  for(let t=3.22;t<6.5;t+=.02)assert.equal(s.advance(t,0,8+dy),false);
  assert.equal(s.height,8);
  s.advance(8.3,0,2);assert.equal(s.height,2);
  s.advance(10,0,2);s.reset();
  assert.ok(!s.firing&&!s.charging&&!s.hit&&s.next===5);
 }
});
