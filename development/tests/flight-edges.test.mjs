import {test} from 'node:test';
import assert from 'node:assert/strict';
import {CombatEconomy,LOOP} from '../src/combat.ts';
import {advanceTraining} from '../src/tutorial.ts';
import {ROUTE,crossGate,gateX} from '../src/routes.ts';

test('training boost and roll convert once across common display refresh rates',()=>{
 for(const fps of [30,60,90,120,144]){
  const economy=new CombatEconomy();
  let stage='boost',armedEvents=0,boost=65;
  for(let frame=0;frame<2*fps;frame++){
   boost-=LOOP.boostDrain/fps;
   if(economy.tick(1/fps,true)){
    stage=advanceTraining(stage,'armed');
    armedEvents++;
   }
  }
  assert.ok(boost>0);
  assert.equal(armedEvents,1);
  assert.equal(stage,'roll');
  assert.equal(economy.convert(2),2);
  assert.equal(economy.convert(2),0);
  assert.equal(advanceTraining(stage,'reloaded'),'route');
 }
});

test('missed gates remain selectable on retry at boost speed and max frame step',()=>{
 const dz=55*.035;
 assert.deepEqual(crossGate(-.01,dz-.01,0,8),{crossed:true,selected:undefined});
 for(const side of [0,1]){
  let z=ROUTE.startZ*.75, selections=0;
  while(z<4){
   const choice=crossGate(z,z+dz,gateX(side),15);
   if(choice.crossed){assert.equal(choice.selected,side);selections++;}
   z+=dz;
  }
  assert.equal(selections,1);
 }
});
