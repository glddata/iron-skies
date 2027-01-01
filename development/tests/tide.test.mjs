import {test} from 'node:test';
import assert from 'node:assert/strict';
import {Tide} from '../src/tide.ts';
test('skim requires sustained low flight, triggers once and tolerates a bounce',()=>{
 const t=new Tide();
 assert.equal(t.fly(2,.4),false);t.fly(3,.01);
 assert.equal(t.fly(1.4,.44),false);assert.equal(t.fly(1.4,.02),true);
 assert.equal(t.fly(1.4,.2),false);t.fly(4,.24);assert.ok(t.ready);
 t.fly(4,.02);assert.ok(!t.ready);
});
test('pump sabotage extends each window, radar cancels only the first wave',()=>{
 for(const route of [0,1])for(const sabotage of [true,false]){
  const t=new Tide();t.sabotage=sabotage;t.route=route;t.enter(3);
  assert.equal(t.wave,sabotage&&route?19:8);assert.ok(!t.open);
  t.opened=0;t.advance(6);assert.equal(t.open,sabotage&&!route);
  t.advance(t.window-6);assert.ok(!t.open);t.advance(3);assert.ok(t.open);
 }
});
test('escort escaping adds a salvo and high and low lanes have distinct safe bands',()=>{
 const t=new Tide();t.enter(1);assert.ok(t.safe(5));assert.ok(!t.safe(9));
 t.route=1;t.enter(2);assert.equal(t.next,10);assert.ok(t.safe(10));assert.ok(!t.safe(4));
 t.sunk=true;t.enter(2);assert.equal(t.next,18);
});
