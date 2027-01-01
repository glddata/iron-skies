import {test} from 'node:test';
import assert from 'node:assert/strict';
import {CombatEconomy,LOOP,limitAim} from '../src/combat.ts';
test('boost arms reload after a total one second of boost',()=>{
 const c=new CombatEconomy();assert.equal(c.tick(.6,true),false);assert.equal(c.progress,.6);
 c.tick(10,false);assert.equal(c.armed,false);assert.equal(c.tick(.4,true),true);assert.equal(c.armed,true);
 assert.equal(c.tick(1,true),false);
});
test('charged roll refills two missiles then consumes charge',()=>{
 const c=new CombatEconomy();assert.equal(c.convert(5),0);c.tick(1,true);
 assert.equal(c.convert(5),2);assert.equal(c.armed,false);assert.equal(c.convert(5),0);
});
test('full magazine preserves charge and limited room never overfills',()=>{
 const c=new CombatEconomy();c.tick(1,true);assert.equal(c.convert(0),0);assert.equal(c.armed,true);
 assert.equal(c.convert(1),1);assert.equal(c.progress,0);
});
test('missile reward makes boost loop sustainable',()=>{assert.ok(LOOP.missileBoost>LOOP.boostDrain*LOOP.armSeconds);assert.equal(LOOP.rollMissiles,2);});
test('aim is unrestricted inside cone, clamped at edges',()=>{
 assert.deepEqual(limitAim(4,3),{x:4,y:3,limited:false});assert.deepEqual(limitAim(100,0),{x:12,y:0,limited:true});
 const corner=limitAim(100,100);assert.ok(Math.abs(Math.hypot(corner.x/12,corner.y/8)-1)<1e-10);
});
