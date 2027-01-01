import {test} from 'node:test';
import assert from 'node:assert/strict';
import {bindFlightButtons} from '../src/touch.ts';

function panel(t){
 globalThis.window=new EventTarget();globalThis.document=new EventTarget();
 t.after(()=>{delete globalThis.window;delete globalThis.document;});
 const root=new EventTarget(),fire=new EventTarget();
 root.querySelectorAll=()=>[fire];
 fire.dataset={key:'Space'};fire.setPointerCapture=()=>{};fire.classList={add(){},remove(){}};
 const send=(type,id=1,target=fire)=>target.dispatchEvent(Object.assign(new Event(type),{pointerId:id,button:0}));
 return {fire,send,input:bindFlightButtons(root)};
}
test('lift before the next frame preserves one tap through cooldown without auto-fire',t=>{
 const {input,send}=panel(t);
 send('pointerdown');send('pointerup');send('lostpointercapture');
 assert.equal(input.held.has('Space'),false);
 for(let frame=0;frame<5;frame++)assert.equal(input.fireQueued,true);
 input.clearFire();
 assert.equal(input.fireQueued,false);
});
test('capture failure still receives global release and does not latch FIRE',t=>{
 const {input,send,fire}=panel(t);
 fire.setPointerCapture=()=>{throw Error('capture lost');};
 send('pointerdown');assert.ok(input.held.has('Space'));
 input.clearFire();send('pointerup',1,window);
 assert.equal(input.held.size,0);assert.equal(input.fireQueued,false);
});
test('cancellation, focus loss and resetting play clear pending shots',t=>{
 const {input,send}=panel(t);
 for(const type of ['pointercancel','lostpointercapture','blur']){
  send('pointerdown');
  if(type==='blur')send(type,1,window);else send(type);
  assert.equal(input.fireQueued,false);assert.equal(input.held.size,0);
 }
 send('pointerdown');send('pointerup');input.reset();
 assert.equal(input.fireQueued,false);
});

test('a short missile tap is seen once, but cancellation and pause discard it',t=>{
 const {input,send,fire}=panel(t);
 fire.dataset.key='KeyF';
 send('pointerdown');send('pointerup');send('lostpointercapture');
 assert.ok(input.takeMissile());assert.ok(!input.takeMissile());
 send('pointerdown');send('pointercancel');assert.ok(!input.takeMissile());
 send('pointerdown');input.reset();assert.ok(!input.takeMissile());
});
