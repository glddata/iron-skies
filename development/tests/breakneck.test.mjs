import test from 'node:test';
import assert from 'node:assert/strict';
import {Breakneck,GATES,gateLayout,gateRoute,desiredSpeed,COURSE_LENGTH,ESCAPE_DISTANCE,INTERCEPT_START,TAG_TIME,BARRIERS,barrierLayout,timeString,bestKey} from '../src/breakneck.ts';
test('physical gates separate hot from safe, alternate sides and resolve once',()=>{
 for(let i=0;i<GATES.length;i++){
  const l=gateLayout(i);assert.equal(gateRoute(i,l.hot.x,l.hot.y),'hot');assert.equal(gateRoute(i,l.safe.x,l.safe.y),'safe');assert.equal(gateRoute(i,0,1.4),undefined);
  assert.ok(l.hot.x*l.safe.x<0);assert.ok(l.hot.y<l.safe.y);
 }
 const c=new Breakneck();c.distance=GATES[0]-1;const l=gateLayout(0).hot;
 assert.equal(c.step(.035,95,l.x,l.y).gate,'hot');assert.equal(c.step(.035,95,l.x,l.y).gate,undefined);
 assert.equal(c.gates,1);assert.equal(c.hot,1);
});
test('intercept requires reaching 75%, catching carrier, sufficient speed and aligning with the bay',()=>{
 const c=new Breakneck();c.distance=INTERCEPT_START-60;c.carrier=c.distance+450;
 for(let i=0;i<20;i++)c.step(.01,60,0,7);assert.equal(c.tagged,false);assert.equal(c.ready,false);
 c.distance=INTERCEPT_START;c.carrier=c.distance+35;
 c.step(.01,70,15,7);assert.equal(c.intercept,true);
 for(let i=0;i<120;i++)c.step(.01,70,15,7);assert.equal(c.tag,0);
 for(let i=0;i<120;i++)c.step(.01,40,0,7);assert.equal(c.tag,0);
 for(let i=0;i<Math.ceil(TAG_TIME/.01)+1;i++)c.step(.01,80,0,7);assert.equal(c.tagged,true);
 const time=c.time;c.step(.03,80,0,7);assert.equal(c.time,time);
});
test('even impossible full-overdrive speed cannot catch the carrier before 75% in any mode',()=>{
 for(let mode=0;mode<3;mode++){
  const c=new Breakneck(mode);let armed=0;
  while(c.distance<INTERCEPT_START&&!c.failed){const e=c.step(1/60,124,0,7);if(e.intercept)armed++;if(!c.intercept){assert.ok(c.gap>=270);assert.equal(c.ready,false);assert.equal(c.tag,0);}}
  assert.equal(c.failed,false);assert.equal(armed,1);assert.equal(c.intercept,true);assert.ok(c.progress>=.75);assert.ok(c.gap>=400);assert.equal(c.tagged,false);
 }
});
test('carrier charges and surges on a visible schedule, with closing rate equal to physical travel',()=>{
 const c=new Breakneck();let charged=0,burned=0,receded=0;
 for(let i=0;i<1200;i++){const before=c.gap;const e=c.step(1/60,94,0,7);if(e.charge)charged++;if(e.surge)burned++;if(c.closing<0)receded++;assert.ok(Math.abs((before-c.gap)*60-c.closing)<1e-6);}
 assert.ok(charged>=1&&burned>=1);assert.ok(receded>0);assert.ok(c.gap>345);
});
test('barrier crossing is resolved once against the actual moving aperture',()=>{
 for(let mode=0;mode<3;mode++){
  const c=new Breakneck(mode);c.distance=BARRIERS[0]-1;c.carrier=c.distance+500;c.time=9;
  const b=barrierLayout(0,c.time+.035,mode);assert.equal(c.step(.035,80,b.x,5).barrier,'clear');assert.equal(c.step(.035,80,b.x,5).barrier,undefined);
  const d=new Breakneck(mode);d.distance=BARRIERS[0]-1;d.carrier=d.distance+500;d.time=9;assert.equal(d.step(.035,80,-b.x,5).barrier,'contact');
 }
});
test('tail guns cue then fire only inside the final approach',()=>{
 const c=new Breakneck();c.distance=INTERCEPT_START;c.carrier=c.distance+250;let cue=0,fire=0;
 for(let i=0;i<360;i++){const e=c.step(1/60,55,15,7);if(e.tailCue)cue++;if(e.tailFire)fire++;}
 assert.equal(cue,1);assert.equal(fire,1);assert.equal(c.tagged,false);
});
test('inactivity loses the chase at every difficulty',()=>{
 for(let mode=0;mode<3;mode++){const c=new Breakneck(mode);for(let i=0;i<12000&&!c.failed;i++)c.step(1/60,40,0,7);assert.equal(c.result,'escaped');}
});
test('speed changes separation and damage immediately removes surge',()=>{
 const c=new Breakneck();c.carrier=c.distance+650;const before=c.gap;c.step(.1,124,0,5);assert.ok(c.gap<before);
 c.reward('surge',19);assert.equal(desiredSpeed(true,false,false,c.kick,c.stall),105);
 c.impact();assert.equal(c.kick,0);assert.ok(desiredSpeed(true,false,false,c.kick,c.stall)<86);
 assert.ok(desiredSpeed(true,true,false,0,0)>desiredSpeed(true,false,false,0,0));
});
test('deadline is actual carrier travel; no tag survives a lost race',()=>{
 const c=new Breakneck();c.carrier=ESCAPE_DISTANCE-1;c.distance=3000;c.step(.1,40,0,7);assert.ok(c.failed);assert.ok(!c.tagged);
});
test('records are per difficulty, time wraps cleanly',()=>{assert.notEqual(bestKey(0),bestKey(1));assert.equal(timeString(59.99),'1:00.0');assert.equal(timeString(61.2),'1:01.2');});
