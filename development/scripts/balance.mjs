// Seeded event simulation. It exercises real resource rules without assuming 3D flight or aim accuracy.
import {Reactor} from '../src/reactor.ts';
import {CombatEconomy} from '../src/combat.ts';
import assert from 'node:assert/strict';
let seed=20261229;
const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
for(const [profile,skill] of [['cannon',0],['casual',.3],['mixed',.65],['expert',.95]]){
 let uptime=0,rams=0,starts=0,seconds=0,wins=0;
 for(let run=0;run<250;run++){
  const r=new Reactor(),economy=new CombatEconomy();
  let hp=100,fuel=75,ammo=3,roll=0,cd=0;
  for(let frame=0;frame<5400&&hp>0;frame++){
   const dt=1/60;
   seconds+=dt;if(r.active)uptime+=dt;
   const boosting=skill>0&&frame%240<skill*140&&(fuel>0||r.active);
   const firing=skill===0||frame%180<130;
   if(r.tick(dt,firing,false,ammo===0))ammo++;
   fuel=Math.max(0,Math.min(100,fuel+dt*(boosting&&!r.active?-24:r.boostRecovery)));
   if(economy.tick(dt,boosting))r.event('boost');
   cd-=dt;roll-=dt;
   if(firing&&cd<=0){r.volley();cd=.078*r.rate;if(rand()<.22&&!boosting)fuel=Math.min(100,fuel+4);}
   if(frame%120===0&&rand()<.62){
    if(rand()<skill*.54&&ammo>0){if(!r.active)ammo--;r.event('missile');r.gain(23);fuel=Math.min(100,fuel+35);}
    else if(boosting&&rand()<skill*.34&&r.ram(0))fuel=Math.min(100,fuel+20);
    else r.event('cannon');
   }
   if(frame%90===0&&roll<=0&&rand()<skill){roll=r.rollDelay;const n=economy.convert(6-ammo);if(n){r.event('reload');ammo+=n;}}
   if(frame%150===0){
    const risk=rand();
    if(risk<skill*.24&&roll<=0){r.event('perfect');r.gain(20);roll=r.rollDelay*.5;ammo=Math.min(6,ammo+1);}
    else if(risk<skill*.46){r.event('near');r.gain(5);fuel=Math.min(100,fuel+12);}
    else if(rand()<.32)hp-=r.absorb(13);
   }
   assert.ok(r.heat>=0&&r.heat<=100&&r.shield>=0&&r.shield<=100&&r.drive<=15&&r.drive>=0&&ammo>=0&&ammo<=6&&Number.isFinite(r.rate));
  }
  starts+=r.starts;rams+=r.ramCount;if(hp>0)wins++;
 }
 console.log(profile,{survived:wins,starts:starts/250,rams:rams/250,overdrivePercent:(100*uptime/seconds).toFixed(1)});
}
