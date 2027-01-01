import test from 'node:test';
import assert from 'node:assert/strict';
import {Reactor} from '../src/reactor.ts';
test('each opening action leads to a rotation in any order',()=>{
 const order=['cannon','boost','reload','missile','ram'];
 for(let i=0;i<5;i++){const r=new Reactor();for(const k of order)r.event(k);assert.equal(r.cycles,1);order.push(order.shift());}
});
test('shield absorbs first and decay never creates a reserve',()=>{
 const r=new Reactor();assert.equal(r.absorb(45),0);assert.equal(r.absorb(15),10);r.tick(9,false,false,false);assert.equal(r.shield,0);
 r.gain(30);for(let i=0;i<300;i++)r.tick(.02,false,false,false);assert.equal(r.shield,20);
});
test('ram spends shield, protects briefly, cools and locks out',()=>{
 const r=new Reactor();r.heat=99;assert.ok(r.ram(1));assert.equal(r.shield,10);assert.equal(r.heat,0);assert.equal(r.absorb(100),0);
 r.gain(70);assert.ok(!r.ram(0));r.tick(1.21,true,false,false);assert.ok(r.ram(0));
});
test('overheated cannon never stops firing and recovers',()=>{
 const r=new Reactor();for(let i=0;i<32;i++)r.volley();assert.ok(r.hot&&Number.isFinite(r.rate));r.tick(2.6,true,false,false);assert.ok(!r.hot);
});
test('variety expires and overdrive cannot run longer than 15 seconds',()=>{
 const r=new Reactor();r.event('near');r.event('perfect');assert.equal(r.variety,1.25);r.tick(6.1,false,false,false);assert.equal(r.variety,1);
 while(!r.active)r.event('ram');assert.equal(r.drive,8);
 for(let i=0;i<100;i++)r.event('near');assert.ok(r.duration<=15);r.tick(15,false,false,false);assert.equal(r.charge,0);assert.ok(!r.active);
});
test('emergency missile timer resets with ammo',()=>{
 const r=new Reactor();assert.equal(r.tick(11,false,false,true),false);r.tick(.1,false,false,false);assert.equal(r.tick(11,false,false,true),false);assert.equal(r.tick(1,false,false,true),true);
});
test('ram readiness is stricter than light ram cost, and drive halves both',()=>{
 const r=new Reactor();r.shield=24;assert.equal(r.canRam(0),false);r.shield=25;assert.ok(r.ram(0));assert.equal(r.shield,10);
 const d=new Reactor();d.shield=25;while(!d.active)d.event('perfect');assert.ok(d.ram(2));assert.equal(d.shield,0);
});
test('hull impact removes charge and shortens drive, armour absorbs safely',()=>{
 const r=new Reactor();r.event('ram');r.absorb(10);assert.equal(r.charge,15);r.absorb(55);assert.equal(r.charge,0);
 while(!r.active)r.event('perfect');r.absorb(2);assert.equal(r.drive,6.5);
});
import {ramContact} from '../src/reactor.ts';
test('automatic ram follows the visible shield, including bank and cooldown',()=>{
 const r=new Reactor();
 assert.equal(ramContact(r,1,4,0,0,false),true);
 assert.equal(ramContact(r,1,4,0,Math.PI/2,false),false);
 assert.equal(ramContact(r,1,0,0,0,true),false);
 assert.equal(ramContact(r,0,5,0,0,false),false);
 r.shield=25;assert.ok(ramContact(r,0,0,0,0,false));assert.ok(!ramContact(r,1,0,0,0,false));
 r.ram(0);r.gain(90);assert.ok(!ramContact(r,0,0,0,0,false));
});
