import {test} from 'node:test';
import assert from 'node:assert/strict';
import {cannonSample} from '../src/cannon.ts';
test('four cannon variants have strong attacks, bounded peaks and quiet tails',()=>{
 for(const hz of [44100,48000]){
 const variants=new Set();
 for(let i=0;i<4;i++){
 const a=cannonSample(hz,i);
 variants.add(a[100]);
 assert.ok(a.every(v=>Math.abs(v)<.8));
 assert.ok(a.slice(0,hz*.02).some(v=>Math.abs(v)>.6));
 assert.ok(a.slice(-100).every(v=>Math.abs(v)<.005));
 }
 assert.equal(variants.size,4);
 }
});
