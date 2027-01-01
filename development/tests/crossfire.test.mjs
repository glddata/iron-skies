import {test} from 'node:test';
import assert from 'node:assert/strict';
import {Crossfire,eligible,passes} from '../src/crossfire.ts';
import {bindFlightButtons} from '../src/touch.ts';

test('hits, wide misses, deflections and duplicate captures do not load a chamber',()=>{
 const c=new Crossfire();
 assert.equal(c.catchRound(1.599,false),false);
 assert.equal(c.catchRound(3.4,false),false);
 assert.equal(c.catchRound(2,true),false);
 assert.ok(c.catchRound(1.6,false));
 c.advance(.149);assert.equal(c.catchRound(3,false),false);
 c.advance(.001);assert.ok(c.catchRound(3.399,false));
 c.advance(1);assert.ok(c.catchRound(2,false));
 c.advance(9);assert.equal(c.catchRound(2,false),false);
 assert.equal(c.count,3);
});
test('roll without a target retains all shots and target loss stops a burst',()=>{
 const c=new Crossfire();
 for(let i=0;i<3;i++){c.catchRound(2,false);c.advance(.3);}
 c.roll(false);assert.equal(c.take(true),-1);assert.equal(c.count,3);
 c.roll(true);assert.equal(c.take(true),2);
 c.advance(.065);assert.equal(c.take(false),-1);
 c.advance(3);assert.equal(c.take(true),-1);assert.equal(c.count,2);
 c.reset();assert.equal(c.count+c.released+c.captures,0);
});
test('burst launches once per chamber, respects time at different refresh rates',()=>{
 for(const hz of [30,60,90,120,144]){
  const c=new Crossfire();
  for(let i=0;i<3;i++){c.advance(1);c.catchRound(2.5,false);}
  c.roll(true);
  const times=[];
  for(let i=0;i<hz;i++){if(c.take(true)>=0)times.push(i/hz);c.advance(1/hz);}
  assert.equal(times.length,3);
  times.forEach((t,i)=>assert.ok(Math.abs(t-.065*i)<1/hz));
  assert.equal(c.count,0);
 }
});
test('target must be ahead and in range, with a lock or inside the return cone',()=>{
 assert.equal(eligible(0,0,9,1,true),false);
 assert.equal(eligible(0,0,-100,1,false),true);
 assert.equal(eligible(2,0,-100,.99,true),false);
 assert.equal(eligible(0,0,-50,.92,false),false);
 assert.equal(eligible(0,0,-50,.92,true),true);
});
test('last volley have time to clear before the fork',()=>{
 assert.equal(passes.length,9);
 assert.ok(passes.at(-1).at+4<44);
 assert.deepEqual([0,3,6].map(i=>passes[i].at),[5,18,31]);
});
test('a quick ROLL tap between simulation frames is consumed once, cancel and blur reset it',()=>{
 globalThis.window=new EventTarget();globalThis.document=new EventTarget();
 try{
  const root=new EventTarget(),b=new EventTarget();
  b.dataset={key:'KeyE'};b.setPointerCapture=()=>{};b.classList={add(){},remove(){}};
  root.querySelectorAll=()=>[b];
  const btn=bindFlightButtons(root);
  const send=type=>b.dispatchEvent(Object.assign(new Event(type),{pointerId:2,button:0}));
  send('pointerdown');send('pointerup');send('lostpointercapture');
  assert.equal(btn.takeRoll(),true);assert.equal(btn.takeRoll(),false);
  send('pointerdown');send('pointercancel');assert.equal(btn.takeRoll(),false);
  send('pointerdown');window.dispatchEvent(new Event('blur'));assert.equal(btn.takeRoll(),false);
 }finally{delete globalThis.window;delete globalThis.document;}
});
