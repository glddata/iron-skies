import test from 'node:test';
import assert from 'node:assert/strict';
import {Director,modes,phase} from '../src/director.ts';
import {Sweep} from '../src/sweep.ts';
import {Tide} from '../src/tide.ts';
import {Reactor} from '../src/reactor.ts';
const base={x:0,y:6,hull:100,combo:1,phase:1,drive:false,blocked:false};
function run(rating,input={}){
 const d=new Director();d.rating=rating;let count=0;const deck=[];
 for(let i=0;i<60*60;i++){
  const role=d.decide(1/60,1,i/60,{...base,...input});
  if(role){deck.push(role);count+=d.number(role)}
 }
 return {count,deck};
}
test('pressure rises with each mode, camping draws a counter',()=>{
 const [arc,v,a]=[0,1,2].map(n=>run(n));
 assert.ok(arc.count<v.count&&v.count<a.count);
 assert.equal(arc.deck[1],'hunter');
 assert.equal(run(0,{y:1.5}).deck[1],'artillery');
 assert.equal(run(2,{blocked:true}).count,0);
});
test('heavy damage defers next wave, drive surge runs once',()=>{
 const d=new Director();d.decide(.1,1,0,base);
 const hurt={...base,hull:72,drive:true};
 assert.equal(d.decide(.1,1,1,hurt),undefined);
 assert.equal(d.decide(4.5,1,5.5,hurt),'swarm');
 assert.equal(d.decide(.03,1,5.53,hurt),undefined);
});
test('a ram triple expires and cannot pay out twice',()=>{
 const d=new Director();assert.equal(d.ram(),false);d.decide(10,1,10,base);
 assert.deepEqual([d.ram(),d.ram(),d.ram(),d.ram()],[false,false,true,false]);
});
test('exact warning windows with no duplicate sweep hits',()=>{
 for(const m of modes){
  const s=new Sweep();s.warning=m.warn;s.advance(5-m.warn-.01,0,8);assert.ok(!s.charging);
  s.advance(5-m.warn,0,8);assert.ok(s.charging);
  let hits=0;for(let i=0;i<90;i++)hits+=Number(s.advance(5+i/60,0,8));assert.equal(hits,1);
 }
});
test('final phase overrides the shutters',()=>{
 assert.deepEqual([1,.7,.4,.15].map(phase),[1,2,3,4]);
 const t=new Tide();t.opened=7;assert.ok(!t.open);t.meltdown=true;assert.ok(t.open);
});
test('repeated kills cannot sustain overdrive indefinitely',()=>{
 const r=new Reactor();while(!r.active)r.event('ram');
 for(let i=0;i<7;i++){r.tick(1,true,true,false);r.event('formation')}
 assert.equal(r.drive,1);r.tick(1,false,false,false);assert.ok(!r.active);
});
