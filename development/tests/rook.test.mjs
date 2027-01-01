import {test} from 'node:test';
import assert from 'node:assert/strict';
import {Rival} from '../src/rook.ts';

test('scout armour absorbs the first pass, with no duplicate entry or hull damage',()=>{
 const r=new Rival();
 assert.equal(r.due(0,60),false);
 assert.equal(r.due(1,1),false);
 assert.equal(r.due(1,2),true);
 r.enter(1);r.damage(42);
 assert.equal(r.armour,0);assert.equal(r.hull,18);
 assert.equal(r.due(1,40),false);
 r.enter(2);assert.equal(r.strength,18);
});
test('armour, partial damage and kills persist across the duel and Warden encounter',()=>{
 const r=new Rival();r.enter(1);r.damage(2.5);r.enter(2);
 assert.equal(r.strength,21.5);
 r.damage(8);assert.equal(r.hull,13.5);
 assert.equal(r.due(3,4),true);
 r.enter(3);assert.equal(r.strength,13.5);
 const killed=new Rival();killed.enter(2);killed.damage(24);
 assert.equal(killed.due(3,12),false);
 assert.equal(new Rival().armour,6);
});
test('the telegraph commits to one position and shorter boost timing still leaves warning',()=>{
 for(const boost of [false,true]){
  const r=new Rival();r.enter(2);
  assert.equal(r.attack(1,3,6,boost),'mark');
  assert.equal(r.attack(1.5,10,7,boost),'');
  assert.equal(r.attack(boost?1.56:1.83,12,9,boost),'fire');
  assert.deepEqual([r.aimX,r.aimY],[3,6]);
 }
});
test('all three passes have a bounded duration and no stranded warning',()=>{
 for(const sector of [1,2,3])for(const hz of [30,60,120])for(const boost of [false,true]){
  const r=new Rival();r.enter(sector);
  for(let i=0;i<hz*r.limit;i++)r.attack(i/hz,0,7,boost);
  assert.ok(r.limit<=10&&r.bursts>=1&&r.bursts<=4);
  assert.equal(r.armed,false);
 }
});
