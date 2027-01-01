import {test} from 'node:test';
import assert from 'node:assert/strict';
import {build} from 'esbuild';
test('fighter geometry, flight controls and shield state work without a renderer',async()=>{
 const bundle=await build({stdin:{contents:`
 import * as T from 'three';
 import {CraftFactory} from './src/assets';
 import {FlightLinkage} from './src/airframe';
 import {Powerplant} from './src/powerplant';
 import {ShieldRig} from './src/shield-rig';
 import {Reactor} from './src/reactor';
 export function setup(){
 const mat=new T.MeshStandardMaterial();
 const m=new Proxy({env:{texture:null}},{get:(o,k)=>o[k]??mat});
 const ship=new CraftFactory(m).player();
 return {ship,link:new FlightLinkage(ship),engine:new Powerplant(ship),rig:new ShieldRig(ship),core:new Reactor()};
 }`,resolveDir:process.cwd(),loader:'ts'},bundle:true,format:'esm',write:false,logLevel:'silent'});
 const {setup}=await import('data:text/javascript;base64,'+Buffer.from(bundle.outputFiles[0].contents).toString('base64'));
 globalThis.document={createElement:()=>({getContext:()=>({fillText(){},fillRect(){}})})};
 try{
 const {ship,link,engine,rig,core}=setup();
 const node=name=>ship.getObjectByName(name);
 assert.ok(node('canopy').material.iridescence>0);
 assert.ok(node('fin1').rotation.z<0&&node('fin-1').rotation.z>0);
 const aperture=[];
 for(const power of [0,.36,1]){
  for(let i=0;i<60;i++)link.update(1/60,0,0,0,power,power===0,3,false);
  aperture.push(node('leaves1').instanceMatrix.array[6]);
 }
 assert.ok(aperture[0]<aperture[1]&&aperture[1]<aperture[2]);
 assert.equal(link.release(),1);
 link.update(.05,.1,.1,.5,.5,false,2,true);
 assert.ok(!node('rack1').visible&&node('rack-1').visible);
 assert.ok(node('gun1').position.z>-1.5);
 assert.ok(node('wing1').rotation.z>0&&node('wing-1').rotation.z<0);
 link.update(.4,0,0,0,.36,false,2,false);
 assert.ok(node('rack1').visible);
 assert.equal(link.release(),-1);
 link.update(.04,0,0,0,.36,false,1,false);
 assert.ok(node('rack1').visible&&!node('rack-1').visible);
 link.reset();
 for(let i=0;i<60;i++){link.update(1/60,.15,.1,.45,true,false,2);engine.update(1/60,true);rig.update(core,false,1/60);}
 const part=n=>ship.getObjectByName(n);
 assert.ok(part('rudder1').rotation.y>.3);
 assert.ok(part('nozzle1').getObjectByName('petal').rotation.x>.1);
 assert.equal(part('kinetic-envelope').material.uniforms.tier.value,2);
 core.ram(1);rig.update(core,false,.02);assert.equal(part('kinetic-envelope').material.uniforms.cool.value,1);
 link.update(.35,0,0,0,false,true,0);
 assert.ok(part('brake-1').rotation.x<-.8);assert.ok(!part('rack1').visible);
 ship.updateMatrixWorld(true);ship.traverse(o=>assert.ok(o.matrixWorld.elements.every(Number.isFinite)));
 }finally{delete globalThis.document;}
});
