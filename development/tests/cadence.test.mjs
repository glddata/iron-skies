import {test} from 'node:test';
import assert from 'node:assert/strict';
import {cannonCooldown} from '../src/combat.ts';
test('held trigger maintains cadence across refresh rates without banking idle shots',()=>{
 for(const hz of [30,60,120,144]){
  let cd=0,n=0;
  for(let i=0;i<hz*10;i++){
   cd=cannonCooldown(cd,1/hz,true);
   if(cd<=0){n++;cd+=.078;}
  }
  assert.equal(n,1+Math.floor((10-1/hz)/.078));
  assert.equal(cannonCooldown(cd,2,false),0);
 }
});
