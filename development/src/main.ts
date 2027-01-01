import {Breakneck,LEGS,GATES,gateLayout,desiredSpeed,timeString,bestKey,METRES,COURSE_LENGTH,COURSE_SCALE,ESCAPE_DISTANCE,INTERCEPT_START,TAG_TIME,BARRIERS,barrierLayout} from './breakneck';
import {BreakneckArt} from './breakneck-art';
import {Director,phase,health,modes,type Role} from './director';
import {DriveRig,silhouette} from './strike';
import {Ocean} from './ocean';
import {Fleet,type Station} from './fleet';
import {Tide} from './tide';
import {coreWindow} from './pursuit';
import {Mission,canOffer,relayWindow,checks,type Skill} from './mission';
import {Sweep,armour} from './sweep';
import {WardenArt} from './warden-art';
import {Rival} from './rook';
import {rookFighter} from './rook-art';
import {Pursuit,finishAt,escapeAt} from './pursuit';
import {Arsenal,batteryFor,mounts} from './arsenal';
import {Crossfire,eligible,passes} from './crossfire';
import {CatchArt} from './catch-art';
import {Fireballs} from './fireball';
import {Wreckage} from './wreckage';
import {bindFlightButtons} from './touch';
import {Wake} from './wake';
import {Lighting} from './lighting';
import {sunlight} from './sunlight';
import {FlightLinkage} from './airframe';
import {wallLimit} from './canyon-profile';
import {Reactor,ramContact} from './reactor';
import {ShieldRig} from './shield-rig';
import {Powerplant} from './powerplant';
import {Aftermath} from './aftermath';
import {Foundry} from './foundry';
import {skyTime} from './atmosphere';
import {Forge} from './forge';
import {ForgeArt} from './forge-art';
import {finishSurfaces,terrainScroll} from './surfaces';
import * as T from 'three';
import './style.css';
import {FlightFeedback} from './feedback';
import {ArcadeAudio} from './audio';
import {TwilightSky,FlightTrails,BurstPool,CameraJuice,ProjectileBatch,ImpactShimmer,CYBER} from './visuals';
import {makeMaterials} from './materials';
import {CraftFactory,animateSurfaces,updateDamageParts} from './assets';
import {CanyonWorld} from './canyon';
import {ROUTE,gateX,containingGate,crossGate,type RouteSide} from './routes';
import {TRAINING_STEPS,advanceTraining,trainingCanDamage,type TrainingStep,type TrainingEvent} from './tutorial';
import {cannonCooldown,CombatEconomy,LOOP,limitAim,type Action} from './combat';
const $=<E extends HTMLElement=HTMLElement>(id:string)=>document.getElementById(id) as E;
const flightFx=new FlightFeedback($<HTMLCanvasElement>('combatFX'));const arcadeAudio=new ArcadeAudio();
const clamp=(v:number,a:number,b:number)=>Math.max(a,Math.min(b,v)), rnd=(a:number,b:number)=>a+Math.random()*(b-a);
const scene=new T.Scene(); scene.background=new T.Color(CYBER.fog);scene.fog=new T.FogExp2(CYBER.fog,.00385);
let renderer:T.WebGLRenderer;
try{renderer=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'});}catch(e){$('error').hidden=false;throw e;}
const handheld=matchMedia('(pointer:coarse)').matches;
const nativeScale=Math.min(devicePixelRatio,handheld?1.15:1.5);
renderer.setPixelRatio(nativeScale);renderer.setSize(innerWidth,innerHeight);renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.04;renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap;$('world').append(renderer.domElement);
const camera=new T.PerspectiveCamera(61,innerWidth/innerHeight,.2,1200);
const sun=sunlight(scene,handheld?1024:2048);
const twilight=new TwilightSky(scene),flightTrails=new FlightTrails(scene),bursts=new BurstPool(scene),cameraJuice=new CameraJuice();
const mats=makeMaterials(renderer,twilight.mesh),crafts=new CraftFactory(mats);
scene.environment=mats.env.texture;scene.environmentIntensity=.32;
const lighting=new Lighting(renderer,camera,sun,twilight.clouds,terrainScroll,skyTime);
const hitWhite=new T.MeshBasicMaterial({color:0xffffff,side:T.DoubleSide});
const glow=new T.MeshBasicMaterial({color:0x95edff}),red=new T.MeshBasicMaterial({color:0xff365f}),cyan=new T.MeshBasicMaterial({color:0x9dfaff});
function mesh(g:T.BufferGeometry,m:T.Material,p:T.Vector3|number[]= [0,0,0],parent:T.Object3D=scene){const o=new T.Mesh(g,m);if(p instanceof T.Vector3)o.position.copy(p);else o.position.set(p[0],p[1],p[2]);parent.add(o);return o;}
function box(x:number,y:number,z:number,m:T.Material,p:number[],g:T.Object3D){return mesh(new T.BoxGeometry(x,y,z),m,p,g);}
function poly(verts:number[],indices:number[],m:T.Material,g:T.Object3D){const b=new T.BufferGeometry();b.setAttribute('position',new T.Float32BufferAttribute(verts,3));b.setIndex(indices);b.computeVertexNormals();return mesh(b,m,[0,0,0],g);}
finishSurfaces(mats);
const player=crafts.player();scene.add(player);player.position.set(0,5,0);player.traverse(o=>{if(o instanceof T.Mesh){o.castShadow=!o.material.transparent;o.receiveShadow=true;}});
const hangarFighter=crafts.player();scene.add(hangarFighter);hangarFighter.position.set(7,7,-6);hangarFighter.scale.setScalar(1.67);hangarFighter.rotation.set(-.36,-.51,-.15);
const idleLinkage=new FlightLinkage(hangarFighter);
const canyon=new CanyonWorld(scene,mats),obstacles=canyon.obstacles;
const linkage=new FlightLinkage(player);
let brake=false,throttle=30,wallTimer=0;
const engines=new Powerplant(player);
const shieldRig=new ShieldRig(player);
let core=new Reactor(),driveSound=false,rollLength=.62;
function award(n:number){score+=Math.round(n*core.multiplier*director.mode.score);}

const aftermath=new Aftermath(scene,player),foundry=new Foundry(canyon.strips,mats);
const fires=new Fireballs(scene);
const wreckage=new Wreckage(scene,crafts,aftermath,bursts);
function secondary(p:T.Vector3,boss:boolean){
 if(state!=='play')return;
 fires.ignite(p,boss?6.3:2.3);
 if(boss)flareWorld(p,true);
 arcadeAudio.secondary(boss);
}
const wake=new Wake(scene,player,obstacles,foundry.yards);
let worldSpeed=12;
const forge=new Forge(),rig=new ForgeArt(scene,player);
let forgeFlash=0,wakeHint=false;
const projectiles=new ProjectileBatch(scene),shimmer=new ImpactShimmer(player);
const speedLines:T.Mesh[]=[];for(let i=0;i<44;i++){const m=mesh(new T.BoxGeometry(.035,.035,rnd(4,13)),new T.MeshBasicMaterial({color:i%3===0?0xffce98:0xe1ecfc,transparent:true,opacity:.32,depthWrite:false,blending:T.AdditiveBlending}),[rnd(-25,25),rnd(0,22),rnd(-160,10)]);m.visible=false;speedLines.push(m);}
const bulletGeo=new T.BoxGeometry(.14,.14,3),missileGeo=new T.CylinderGeometry(.13,.22,2.6,6),hostileGeo=new T.SphereGeometry(.55,6,4);
const glowTexture=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d')!;const r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.13,'rgba(255,255,255,.85)');r.addColorStop(.35,'rgba(255,255,255,.2)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,64,64);return new T.CanvasTexture(c);})();
const newFlare=(color:number,opacity:number)=>new T.Sprite(new T.SpriteMaterial({map:glowTexture,color,transparent:true,opacity,blending:T.AdditiveBlending,depthWrite:false}));
const jetGlows=[-1,1].map(side=>{const o=newFlare(0x48dcff,.55);o.position.set(side*.95,-.03,3.15);o.scale.set(1,1,1);player.add(o);return o;});
let muzzleTime=0;
const muzzleLights=[-1,1].map(side=>{
 const sprite=newFlare(0x87eeff,.8);sprite.position.set(side*1.75,.35,-1.5);sprite.visible=false;player.add(sprite);return sprite;
});
const worldFlares=Array.from({length:24},()=>{const obj=newFlare(0xffd499,0);obj.visible=false;scene.add(obj);return {obj,life:0,max:1,size:1};});
function flareWorld(p:T.Vector3,large:boolean){const f=worldFlares.find(f=>f.life<=0)||worldFlares.reduce((a,b)=>a.life<b.life?a:b);f.size=large?8:3.2;f.obj.position.copy(p);f.obj.scale.setScalar(f.size);f.obj.material.color.setHex(large?0xffb36c:0xffe5b8);f.obj.material.opacity=.7;f.obj.visible=true;f.life=f.max=large?.48:.22;bursts.shockwave(p,large);}
const shotPool:T.Mesh[]=Array.from({length:512},()=>new T.Mesh(bulletGeo,cyan));
function shotMesh(g:T.BufferGeometry,m:T.Material,p:T.Vector3){const o=shotPool.pop()||new T.Mesh(g,m);o.geometry=g;o.material=m;o.position.copy(p);o.quaternion.identity();return o;}
function releaseShot(o:T.Mesh){if(shotPool.length<512)shotPool.push(o);}
type Enemy={chaseGate?:number,elite?:boolean,role?:Role,committed?:boolean,guard?:Enemy,mark?:T.Vector3,naval?:Station,practice?:boolean,battery?:number,escort?:{shape:number,j:number},volley?:{x:number,y:number,sent:number},linked?:boolean,obj:T.Group,hp:number,max:number,baseX:number,baseY:number,age:number,phase:number,kind:number,shot:number,tag:HTMLDivElement,near:boolean,formation?:number,flash?:number};
type Shot={scaled?:boolean,skip?:T.Vector3,returned?:boolean,pattern?:number,pierced?:Set<Enemy>,obj:T.Mesh,v:T.Vector3,life:number,damage:number,hostile:boolean,target?:Enemy,missile?:boolean,mode?:Action,near?:boolean,reflected?:boolean};
let enemies:Enemy[]=[],shots:Shot[]=[];
const shotStart=new T.Vector3(),shotTarget=new T.Vector3(),shotClosest=new T.Vector3(),shotLine=new T.Line3();
const shotDistance=(p:T.Vector3)=>shotLine.closestPointToPoint(p,true,shotClosest).distanceTo(p);
let state:'menu'|'play'|'paused'|'end'='menu',stage=1,elapsed=0,clock=0,score=0,kills=0,combo=1,bestCombo=1,comboTimer=0,hp=100,boost=100,missiles=6,maxMissiles=6,damage=1,fireInterval=.078,missileDamage=8,rollCooldown=0,roll=0,rollDir=1,fireCd=0,missileCd=0,spawnCd=1,repairOnKill=0,chain=false,gamepadPrev:boolean[]=[],lock:Enemy|undefined,boosting=false,shake=0,callTimer=0,lastStageBoss=false,bossDefeatTimer=-1,spread=0;
let hitFreeze=0,previousLock:Enemy|undefined;let economy=new CombatEconomy(),boostEmpty=false,rollHeld=false,nearGround=false,groundTimer=0,slowTime=0,formationId=0,wasBoosting=false,ringTime=0,loopCount=0,perfectTimer=0;
const formations=new Map<number,{total:number,killed:number,escaped:boolean}>();
type Gate={mesh:T.Group,material:T.MeshBasicMaterial,accent:string,color:number,side:RouteSide,upgrade:Upgrade};
type Fork={group:T.Group,gates:[Gate,Gate],chosen?:RouteSide,misses:number};
let fork:Fork|undefined;
let trainingStep:TrainingStep='aim',trainingLock=0,trainingSpawn=0,trainingComplete=false;try{trainingComplete=localStorage.getItem('iron-skies-trained')==='yes';}catch{}
let routeRewardTimer=0,routePalette=new T.Color(CYBER.fog),routeTarget=new T.Color(CYBER.fog);

const reloadRing=mesh(new T.TorusGeometry(3.7,.09,5,32),new T.MeshBasicMaterial({color:0xffb660,transparent:true,opacity:0,depthWrite:false}),[0,5,0]);reloadRing.rotation.x=Math.PI/2;reloadRing.visible=false;
const rewardRing=mesh(new T.TorusGeometry(2.8,.13,5,30),new T.MeshBasicMaterial({color:0x9eeaff,transparent:true,opacity:0,depthWrite:false}),[0,5,0]);rewardRing.visible=false;

const aimPoint=new T.Vector3(0,5,-75),aimDirection=new T.Vector3(0,0,-1),aimRaycaster=new T.Raycaster(),aimPlane=new T.Plane(new T.Vector3(0,0,1),75),aimHit=new T.Vector3();
let aimSource:'forward'|'mouse'|'pad'='forward',mouseX=innerWidth/2,mouseY=innerHeight/2,mouseFire=false,mouseMissile=false,aimLimited=false;
function updateAim(p:Gamepad|null|undefined){
 const rx=p?.axes[2]||0,ry=p?.axes[3]||0;
 if(Math.hypot(rx,ry)>.15)aimSource='pad';
 let x=0,y=0;
 if(aimSource==='mouse'){aimRaycaster.setFromCamera(new T.Vector2(mouseX/innerWidth*2-1,1-mouseY/innerHeight*2),camera);if(aimRaycaster.ray.intersectPlane(aimPlane,aimHit)){x=aimHit.x-player.position.x;y=aimHit.y-player.position.y;}}
 else if(aimSource==='pad'){x=rx*12;y=-ry*8;}
 const a=limitAim(x,y);aimLimited=a.limited;
 aimPoint.set(player.position.x+a.x,player.position.y+a.y,-75);
 aimDirection.copy(aimPoint).sub(player.position).normalize();
}
let best=0;try{best=Number(localStorage.getItem('iron-skies-best')||0);}catch{}$('best').textContent=String(best).padStart(6,'0');
const touchButtons=bindFlightButtons($('touch'));
const keyboard=new Set<string>();
const keys={has:(code:string)=>keyboard.has(code)||touchButtons.held.has(code),
 add:(code:string)=>keyboard.add(code),delete:(code:string)=>keyboard.delete(code),
 clear:()=>{keyboard.clear();touchButtons.reset();}};let touchX=0,touchY=0,muted=false;
function beep(f:number,t=.12,type:OscillatorType='square',vol=.055,finish=f*.75){arcadeAudio.beep(f,t,type,vol,finish);}
function soundReady(){arcadeAudio.start();}
const remove=(o:T.Object3D)=>scene.remove(o);function removeEnemy(o:T.Group){scene.remove(o);}
const sweep=new Sweep(),beamArt=new WardenArt(scene);
const laserCue=$('laserCue');
function clearLaser(){
 sweep.reset();beamArt.hide();laserCue.hidden=true;
}
function laserAttack(e:Enemy){
 const wasHit=sweep.hit,priming=sweep.charging,live=sweep.firing,step=Math.floor(sweep.intensity*6);
 const contact=sweep.advance(e.age,player.position.x,player.position.y);
 if(live&&!sweep.firing&&!wasHit)badge('EVADE');
 beamArt.update(sweep,e.obj.position,e.age);
 if(sweep.charging&&!priming){callTimer=0;$('callout').style.opacity='0';}
 if(sweep.charging&&(!priming||step!==Math.floor(sweep.intensity*6)))arcadeAudio.chargeLaser(sweep.intensity);
 if(sweep.firing&&!live){arcadeAudio.fireLaser();cameraJuice.impact(0,.4,.26);}
 if(contact)hitPlayer(35,false,e.obj.position);
 laserCue.hidden=!sweep.charging&&!sweep.firing;
 if(laserCue.hidden)return;
 const safe=Math.abs(player.position.y-sweep.height)>2.25;
 laserCue.classList.toggle('clear',safe);
 const order=safe?'CLEAR':sweep.height<8.2?'▲ CLIMB':'▼ DIVE';
 const arrow=sweep.direction>0?'❯❯❯':'❮❮❮';
 const label=order+'   '+arrow+'   '+(sweep.charging?'LASER '+(sweep.next-e.age).toFixed(1)+'s':'SWEEP');
 if(laserCue.textContent!==label)laserCue.textContent=label;
 laserCue.style.setProperty('--charge',100*sweep.intensity+'%');
}
let black=false,tide=new Tide();
let chase:Breakneck|undefined;const chaseArt=new BreakneckArt(scene);const chaseThreatAim=new T.Vector3();
const fleet=new Fleet(),ocean=new Ocean(twilight.clouds,handheld);
scene.add(fleet,ocean);fleet.visible=ocean.visible=false;
const seaFog=new T.Color(0x426482);
function theatre(sea:boolean){
 black=sea;lighting.sea(sea);tide=new Tide();fleet.visible=ocean.visible=sea;twilight.mesh.visible=!sea;
 $('game').classList.toggle('sea',sea);
 try{$('seaBest').textContent=String(Number(localStorage.getItem('iron-tide')||0)).padStart(6,'0')}catch{}
 document.querySelector('.brand small')!.textContent=sea?'OPERATION BLACK TIDE':'OPERATION DUSTFALL';
 if(sea){
  for(const g of canyon.strips)g.visible=false;
  for(const g of fleet.children)g.visible=false;
  fleet.spray=0;ocean.u.ship.value.setScalar(0);ocean.u.drift.value=0;
 }else canyon.advance(0,0);
 $('reticle').classList.remove('skipping');$('seaBand').hidden=true;
}
const deckPoint=new T.Vector3();
function deckHit(e:Enemy,distance:(p:T.Vector3)=>number){
 const pos=e.obj.position;
 if(e.naval==='escort')return [-13,13].some(x=>distance(deckPoint.set(x,10,-59))<3.8);
 return (e.naval==='port'||e.naval==='starboard')&&distance(deckPoint.set(pos.x,10,-40))<4;
}
function station(name:Station,x:number,y:number,z:number,health:number){
 spawnEnemy(x,y,z,name==='intake'?2:1,undefined,fleet.targets[name]);
 const e=enemies[enemies.length-1];e.hp=e.max=health;e.naval=name;
 e.tag.className='battery naval';e.shot=2.1;
}
function navalKill(part:Station){
 if(part==='port'||part==='starboard'){
  if(!tide.disarmed++){tide.opened=0;arcadeAudio.bulkhead(true);station('intake',0,8,-45,260);announce('INTAKE OPEN');}
  else announce('BOW GUNS SILENT');
 }else{
  tide.resolved=elapsed;laserCue.hidden=true;$('seaBand').hidden=true;fleet.markers.visible=fleet.salvo.visible=false;
  if(part==='intake'){
   tide.escape=.001;hp=Math.max(1,hp);arcadeAudio.freight();announce('FLY THROUGH');
   for(const s of shots)s.life=0;
  }else if(part==='escort'){tide.sunk=true;award(3000);arcadeAudio.freight();announce('DESTROYER SUNK   +3000');}
  else{tide.sabotage=true;award(2000);announce(tide.route?'RADAR DOWN   •   SKY CLEAR':'PUMPS DOWN   •   +2s OPEN');}
 }
}
function retireFleet(){
 for(const e of enemies){restoreEnemy(e);removeEnemy(e.obj);e.tag.remove();e.hp=0}
 enemies=[];shots.forEach(s=>releaseShot(s.obj));shots=[];lock=undefined;
 laserCue.hidden=true;$('seaBand').hidden=true;fleet.salvo.visible=fleet.markers.visible=false;
}
function broadside(){
 const left=tide.next-elapsed,high=tide.high,safe=tide.safe(player.position.y);
 const active=left<=director.mode.warn&&left>-.22;
 laserCue.hidden=$('seaBand').hidden=!active;fleet.markers.visible=active;fleet.salvo.visible=active&&left<.52;
 if(left<=-.22){tide.high=!high;tide.next+=stage===3?5.6-.49*(bossPhase-1):8;tide.lastBeat=-1;tide.salvos++;return}
 if(!active)return;
 const u=clamp(1-left/director.mode.warn,0,1),beat=Math.floor(u*6);
 if(beat!==tide.lastBeat){
  tide.lastBeat=beat;arcadeAudio.chargeLaser(u);callTimer=0;$('callout').style.opacity='0';
  if(beat===4)arcadeAudio.battery();
  if(beat===6){
   if(safe){badge('EVADE');nearMiss(boosting);}else hitPlayer(24,false);
   cameraJuice.impact(0,high?-1:1,safe?.16:.42);
  }
 }
 laserCue.classList.toggle('clear',safe);laserCue.style.setProperty('--charge',u*100+'%');
 laserCue.textContent=(safe?'CLEAR':high?'▼ DIVE':'▲ CLIMB')+'   '+(high?'HIGH FLAK':'BROADSIDE')+'   '+Math.max(0,left).toFixed(1);
 $('seaBand').classList.toggle('low',high);
 fleet.markers.position.set(0,high?6:9,-22);fleet.salvo.position.set(0,high?10.5:4.5,-left*113);
}
function fleetTick(dt:number){
 if(tide.entered!==stage){tide.enter(stage);if(stage===1)tide.next=18;if(stage===3)tide.next=14;}
 const exposed=tide.open;tide.advance(dt);if(exposed!==tide.open)arcadeAudio.bulkhead(tide.open);
 if(stage===2&&(tide.resolved>=0||elapsed>=60)){
  if(duelAt<0){duelAt=elapsed;retireFleet();}
  if(elapsed-duelAt<3)return;
  if(!duel){
   spawnEnemy(0,9,-138,1);duel=enemies[enemies.length-1];duel.elite=true;duel.hp=duel.max=54;duel.role='hunter';duel.shot=2.4;
   duel.obj.scale.multiplyScalar(1.42);silhouette(duel.obj,'hunter');
   duel.tag.className='battery';announce('KESTREL   •   INTERCEPT');arcadeAudio.horn();
  }
  if(duel.hp>0&&duel.age<18)return;
  if(duel.hp>0)announce('KESTREL ESCAPED');
  if(!fork){retireFleet();chooseUpgrade()}return;
 }
 if(stage===1&&((tide.resolved>=0&&elapsed-tide.resolved>3.6)||elapsed>=59)){
  if(!fork){retireFleet();chooseUpgrade()}return;
 }
 if(tide.resolved>=0)return;
 if(stage===2&&elapsed>=3&&elapsed<8){
  const height=tide.route?6:10;
  const z=(elapsed-7)*30;
  const pass=tide.route?player.position.y>height+1.5:player.position.y<height-1.5;
  if(z<0&&z>-73){
   laserCue.hidden=false;laserCue.classList.toggle('clear',pass);
   laserCue.textContent=pass?'CLEAR   •   PIPE BRIDGE':tide.route?'▲ CLIMB OVER PIPE':'▼ DIVE UNDER PIPE';
   laserCue.style.setProperty('--charge',100*(1+z/73)+'%');
  }else laserCue.hidden=true;
  if(!tide.crossed&&z>=0){tide.crossed=true;if(!pass)hitPlayer(14,false);else{stunt('THREAD',250);addBoost(15,true);arcadeAudio.flyby()}}
 }
 if(stage===2&&elapsed>=21&&tide.wave<20&&director.rest<=0){
  tide.wave=Infinity;sortie('suppressor',3);announce('BREAK THE JAMMER');
 }
 if(stage===1&&elapsed>15&&!fleet.targets.escort.parent)station('escort',0,4,-59,64);
 if(stage===2&&elapsed>32){
  const n=tide.route?'mast':'pump';
  if(!fleet.targets[n].parent)station(n,tide.route?11:-11,tide.route?12:3.5,-66,48);
 }
 if(stage===3&&elapsed>10&&!lastStageBoss){
  arcadeAudio.horn();
  lastStageBoss=true;station('port',-17,6,-40,44);station('starboard',17,6,-40,44);
  announce(tide.silent?'RADAR DOWN   •   NO ESCORT':tide.window===8?'INTAKE   +2s':'BREAK A BOW GUN');
 }
 if(stage!==2||elapsed>=8)broadside();
}
function fleetView(dt:number,speed:number){
 const f=fleet,gap=fork&&fork.chosen===undefined,t=tide.resolved<0?0:(tide.sink+=dt);
 const rig=stage===2&&!gap,boss=stage===3;
 ocean.step(dt,speed,player.position,stage>1,!laserCue.hidden||!!gap);
 const ship=ocean.u.ship.value;ship.setScalar(0);
 const sailing=stage===1&&(!gap||tide.sunk&&t<3);
 f.crossing.visible=rig&&elapsed>=.3&&elapsed<8;
 f.crossing.position.set(0,tide.route?6:10,(elapsed-7)*30);
 f.wreck.visible=boss&&tide.escape>0&&tide.escape<1.3;
 f.wreck.position.set(0,8-tide.escape*tide.escape*13,-45+24*tide.escape);
 f.wreck.rotation.set(tide.escape*1.35,0,tide.escape*2);
 f.escort.visible=sailing;f.mast.visible=rig&&(duelAt<0||tide.sabotage&&t<2)&&elapsed>24&&!!tide.route;f.pumps.visible=rig&&(duelAt<0||tide.sabotage&&t<2)&&elapsed>24&&!tide.route;
 const z=-66-Math.max(0,15-elapsed)*22;
 if(sailing){
  f.escort.position.set(0,-t*9,z);f.escort.rotation.set(0,Math.max(0,15-elapsed)*.21,Math.min(.55,t*.35));ship.set(0,25,z+6);
 }
 f.mast.position.set(tide.route?11:-11,tide.route?0:-8,-74-Math.max(0,32-elapsed)*35);f.mast.rotation.z=-t*1.2;
 f.pumps.position.set(-11,-t*3,f.mast.position.z);
 const drift=ocean.u.drift.value;
 f.rigs.forEach((g,i)=>{
  const along=i<4&&rig;
  g.visible=true;g.scale.setScalar(along?1:1.2+i*.08);
  g.position.set(along?0:(i%2?1:-1)*(103+18*(i%3)),0,along?32-(4*100+i*100-drift%400)%400:20-(700+i*103-drift*.51%700)%700);
 });
 const cross=tide.escape,forward=25*cross-Math.max(0,10-elapsed)*27;
 f.bridge.visible=boss;f.bridge.position.set(0,20+cross*11,-54+forward);
 if(boss)ship.set(0,27,-42+forward);
 for(const [i,s] of [-1,1].entries()){
  const h=f.halves[i],d=f.doors[i],a=f.guns[i],x=(17+cross*11)*s;
  h.visible=d.visible=boss;h.position.set(x,-cross*2,-77+forward);h.rotation.z=-s*cross*.18;
  a.visible=(sailing||boss)&&!cross;
  if(sailing)a.position.set(13*s,10-t*13,z+2);
  else a.position.set(x,(i?f.targets.starboard:f.targets.port).parent?9:0,-46+forward);
  a.rotation.x=tide.high?-.25:.14;
  a.rotation.y=boss&&bossPhase>=2?Math.sin(elapsed*2.3)*.42:0;
  if(boss&&bossPhase>=3){h.rotation.z+=s*.09;h.position.x+=s*2}
  if(boss)f.bridge.rotation.z=bossPhase>=3?-.16:0;
  d.rotation.z=bossPhase===4?s*.53:0;
  d.position.set(s*(4+(tide.open||cross?8:0)+cross*10),8-cross*7,-42+forward);
 }
 f.targets.intake.rotation.z+=dt*(1.4+.65*bossPhase);
 f.guide.visible=stage===1&&!gap&&elapsed>=14&&!tide.sunk;
 f.guide.position.set(0,1,-37+drift%4);
 f.spray=Math.max(0,f.spray-dt);f.splash.visible=f.spray>0;
 f.splash.scale.setScalar(.5+(.35-f.spray)*5);f.splash.position.y=-3+f.spray*10;
 if(stage===2&&tide.sabotage&&!tide.route&&t>0&&t<2){f.splash.position.set(-11,2,-65);f.splash.visible=true;}
}
function seaPanel(route:boolean){
 $('sector').textContent=['','01   OPEN WATER',tide.route?'02   CRANE DECK':'02   FLOOD CHANNEL','03   LEVIATHAN'][stage];
 const remaining=Math.ceil((stage===1?59:60)-elapsed);
 $('objective').textContent=route?'FLY THROUGH A GATE':tide.escape?'FLY CLEAR':stage===1?
 (tide.sunk?'DESTROYER SUNK':elapsed<14?'INTERCEPT FIGHTERS':elapsed<22&&!tide.ready?'DIVE TO SKIP MISSILES':'SINK DESTROYER  '+remaining+'s'):
 stage===2&&duelAt>=0?(duel?'KESTREL   '+Math.max(0,Math.ceil(18-duel.age))+'s':'REGROUP'):stage===2?(tide.sabotage?'SABOTAGE COMPLETE':(elapsed<29?(elapsed>8?'CLEAR THE RIG FIELD':tide.route?'CLIMB TO RADAR':'SKIM BELOW PIPES'):tide.route?'BREAK RADAR':'BREAK PUMPS')+'  '+remaining+'s'):
 elapsed<10?'FORTRESS APPROACH':bossPhase===4?'MELTDOWN • FIRE AT WILL':!tide.disarmed?'BREAK EITHER BOW GUN':(tide.open?'HIT INTAKE  ':'SEALED  ')+((tide.window+(tide.open?0:3))-tide.opened).toFixed(1)+'s';
 if(stage<3)$('progress').style.width=(route||tide.resolved>=0?100:100*elapsed/(stage===1?59:60))+'%';
 if(tide.ready&&!route&&!tide.escape&&lock?.naval&&lock.naval!=='mast')$('skillHint').textContent=missiles||core.active?'SKIP READY':'ROLL TO RELOAD';
}

let director=new Director(),difficulty=0,bossPhase=1,bossBurst=0,scoreDisplay=0,bonusTime=0,barrelSide=1,nearLock=0;
let duel:Enemy|undefined,duelAt=-1;
const driveRig=new DriveRig(),goldShot=new T.MeshBasicMaterial({color:0xffca49});player.add(driveRig);driveRig.visible=false;
function selectMode(n:number){
 difficulty=n;director.rating=n;
 document.querySelectorAll('#modes button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)));
 $('modeHint').textContent=['Standard patrols','Faster salvos','Maximum pressure'][n]+'  •  ×'+modes[n].score;
 try{localStorage.setItem('iron-mode',String(n))}catch{}
}
document.querySelectorAll<HTMLButtonElement>('#modes button').forEach((b,i)=>b.onclick=()=>{selectMode(i);beep(350+i*150,.08)});
try{selectMode([0,1,2].includes(Number(localStorage.getItem('iron-mode')))?Number(localStorage.getItem('iron-mode')):0)}catch{selectMode(0)}
function stunt(label:string,points:number){
 if(!stage)return;
 const before=score;award(points);bonusTime=1.1;
 const b=$('bonus');b.textContent=label+'  +'+(score-before).toLocaleString('en-GB');b.hidden=false;
 b.getAnimations().forEach(a=>a.cancel());
 b.animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,offset:.12},{opacity:1,offset:.78},{opacity:0,transform:'translateY(-8px)'}],1100);
 beep(740,.14,'triangle',.07,1460);
}
function sortie(role:Role,forced?:number){
 const count=Math.min(forced??director.number(role),14-enemies.filter(e=>e.hp>0&&e.role).length);
 if(count<=0)return;
 const id=++formationId;if(count>1)formations.set(id,{total:count,killed:0,escaped:false});
 let guard:Enemy|undefined;
 for(let i=0;i<count;i++){
  const r=role==='suppressor'&&i?'hunter':role;
  const x=role==='suppressor'?(i?Math.ceil(i/2)*(i%2?7:-7):0):(i-(count-1)/2)*(role==='swarm'?4.7:9);
  const y=r==='artillery'&&player.position.y<3.2?2:r==='swarm'?5+Math.abs(x)*.32:r==='suppressor'?11:i%2?5:9;
  spawnEnemy(clamp(x,-19,19),y,-117-i*4,r==='bulwark'||r==='artillery'||r==='suppressor'?1:0,count>1?id:undefined);
  const e=enemies[enemies.length-1];e.role=r;e.hp=e.max=health[r];e.guard=guard;e.shot=1.25+i*.19;
  if(r==='suppressor')guard=e;
  silhouette(e.obj,r);
  if(guard&&guard!==e)e.tag.classList.add('screened');
  if(r==='lancer'||r==='bulwark'||r==='suppressor'){
   e.tag.classList.add('special',r);e.tag.textContent=r==='lancer'?'RAM':r==='bulwark'?'MSL':'JAM';
  }
 }
}
function attackRun(e:Enemy,dt:number){
 const p=e.obj.position,r=e.role!,pilot=player.position;
 if(e.guard&&e.guard.hp<=0){e.guard=undefined;e.tag.classList.remove('screened');fx(p,5)}
 const closing=r==='lancer'?46:r==='swarm'?31:21;
 p.z+=dt*(closing+(throttle-30)*.34)*(r==='lancer'&&p.z>-52?1.55:1);
 if(e.elite){
  p.z=Math.min(-51,-138+e.age*37)+6*Math.sin(e.age*2);
  const crossing=T.MathUtils.smoothstep(e.age%4,1.9,3.4),side=Math.floor(e.age/4)%2?-1:1;
  p.x=side*(1-crossing*2)*12;p.y=8+4.2*Math.sin(e.age*1.6);e.obj.rotation.z=side*crossing*(1-crossing)*3.6;
  e.tag.style.setProperty('--health',100*e.hp/e.max+'%');
 }else if(r==='lancer'){
  if(p.z<-46){p.x=T.MathUtils.damp(p.x,pilot.x,3,dt);p.y=T.MathUtils.damp(p.y,pilot.y,4,dt)}
  else if(!e.committed){e.committed=true;e.tag.classList.add('committed');arcadeAudio.flyby()}
  e.tag.textContent=core.canRam(0)&&!roll?'RAM':'DODGE';
 }else{
  p.x=clamp(e.baseX+Math.sin(e.age*1.6)*(r==='hunter'?7:1.2),-21,21);
  p.y=e.baseY+.7*Math.sin(e.age*2.3);
 }
 if(!e.elite)e.obj.rotation.z=.27*Math.cos(e.age*2);
 if(r==='swarm'&&p.z<-65&&e.shot>0&&e.age>1.1){if(Math.abs(e.baseX)<4&&laserCue.hidden)enemyFire(e);e.shot=-1}
 if(r==='lancer'||r==='swarm'||p.z>-20)return;
 e.shot-=dt;
 if(e.shot<.75&&r==='hunter'&&!e.committed){
  e.committed=true;e.mark=pilot.clone();e.tag.classList.add('committed');
 }
 if(e.shot<=0&&laserCue.hidden){
  if(r!=='suppressor')enemyFire(e);
  e.tag.classList.remove('committed');e.committed=false;e.mark=undefined;
  e.shot=r==='hunter'?1.35:2.5;
 }
}
function combatDirector(dt:number){
 const boss=enemies.find(e=>e.kind===2&&e.hp>0);
 const warning=!laserCue.hidden||(!black&&stage===3&&!!boss&&sweep.next-boss.age<2.4);
 const recovery=black?(stage===2&&duelAt>=0)||(stage<3&&tide.resolved>=0)||(stage===3&&tide.silent&&elapsed>=8&&elapsed<19):
  (stage===1&&(pursuit.time<9||pursuit.broken||pursuit.time>37))||(stage===2&&(elapsed<10||elapsed>40));
 const role=director.decide(dt,stage,elapsed,{x:player.position.x,y:player.position.y,hull:hp,combo,drive:core.active,
  blocked:warning||recovery||!!tide.escape||enemies.filter(e=>e.hp>0&&!e.naval).length>=7,phase:bossPhase});
 if(role)sortie(role);
 if(!boss)return;
 const next=phase(boss.hp/boss.max);
 if(next>bossPhase){
  bossPhase=next;bossBurst=.9;arcadeAudio.bulkhead(true);
  bursts.shockwave(boss.obj.position,true,0xff7733);
  if(next===2&&!(black&&tide.silent&&elapsed<19))sortie('hunter',2);
  if(next===3&&!(black&&tide.silent&&elapsed<19))sortie('lancer',2);
  if(next===4){tide.meltdown=true;arcadeAudio.horn()}
  announce(['','','FLIGHT DECK OPEN','HULL BREACH','MELTDOWN'][next]);
 }
 if(!black){
  for(const s of [-1,1]){
   const gun=boss.obj.getObjectByName('turret-'+s);
   if(gun){gun.rotation.y=Math.sin(elapsed*3)*.6;gun.position.x=s*(4.6+(bossPhase-1)*1.3)}
  }
  boss.obj.rotation.z=.04*bossPhase*Math.sin(elapsed);
 }
 if(bossPhase>=2){
  bossBurst-=dt;
  if(bossBurst<=0&&!warning){
   bossBurst=bossPhase===4?1.4:bossPhase===3?2.15:3.1;
   if(black||bossPhase>=3)enemyFire(boss);
   if(black){
    for(const s of [-1,1]){
     const p=boss.obj.position.clone();p.x=s*18;p.y=15;
     const v=player.position.clone().sub(p);v.x+=s*4*Math.cos(elapsed*2.3);
     shots.push({obj:shotMesh(hostileGeo,red,p),v:v.normalize().multiplyScalar(58),life:2,damage:8,hostile:true});
    }
   }
   if(bossPhase>=3){
    const p=boss.obj.position.clone();p.x+=elapsed%2>1?7:-7;p.y+=5;
    fx(p,16,true);fires.ignite(p,1.35);aftermath.breakUp(p,0);
   }
  }
 }
}

function clearCombat(){
 chase=undefined;chaseArt.hide();ocean.visible=false;ocean.position.y=0;$('chaseHUD').hidden=$('chaseLabels').hidden=true;$('game').classList.remove('breakneck','mach','carrier-surge','chase-terminal');$('nextChase').hidden=true;for(const g of canyon.strips)g.position.y=0;twilight.mesh.visible=true;(scene.fog as T.FogExp2).density=.00385;
 duel=undefined;duelAt=-1;barrelSide=1;nearLock=0;director=new Director();director.rating=difficulty;sweep.warning=director.mode.warn;
 bossPhase=1;bossBurst=scoreDisplay=bonusTime=0;$('bonus').hidden=true;
 clearLaser();mission=new Mission();
 commendTime=0;callTimer=0;$('callout').style.opacity='0';$('warning').textContent='';
 routeRewardTimer=0;$('routeAward').hidden=true;boosting=false;shake=0;
 for(const e of enemies)if(e.naval||e.battery!==undefined||e.obj===convoy.heart||e.obj===ace.jet)restoreEnemy(e);
 rival=new Rival();radioTime=0;$('rookRadio').hidden=$('rookMark').hidden=true;
 convoy.reset();pursuit=new Pursuit();strikeTime=0;trainSmoke=0;trainSide=1;bank.reset();catchArt.reset();passIndex=escortIndex=0;linkage.reset();brake=false;throttle=30;wallTimer=0;core=new Reactor();driveSound=arcadeAudio.overdrive=false;fires.reset();wreckage.reset();aftermath.reset();wake.reset();forge.reset();forgeFlash=0;wakeHint=false;clearFork();flightFx.reset();flightTrails.reset();bursts.reset();cameraJuice.reset();hitFreeze=0;previousLock=undefined;for(const f of worldFlares){f.life=0;f.obj.visible=false;}projectiles.update([]);shimmer.reset();formations.clear();enemies.forEach(e=>{if(e.hp>0)removeEnemy(e.obj);e.tag.remove()});shots.forEach(s=>releaseShot(s.obj));enemies=[];shots=[];lock=undefined;}
function setState(v:typeof state){
 if(v==='menu')theatre(false);$('seaBand').hidden=true;if(v==='paused'||v==='end')report();
 if(v==='paused'||(state==='paused'&&v==='play'))beep(v==='paused'?720:420,.065,'triangle',.07,v==='paused'?420:720);
 if(v!=='play'){laserCue.hidden=true;$('rookRadio').hidden=$('rookMark').hidden=true;keys.clear();joyPointer=null;touchX=touchY=0;$('stick').style.transform='';}
 state=v;$('chaseHUD').hidden=$('chaseLabels').hidden=!(chase&&v==='play');$('menu').hidden=v!=='menu';$('hud').hidden=v==='menu';$('end').hidden=v!=='end';$('paused').hidden=v!=='paused';$('touch').hidden=v!=='play'||!matchMedia('(pointer:coarse)').matches;player.visible=v!=='menu';hangarFighter.visible=v==='menu';if(v!=='play'){flightTrails.reset();speedLines.forEach(m=>m.visible=false);reloadRing.visible=rewardRing.visible=false;}$('pause').hidden=v==='menu';$('game').classList.toggle('in-flight',v==='play');if(v!=='play')mouseFire=mouseMissile=false;$('routeSigns').hidden=v!=='play'||!fork||fork.chosen!==undefined;$('routeAward').hidden=v!=='play'||routeRewardTimer<=0;$('training').hidden=v!=='play'||stage!==0||trainingStep==='route';}
function announce(t:string){if(!laserCue.hidden)return;$('callout').textContent=t;$('callout').style.opacity='1';callTimer=2.2;}
function reset(doTraining=!trainingComplete,sea=false,race=false){soundReady();clearCombat();theatre(sea);routeTarget.set(CYBER.fog);routePalette.copy(routeTarget);economy=new CombatEconomy();aimSource="forward";mouseFire=mouseMissile=false;boostEmpty=rollHeld=nearGround=false;groundTimer=slowTime=ringTime=loopCount=perfectTimer=0;wasBoosting=false;formationId=0;$('game').classList.remove('boost-active','reload-armed');stage=0;trainingStep=doTraining?'aim':'route';trainingLock=trainingSpawn=0;elapsed=0;score=0;kills=0;combo=1;bestCombo=1;comboTimer=0;hp=100;boost=65;missiles=3;maxMissiles=6;damage=1;fireInterval=.078;missileDamage=8;rollCooldown=roll=fireCd=missileCd=0;spawnCd=1;repairOnKill=0;chain=false;spread=0;lastStageBoss=false;bossDefeatTimer=-1;player.position.set(0,5,0);player.rotation.set(0,0,0);if(race){chase=new Breakneck(difficulty);stage=2;boost=100;missiles=4;throttle=40;core.gain(12);$('game').classList.add('breakneck');document.querySelector('.brand small')!.textContent='OPERATION BREAKNECK';routeTarget.set(0x426078);routePalette.copy(routeTarget);chaseArt.update(chase,clock,0);for(const g of canyon.strips)g.position.y=-112;announce('KEEP IT ON RADAR');arcadeAudio.horn();}setState('play');if(race){$('chaseHUD').hidden=$('chaseLabels').hidden=false;chasePanel();}else if(black){stage=1;missiles=6;announce('BLACK TIDE')}else if(doTraining){startTraining();}else chooseUpgrade();beep(300,.4,'triangle',.09,750);updateHUD();}
function project(p:T.Vector3){const v=p.clone().project(camera);return{x:(v.x+1)*innerWidth/2,y:(1-v.y)*innerHeight/2,visible:v.z<1&&v.z>-1&&Math.abs(v.x)<1.1&&Math.abs(v.y)<1.1};}
function spawnEnemy(x:number,y:number,z:number,kind=0,formation?:number,art?:T.Group){const obj=art??crafts.enemy(kind);obj.position.set(x,y,z);scene.add(obj);const tag=document.createElement('div');tag.className='enemy-tag';$('target-layer').append(tag);const hit=kind===2?armour.warden:kind===1?4:2;enemies.push({obj,hp:hit,max:hit,baseX:x,baseY:y,age:0,phase:rnd(0,Math.PI*2),kind,shot:rnd(1,3),tag,near:false,formation});}
const trainingInfo:Record<TrainingStep,{title:string,detail:string}>={
 aim:{title:'LINE UP THE TARGET',detail:'Move the mouse / right stick to aim. WASD / left stick moves the aircraft.'},
 cannon:{title:'CANNON TAKEDOWN',detail:'Hold left click / Space / RT. Keep the reticle on the drone.'},
 missile:{title:'MISSILE TAKEDOWN',detail:'Aim until the targeting reticle turns red. Right click / F / LT fires a guided missile.'},
 boost:{title:'CHARGE YOUR RELOAD',detail:'Hold Shift / A to boost. Watch the amber ring fill.'},
 roll:{title:'BARREL ROLL TO RELOAD',detail:'Press Q / E or LB / RB when the ring is full.'},
 route:{title:'CHOOSE YOUR ROUTE',detail:'Fly through a gate to acquire its upgrade and begin the mission.'}
};
const touchHelp:Record<TrainingStep,string>={aim:'Steer with the joystick to line up the drone.',cannon:'Hold FIRE while lined up with the drone.',missile:'Steer until the reticle turns red. Tap MSL.',boost:'Hold BOOST until the amber ring fills.',roll:'Tap ROLL to reload.',route:'Steer through a gate.'};
function updateTraining(){
 const info=trainingInfo[trainingStep];$('trainingTitle').textContent=info.title;$('trainingDetail').textContent=matchMedia('(pointer:coarse)').matches?touchHelp[trainingStep]:info.detail;
 $('training').hidden=stage!==0||trainingStep==='route'||state!=='play';
 $('trainingProgress').replaceChildren(...TRAINING_STEPS.map((step,i)=>{const dot=document.createElement('i');dot.className=i<TRAINING_STEPS.indexOf(trainingStep)?'done':step===trainingStep?'current':'';return dot;}));
}
function startTraining(){trainingStep='aim';trainingLock=0;trainingSpawn=0;spawnEnemy(6,7,-65);updateTraining();}
function train(event:TrainingEvent){
 if(stage!==0)return;
 const next=advanceTraining(trainingStep,event);if(next===trainingStep)return;
 if(next==='complete'){trainingComplete=true;try{localStorage.setItem('iron-skies-trained','yes');}catch{}$('training').hidden=true;return;}
 trainingStep=next;trainingLock=0;updateTraining();beep(580,.18,'triangle',.08,950);
 if(next==='missile')trainingSpawn=.7;
 if(next==='boost'){economy=new CombatEconomy();boost=Math.max(boost,65);missiles=Math.min(missiles,maxMissiles-2);}
 if(next==='route'){chooseUpgrade();}
}

const bank=new Crossfire();
const catchArt=new CatchArt(player,$<HTMLCanvasElement>('combatFX'));
let mission=new Mission();
let pursuit=new Pursuit(),strikeTime=0;
let passIndex=0,escortIndex=0,usingPad=false;
const projectedTarget=new T.Vector3(),deltaTarget=new T.Vector3();
function returnTarget(){
 let best:Enemy|undefined,closest=-1;
 for(const e of enemies){
  if(e.hp<=0||e.naval==='intake'&&!tide.open)continue;
  const pos=e.obj.position,d=deltaTarget.copy(pos).sub(player.position);
  const cosine=d.dot(aimDirection)/Math.max(.001,d.length());
  if(!eligible(d.x,d.y,d.z,cosine,e===lock))continue;
  projectedTarget.copy(pos).project(camera);
  if(Math.abs(projectedTarget.x)>.98||Math.abs(projectedTarget.y)>.98)continue;
  if(e!==lock&&cosine<=closest)continue;
  let blocked=false;
  for(const o of obstacles){if(black)break;
   const z=o.strip.position.z+o.z;
   if(z>=0||z<=d.z)continue;
   const u=z/d.z;
   if(Math.abs(player.position.x+u*d.x-o.x)<o.radius&&player.position.y+u*d.y<o.top){blocked=true;break;}
  }
  // The central flight corridor is open. Check the cliff profile near its edges.
  if(Math.max(Math.abs(pos.x),Math.abs(player.position.x))>19){
   for(let z=4;z< -d.z&&!blocked;z+=4){
    const u=z/-d.z,x=player.position.x+d.x*u,y=player.position.y+d.y*u;
    if(Math.abs(x)>19&&(wallLimit(terrainScroll.value+z,y,Math.sign(x))-x)*Math.sign(x)<0)blocked=true;
   }
  }
  if(blocked)continue;
  if(e===lock)return e;
  best=e;closest=cosine;
 }
 return best;
}
function sendReturn(){
 if(!bank.due)return;
 const enemy=returnTarget(),i=bank.take(!!enemy);
 if(i<0||!enemy)return;
 const p=catchArt.muzzle(i),obj=shotMesh(bulletGeo,cyan,p);
 const v=enemy.obj.position.clone().sub(p).normalize().multiplyScalar(138);
 shots.push({obj,v,life:1.1,damage:1,mode:'return',hostile:false,returned:true,target:enemy});
 arcadeAudio.returnFire(i);
}
let rival=new Rival(),radioTime=0;
const ace=rookFighter(),mark=new T.Vector3();
function transmit(line:string){
 $('rookLine').textContent=line;radioTime=2.45;$('rookRadio').hidden=false;
 arcadeAudio.intercept();
}
function deployRook(){
 rival.enter(stage);
 ace.shell.visible=rival.armour>0;
 spawnEnemy(-trainSide*15,12,-94,1,undefined,ace.jet);
 const e=enemies[enemies.length-1];
 e.hp=e.max=rival.strength;e.shot=Infinity;
 e.tag.className='rookTag';e.tag.textContent=stage===1?'ROOK  /  ARMOUR':'ROOK';
 transmit(stage===1?'That freight is mine.':stage===3?'Warden, take the wings.':pursuit.broken?'That was my ride home.':!rival.armour?'I liked that paint job.':'Still flying my route?');
}
function leaveRook(e:Enemy,broken=false){
 restoreEnemy(e);e.hp=0;e.tag.remove();removeEnemy(e.obj);
 rival.escaped=true;rival.armed=false;
 if(broken){
  award(1500);fx(e.obj.position,21);bursts.shockwave(e.obj.position,true,0xff5831);
  arcadeAudio.explosion(false);transmit('Keep the armour. I’ll be back.');
 }else if(stage===2)transmit('See you at the fortress.');
}
function flyRook(e:Enemy){
 const t=e.age,p=e.obj.position;
 const entry=T.MathUtils.smoothstep(t,0,1.2);
 const away=T.MathUtils.smoothstep(t,rival.limit-.72,rival.limit);
 const weave=Math.sin((t-1.3)*1.49)*11;
 p.set(T.MathUtils.lerp(-trainSide*15,weave,entry),9+Math.sin(t*2)*2+away*19,
  -94+entry*42+Math.sin(t*1.9)*9-away*38);
 e.obj.rotation.set(.05+away*.65,0,-Math.cos((t-1.3)*1.49)*.5+away*3.7);
 if(t>=rival.limit){leaveRook(e);return;}
 const cue=rival.attack(t,player.position.x,player.position.y,boosting);
 if(cue==='mark'){
  mark.set(rival.aimX,rival.aimY,-2);
  arcadeAudio.prime();
 }
 if(cue==='fire'){
  // Paired flank shots are within graze range. Roll into the centre
  // round for a reflection or move clear of all three.
  for(const offset of [-2.7,0,2.7]){
   const v=new T.Vector3(rival.aimX+offset,rival.aimY,0).sub(p).normalize().multiplyScalar(65);
   shots.push({obj:shotMesh(hostileGeo,red,p),v,life:2,damage:10,hostile:true});
  }
  arcadeAudio.battery();fx(p,5);
 }
 e.tag.style.setProperty('--health',100*e.hp/e.max+'%');
 const label=stage===1?'ROOK  /  ARMOUR':'ROOK   '+Math.ceil(rival.limit-t)+'s';
 if(e.tag.textContent!==label)e.tag.textContent=label;
 e.tag.classList.toggle('charging',rival.armed);
 ace.lamps.color.setHex(rival.armed?0xfff3af:0xff3821);
}
function aceHud(dt:number){
 radioTime=Math.max(0,radioTime-dt);
 $('rookRadio').hidden=!radioTime||bossDefeatTimer>=0;
 const cross=$('rookMark');
 cross.hidden=!rival.armed||bossDefeatTimer>=0;
 if(!cross.hidden){
  const q=project(mark);
  cross.style.left=q.x+'px';cross.style.top=q.y+'px';
 }
}
const convoy=new Arsenal(scene);
let trainSide=1,trainSmoke=0;
const exhaustPoint=new T.Vector3();
function runTrain(dt:number){
 const prev=pursuit.time;
 pursuit.step(dt,convoy.down,!enemies.some(e=>e.hp>0));
 const t=pursuit.time;
 if(pursuit.strike&&!pursuit.broken){
  const previous=strikeTime;
  strikeTime+=dt;
  if(strikeTime>2&&strikeTime<coreWindow&&Math.floor(previous*2)!==Math.floor(strikeTime*2))arcadeAudio.escapePulse(strikeTime>coreWindow-1.6);
 }
 convoy.advance(t,dt,worldSpeed,trainSide,strikeTime,pursuit.broken?pursuit.exitAge:-1);
 if(prev<2.1&&t>=2.1)arcadeAudio.freight();
 if(pursuit.broken){
  if(pursuit.exitAge<2.8&&(trainSmoke-=dt)<=0){
   trainSmoke=.065;convoy.enginePoint(exhaustPoint);exhaustPoint.y+=2;
   aftermath.burn(exhaustPoint,1.5,false);fx(exhaustPoint,6);
  }
  if(pursuit.blasts<7&&pursuit.exitAge>=pursuit.blasts*.22){
   const i=pursuit.blasts++;
   exhaustPoint.set(convoy.x,5,convoy.z-91+i*20);
   fx(exhaustPoint,34,true);fires.ignite(exhaustPoint,6);aftermath.breakUp(exhaustPoint,1);
   bursts.shockwave(exhaustPoint,true,0xffad31);arcadeAudio.explosion(i%3===0);
   cameraJuice.impact(-trainSide,.4,i===0?.64:.21);
  }
 }else if(pursuit.strike&&t<finishAt){
  if(prev<escapeAt){
   spawnEnemy(convoy.x,11.3,convoy.z-87,1,undefined,convoy.heart);
   const heart=enemies[enemies.length-1];heart.max=heart.hp=armour.engine;
   heart.tag.className='battery reactor';heart.tag.textContent='CORE';
   heart.shot=Infinity;
  }
  convoy.heart.position.z=convoy.z-87;
  convoy.heart.children[0].rotation.y=Math.sin(clock*6)*.6;
  convoy.heart.scale.setScalar(1.15+.16*Math.sin(clock*12));
 }
 // Follow the deck when crossing a moving carriage, with clearance for the camera.
 const clearance=1-T.MathUtils.smoothstep(Math.abs(player.position.x-convoy.x),3.95,7.6);
 const nose=convoy.z-91;
 const lift=T.MathUtils.smoothstep(28-nose,0,25)*(1-T.MathUtils.smoothstep(-convoy.z,36,58));
 player.position.y=Math.max(player.position.y,1.4+clearance*lift*(5+3*(1-T.MathUtils.smoothstep(Math.abs(nose),10,29))));
 if((trainSmoke-=dt)<=0&&t>1&&t<47&&!pursuit.broken){
  trainSmoke=.11;
  convoySmoke();
 }
 if(t>=escapeAt){
  for(const e of enemies)if(e.battery!==undefined&&e.hp>0){
   restoreEnemy(e);convoy.stow(e.battery);e.hp=0;e.tag.remove();removeEnemy(e.obj);
  }
 }
}
function convoySmoke(){
 for(let i=0;i<3;i++)if(convoy.down[i]){
  exhaustPoint.set(convoy.x,4.53,convoy.z+mounts[i]);aftermath.burn(exhaustPoint,.88,false);
 }
 for(const side of [-1,1])aftermath.stack(convoy.x+side*1.67,convoy.z-95);
}
function firstPass(){
 if(pursuit.time>=escapeAt){
  if(strikeTime>=coreWindow)for(const e of enemies)if(e.obj===convoy.heart&&e.hp>0){
   restoreEnemy(e);e.hp=0;e.tag.remove();removeEnemy(e.obj);
  }
  return;
 }
 const run=passes[passIndex];
 if(run&&pursuit.time>=run.at){
  const i=batteryFor(passIndex++);
  if(!convoy.down[i]){
   let gun=enemies.find(e=>e.battery===i&&e.hp>0);
   if(!gun){
    const obj=convoy.deploy(i);
    spawnEnemy(obj.position.x,obj.position.y,obj.position.z,1,undefined,obj);
    gun=enemies[enemies.length-1];gun.battery=i;gun.max=gun.hp=armour.guns[i];gun.shot=Infinity;
    gun.tag.className='battery';gun.tag.textContent='0'+(i+1);
   }
   const side=player.position.x*run.side>15?-run.side:run.side;
   gun.volley={x:player.position.x+side*run.offset,y:player.position.y,sent:0};
   gun.age=0;arcadeAudio.prime();
  }else{
   // Spare fire from an older wagon only if the player left its gun intact.
   const prior=enemies.find(e=>e.battery!==undefined&&e.hp>0);
   if(prior){
    prior.volley={x:player.position.x+run.side*2.5,y:player.position.y,sent:0};
    prior.age=0;arcadeAudio.prime();
   }
  }
 }
 const count=pursuit.escort(elapsed,enemies.filter(e=>e.escort&&e.hp>0).length,combo,hp,core.active);
 if(!count)return;
 const opening=escortIndex===0;
 const shape=opening?1:(escortIndex-1)%3;
 escortIndex++;
 const id=++formationId;
 formations.set(id,{total:count,killed:0,escaped:false});
 if(count===4)announce('INTERCEPTORS INBOUND');
 for(let k=0;k<count;k++){
  const j=k-(count-1)/2;
  const x=opening?j*5:shape===0?convoy.x-j*3*trainSide:shape===1?j*9:trainSide*(j*5-7);
  spawnEnemy(clamp(x,-19,19),opening?6+Math.abs(j):shape===1?10-j*2:8+Math.abs(j)*2,
   (opening?-82:-98)-Math.abs(j)*9,count===4&&k===1?1:0,id);
  const e=enemies[enemies.length-1];e.escort={shape,j};
  e.shot=opening?2.5:1.2+Math.abs(j)*.43+(j+1)*.18;
 }
}
function escortFlight(e:Enemy,dt:number){
 const {shape,j}=e.escort!,p=e.obj.position;
 const turn=T.MathUtils.smoothstep(e.age,.4,3.8);
 const dest=shape===0?j*8:shape===1?-j*9:trainSide*(9+j*4);
 p.z+=(26+(throttle-30)*.32)*dt;
 p.x=T.MathUtils.lerp(e.baseX,dest,turn);
 p.y=e.baseY+Math.sin(turn*Math.PI)*(shape===1?j*3:2)-turn*2;
 e.obj.rotation.z=(e.baseX-dest)*.026*Math.sin(turn*Math.PI);
 e.obj.rotation.y=Math.PI+e.obj.rotation.z*.5;
}
function batteryFire(e:Enemy){
 const i=e.battery!,v=e.volley!;
 const hot=v.sent<3;
 convoy.aim(i,v.x,v.y,hot?Math.min(1,e.age*2):0);
 e.tag.classList.toggle('primed',hot);
 e.tag.style.setProperty('--health',100*e.hp/e.max+'%');
 if(hot&&e.age>=.53+v.sent*.26){
  const p=e.obj.position;
  const origin=new T.Vector3(v.sent%2?-.92:.92,0,5.9).applyQuaternion(e.obj.quaternion).add(p);
  const obj=shotMesh(hostileGeo,red,origin);
  const velocity=new T.Vector3(v.x,v.y,0).sub(origin).normalize().multiplyScalar(52);
  shots.push({obj,v:velocity,damage:9,hostile:true,life:3});
  fx(origin,4);arcadeAudio.battery();v.sent++;
 }
}
function fx(p:T.Vector3,n=12,large=false){bursts.burst(p,n,large);}
function ring(tone:number){ringTime=.62;(rewardRing.material as T.MeshBasicMaterial).color.setHex(tone);rewardRing.position.copy(player.position);rewardRing.scale.setScalar(.6);}
function chime(type:'arm'|'reload'|'boost'){if(type==='arm'){beep(440,.22,'triangle',.09,880);setTimeout(()=>beep(850,.16,'sine',.06,1200),95);}else if(type==='reload'){beep(280,.18,'triangle',.08,620);setTimeout(()=>beep(620,.23,'triangle',.09,1040),100);}else{beep(220,.19,'sawtooth',.045,440);setTimeout(()=>beep(440,.16,'triangle',.035,660),70);}}
function addBoost(n:number,show=false,origin=player.position){const before=boost;boost=clamp(boost+n,0,100);const gain=Math.round(boost-before);if(show&&gain>0)flightFx.transfer(project(origin),'boost',Math.min(17,Math.max(3,Math.ceil(gain/2))));return gain;}
function nearMiss(boosted:boolean){if(bossDefeatTimer>=0||nearLock>0)return;nearLock=.24;if(stage>0&&(!fork||fork.chosen!==undefined)){core.gain(boosted?7:3);core.event('near');}if(chase)chase.reward('GRAZE • THRUST',11);if(black&&player.position.y<2.8)stunt('SEA SKIM',500);else award(250*combo);addBoost(LOOP.nearBoost,true);flightFx.evade(project(player.position));beep(500,.13,'triangle',.055,930);}
function perfectRoll(deflected=false){if(perfectTimer>0)return;perfectTimer=.65;
 if(stage>0){core.gain(deflected?20:15);core.event('perfect');}if(chase){addBoost(18,true);chase.reward('PERFECT ROLL • THRUST',14);}rollCooldown*=.5;award(300*combo);slowTime=.28;shake=.25;fx(player.position,12);const amount=Math.min(1,maxMissiles-missiles);missiles+=amount;if(amount)flightFx.reload(project(player.position),amount);else flightFx.evade(project(player.position));ring(0x74d9ff);beep(870,.18,'triangle',.07,390);}
function flashEnemy(e:Enemy){e.flash=.07;e.obj.traverse(o=>{if(o instanceof T.Mesh){if(!o.userData.savedMaterial)o.userData.savedMaterial=o.material;o.material=hitWhite;}});}
function restoreEnemy(e:Enemy){e.obj.traverse(o=>{if(o instanceof T.Mesh&&o.userData.savedMaterial){o.material=o.userData.savedMaterial;delete o.userData.savedMaterial;}});}
function hurt(e:Enemy,d:number,mode?:Action){if(e.naval==="intake"&&!tide.open){arcadeAudio.hit(true);return;}
 if(!black&&e.kind===2&&bossPhase<4){
  const relay=enemies.some(a=>a.linked&&a.hp>0);
  if(relay&&mode!=='ram'&&mode!=='return')d*=.18;
  else if(mode==='cannon'||mode==='boost')d*=core.active?.74:.63;
 }
 if(e.guard&&e.guard.hp>0&&mode!=='ram'&&mode!=='return'&&!core.active){arcadeAudio.hit(true);return}
 if(e.role==='bulwark'&&(mode==='cannon'||mode==='boost')&&!core.active)d*=.22;if(e.hp<=0)return;if(stage===0&&(!trainingCanDamage(trainingStep,mode)))return;
 if(e.obj===ace.jet){
  const plated=rival.armour>0;
  rival.damage(d);
  if(plated&&!rival.armour){
   ace.shell.visible=false;fx(e.obj.position,15);
   if(stage===1){leaveRook(e,true);return;}
  }
  if(stage===2&&rival.hull&&radioTime<=0&&!rival.replied&&(mode==='return'||mode==='deflect'||mode==='missile')){
   transmit(mode==='missile'?'That one cost me a fin.':'Those were my rounds!');
   rival.replied=true;
  }
  if(!rival.hull){
   restoreEnemy(e);rival.armed=false;award(6000);
   announce('ROOK DOWN   +6000');transmit('Fine. The sky’s yours.');
  }
 }
 e.hp-=d;
 if(stage>0&&mode!=='return'){
  core.idle=0;
  if(mode==='missile'){core.gain(e.hp<=0?23:8);if(e.hp<=0)core.event('missile');}
  if(e.hp<=0&&(mode==='cannon'||mode==='boost')){core.event('cannon');rollCooldown=Math.max(0,rollCooldown-.12);}
 }
 if(mode==='missile'){
  arcadeAudio.missileImpact();cameraJuice.impact(.18,-1,.36);
  if(e.hp>0){flareWorld(e.obj.position,true);fires.ignite(e.obj.position,3.2);}
  hitFreeze=.03;
 }
 if(e.hp>0){if(!e.naval&&e.battery===undefined&&e.obj!==convoy.heart&&e.obj!==ace.jet)updateDamageParts(e.obj,e.hp/e.max,p=>fx(p,12));flashEnemy(e);}if(mode==='cannon'||(chase&&mode==='boost'))addBoost(LOOP.cannonBoost,true,e.obj.position);flightFx.impact(project(e.obj.position),e.hp<=0,e.kind===2);if(e.hp<=0)fx(e.obj.position,e.kind===2?55:28,e.kind===2);if(e.hp<=0){flareWorld(e.obj.position,e.kind===2||mode==="missile");if(e.kind>0){hitFreeze=.03;arcadeAudio.freeze();}else slowTime=Math.max(slowTime,.055);}if(e.hp>0){bursts.ricochet(e.obj.position,e.kind);arcadeAudio.hit(e.kind>0);return;}const pos=e.obj.position.clone();aftermath.breakUp(pos,e.kind);
 fires.ignite(pos,mode==='ram'?1.9:e.kind===2?12:e.kind===1?6.4:4.4);
 if(e.naval){restoreEnemy(e);navalKill(e.naval);}else if(e.obj===convoy.heart){
  restoreEnemy(e);pursuit.wreck();award(5000);announce('TRAIN WRECKED   +5000');
  slowTime=.32;arcadeAudio.freight();
 }else if(e.battery!==undefined){
  restoreEnemy(e);convoy.destroy(e.battery);
  if(convoy.destroyed===3){award(3000);announce('+3000   •   HIT THE CORE');arcadeAudio.result(true);}
 }else wreckage.split(e.obj,e.kind,mode==='ram');
 if(!e.naval&&stage>0&&e.obj!==ace.jet&&e.obj!==convoy.heart&&e.battery===undefined&&e.kind!==2&&(mode==='cannon'||mode==='boost')&&pos.z<0&&!forge.loaded&&!forge.stored){
  forge.drop(pos.x,pos.y,pos.z,e.kind+1);
  if(!wakeHint&&laserCue.hidden&&!(stage===1&&elapsed<8)){announce('BOOST THROUGH THE WAKE');wakeHint=true;}
 }
 if(chase){
  if(mode==='cannon'||mode==='boost'){addBoost(15,true,pos);chase.reward('CANNON • THRUST',9);}
  else if(mode==='missile'){chase.reward('MISSILE • SURGE',15);}
  else if(mode==='ram'){chase.reward('RAM • SHOCK DRIVE',19);}
  else if(mode==='return'||mode==='deflect'){addBoost(22,true,pos);chase.reward('RETURN • THRUST',12);}
 }
 combo=clamp(combo+1,1,16);comboTimer=5;bestCombo=Math.max(bestCombo,combo);if(mode==='missile'){addBoost(LOOP.missileBoost,true,e.obj.position);ring(0x75e5ff);chime('boost');}else if(mode==='ram'){ring(0xfcb55f);}
let n=Math.round((e.kind===2?5000:e.kind===1?350:150)*combo);award(n);kills++;
if(e.elite){stunt('KESTREL',5000);core.gain(30);missiles=Math.min(maxMissiles,missiles+2)}
 if(mode==='return'||mode==='deflect')stunt('RETURN KILL',2500);
 if(mode==='ram'&&director.ram())stunt('TRIPLE RAM',2000);
 if(e.kind===2&&core.active)stunt('OVERKILL',10000);
 if(e.formation!==undefined){const f=formations.get(e.formation);if(f){f.killed++;if(f.killed===f.total&&!f.escaped){stunt('FORMATION',1000);if(mode!=='return'){core.gain(10);core.event('formation');addBoost(LOOP.formationBoost,true,pos);}flightFx.charge(project(pos));beep(550,.30,'triangle',.065,1100);formations.delete(e.formation);}}}shake=e.kind===2?1.2:.24;if(mode!=="missile")arcadeAudio.explosion(e.kind>0);if(pos.distanceTo(player.position)<32)cameraJuice.impact(Math.sign(player.position.x-pos.x),.6,.45);if(repairOnKill&&hp>0)hp=Math.min(100,hp+repairOnKill);e.tag.remove();removeEnemy(e.obj);if((chain||core.active)&&mode!=='return'){for(const other of enemies)if(other!==e&&other.hp>0&&other.obj.position.distanceTo(pos)<(core.active?21:16))hurt(other,core.active?3:1);}if(stage===0){if(trainingStep==='cannon')train('cannon-kill');else if(trainingStep==='missile')train('missile-kill');}if(e.kind===2&&!e.naval){clearLaser();announce('WARDEN DESTROYED');bossDefeatTimer=1.1;boosting=false;for(const shot of shots)shot.life=0;}}
function launchWarhead(target:Enemy){
 const releaseSide=linkage.release();
 const pattern=forge.fire();
 if(pattern){badge('FORGE');core.event('heist');forgeFlash=.28;arcadeAudio.release(pattern);}
 const targets=[target];
 if(pattern===1||core.active){
  const extras=enemies.filter(e=>e!==target&&e.hp>0&&e.obj.position.z<-7)
   .sort((a,b)=>a.obj.position.distanceToSquared(target.obj.position)-b.obj.position.distanceToSquared(target.obj.position));
  targets.push(...extras.slice(0,core.active&&pattern===1?4:2));if(core.active&&targets.length===1&&target.kind!==2)targets.push(target);
 }
 for(let i=0;i<targets.length;i++){
  const victim=targets[i],side=i===0?0:i===1?-1:1;
  const origin=player.localToWorld(new T.Vector3((side||releaseSide)*2.5,-.43,-1));
  const obj=shotMesh(missileGeo,glow,origin);
  const v=victim.obj.position.clone().sub(origin).normalize().multiplyScalar(190);
  v.x+=side*60;aftermath.exhaust(origin,v,true);
  const skip=!i&&black&&tide.ready&&victim===lock&&victim.naval&&victim.naval!=='mast'?origin.clone():undefined;
  shots.push({obj,v,skip,life:4,damage:missileDamage*(skip?2:1)*(pattern===2?1.75:1)*(i?.6:1)*(core.active?1.2:1),
   hostile:false,target:victim,missile:true,mode:'missile',pattern,pierced:pattern===2?new Set<Enemy>():undefined});
 }
}
function shoot(missile=false){if(stage===0&&((missile&&trainingStep!=='missile')||(!missile&&trainingStep!=='cannon')))return;if(missile){if(missileCd>0)return;if(missiles<=0&&!core.active){missileCd=.8;flightFx.reject();beep(100,.12,'triangle',.065,60);return;}const target=(lock&&lock.hp>0?lock:undefined)||(aimSource==='forward'?enemies.filter(e=>e.hp>0&&e.obj.position.z<-7&&(e.naval!=='intake'||tide.open)).sort((a,b)=>a.obj.position.distanceTo(player.position)-b.obj.position.distanceTo(player.position))[0]:undefined);if(!target||target.naval==='intake'&&!tide.open){missileCd=.5;flightFx.reject();beep(100,.12,'triangle',.065,60);return;}if(!core.active){missiles--;if(missiles===0)core.empty=0;}missileCd=core.active?.21:.4;flightFx.launch(project(player.position));cameraJuice.impact(-.36,1,.32);arcadeAudio.missile();launchWarhead(target);return;}if(fireCd>0||roll>0)return;touchButtons.clearFire();fireCd+=fireInterval*core.rate;if(stage>0&&(!fork||fork.chosen!==undefined))core.volley();muzzleTime=.055;cameraJuice.impact(Math.random()-.5,.86,core.unleashed?.175:.118);barrelSide*=-1;for(const side of [-1,1]){if(core.active&&side!==barrelSide)continue;const o=shotMesh(bulletGeo,core.active?goldShot:boosting?glow:cyan,(core.active?driveRig.arms[side<0?0:1]:muzzleLights[side<0?0:1]).getWorldPosition(new T.Vector3()));const v=aimPoint.clone().sub(o.position).normalize().multiplyScalar(215);v.x+=side*spread;o.quaternion.setFromUnitVectors(new T.Vector3(0,0,-1),v.clone().normalize());shots.push({obj:o,v,life:1.5,damage:damage*(core.active?1:.5)*(boosting?1.5:1)*(core.unleashed?1.35:1),pierced:core.unleashed?new Set<Enemy>():undefined,hostile:false,mode:boosting?"boost":"cannon"});}arcadeAudio.fire(boosting||core.unleashed);}
function enemyFire(e:Enemy){if(e.hp<=0||e.obj.position.z>-12)return;let count=e.role==='artillery'?7:e.kind===2?5:e.role==='hunter'?3:1;for(let i=0;i<count;i++){const p=e.obj.position.clone().add(new T.Vector3((i-(count-1)/2)*3,0,3));const obj=shotMesh(hostileGeo,red,p);let v=(e.mark??player.position).clone().sub(p);v.x+=(i-(count-1)/2)*(e.role==='artillery'?3:4);v.y+=rnd(-1,1);
 if(e.role==='artillery'&&e.baseY===2)v.y=0;v.normalize().multiplyScalar(52+stage*5);shots.push({obj,v,damage:e.kind===2?10:13,hostile:true,life:4});} }
function hitPlayer(n:number,canEvade=true,source?:T.Vector3){if(state!=='play'||stage===0||bossDefeatTimer>=0||hp<=0)return;if(roll>0&&canEvade){perfectRoll();return;}if(core.guard>0)return;
 if(chase){chase.impact();boost=Math.max(0,boost-6);}
 const spill=core.absorb(n);
 if(!spill){shimmer.hit(source);arcadeAudio.shieldHit();cameraJuice.impact(0,.55,.18);ring(0x39ffd5);return;}
 hp=Math.max(0,hp-spill);comboTimer=0;combo=1;shake=.45;cameraJuice.impact(source?Math.sign(player.position.x-source.x):Math.sign(Math.random()-.5),source?Math.sign(player.position.y-source.y):.6,Math.min(.85,n/20));arcadeAudio.damage();shimmer.hit(source);$('flash').style.opacity='.22';setTimeout(()=>$('flash').style.opacity='0',120);}
function finish(won:boolean){if(state!=='play')return;if(chase){finishChase(won);return;}$('nextChase').hidden=!(black&&won);setState('end');arcadeAudio.result(won);$('nextTide').hidden=black||!won;if(black){try{localStorage.setItem('iron-tide',String(Math.max(score,Number(localStorage.getItem('iron-tide')||0))))}catch{}}else{best=Math.max(best,score);try{localStorage.setItem('iron-skies-best',String(best))}catch{}$('best').textContent=String(best).padStart(6,'0');}$('resultTitle').textContent=won?'MISSION COMPLETE':'FIGHTER LOST';$('resultTag').textContent=director.mode.name.toUpperCase()+' / '+(black?'BLACK TIDE / '+(won?'VICTORY':'REPORT'):won?'OPERATION DUSTFALL / VICTORY':'OPERATION DUSTFALL / REPORT');$('rank').textContent=black?mission.grade(won,tide.sunk,tide.sabotage):mission.grade(won,pursuit.broken,!rival.hull);$('finalScore').textContent=String(score);$('finalKills').textContent=String(kills);$('finalCombo').textContent='×'+bestCombo;$('finalLoops').textContent=String(loopCount);}
type Upgrade={name:string,desc:string,apply:()=>void};
const upgrades:Upgrade[]=[{name:'Overclock',desc:'Cannon fires 30% faster.',apply:()=>fireInterval*=.7},{name:'Heavy rounds',desc:'Cannon damage +50%.',apply:()=>damage*=1.5},{name:'Missile swarm',desc:'Missile damage +3, capacity +3.',apply:()=>{missileDamage+=3;maxMissiles+=3;missiles=maxMissiles}},{name:'Field repairs',desc:'Restore 40% airframe integrity.',apply:()=>hp=Math.min(100,hp+40)},{name:'Vampire alloy',desc:'Every destroyed hostile restores 4% armour.',apply:()=>repairOnKill+=4},{name:'Chain reaction',desc:'Destroyed enemies damage nearby aircraft.',apply:()=>chain=true}];
const routeColours=[{hex:0xf5d68a,css:'#ffe6a8'},{hex:0xe7a34e,css:'#ffd28c'}] as const;
function clearFork(){if(fork){scene.remove(fork.group);const mats=new Set<T.Material>();fork.group.traverse(o=>{if(o instanceof T.Mesh){o.geometry.dispose();if(Array.isArray(o.material))o.material.forEach(m=>mats.add(m));else mats.add(o.material);}});mats.forEach(m=>m.dispose());fork=undefined;}$('game').classList.remove('choosing-route');$('routeSigns').hidden=true;$('routeAward').hidden=true;routeRewardTimer=0;}
function gateFrame(group:T.Group,side:RouteSide,upgrade:Upgrade):Gate{
 const colour=routeColours[side],g=new T.Group();g.position.set(gateX(side),ROUTE.centerY,0);group.add(g);
 const m=new T.MeshBasicMaterial({color:colour.hex,transparent:true,opacity:.95,depthWrite:false});
 if(black)m.color.setRGB(5,2.5,.22);
 const post=new T.MeshStandardMaterial({color:0x9a754a,flatShading:true,roughness:.35,metalness:.6});
 const halo=new T.MeshBasicMaterial({color:colour.hex,transparent:true,opacity:.15,blending:T.AdditiveBlending,depthWrite:false});
 const rw=ROUTE.halfWidth,rh=ROUTE.halfHeight;
 // Thick metallic frame with luminous inner edges and luminous outer aura.
 for(const sx of [-1,1]){
   box(.74,rh*2+.9,.9,post,[sx*(rw+.36),0,0],g);
   box(.44,rh*2,.44,m,[sx*rw,0,.48],g);
   box(1.15,rh*2+.4,.25,halo,[sx*rw,0,.63],g);
   // Clipped corner lights.
   for(const sy of [-1,1]){box(1.75,.28,.45,m,[sx*(rw-.7),sy*rh,.5],g);box(.28,1.6,.45,m,[sx*rw,sy*(rh-.7),.5],g);}
 }
 for(const sy of [-1,1]){box(rw*2+1.4,.72,.9,post,[0,sy*(rh+.36),0],g);box(rw*2,.44,.44,m,[0,sy*rh,.48],g);box(rw*2,.95,.25,halo,[0,sy*rh,.63],g);}
 // Layered chevrons on the canyon floor lead through the gate.
 for(let z=8;z<=72;z+=12){for(const sx of [-1,1]){const chevron=box(.33,.05,4.3,m,[sx*2.1,black?-6.6:-9.8,z],g);chevron.rotation.y=sx*.52;}}
 for(const sx of [-1,1]){box(.18,.08,115,halo,[sx*(rw-.7),-9.83,8],g);box(.10,.08,110,m,[sx*(rw-.7),-9.79,8],g);}
 // Short, spaced approach frames increase depth perception.
 for(const z of [18,36]){for(const sx of [-1,1]){box(.13,13,.12,halo,[sx*rw,-.5,z],g);}box(rw*2,.15,.12,halo,[0,rh,z],g);}
 return {mesh:g,material:m,color:colour.hex,accent:colour.css,side,upgrade};
}
function chooseUpgrade(){forge.clearWakes();
 if(fork)return;
 const available=upgrades.filter(u=>canOffer(u.name,hp,chain));
 for(let i=available.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[available[i],available[j]]=[available[j],available[i]];}
 // Keep flight active; remove residual hostile projectiles before the choice.
 shots.forEach(s=>releaseShot(s.obj));shots=[];lock=undefined;
 const group=new T.Group();group.position.z=ROUTE.startZ;scene.add(group);
 const rock=new T.MeshStandardMaterial({color:0x58334f,roughness:1,flatShading:true,side:T.DoubleSide});
 // A central isolated canyon spine splits the path into two openings.
 // It starts just beyond the entrance and slopes upwards to a long natural divider.
 const spine=poly([-2,-2,12,2,-2,12,0,4,7,-3,-2,-13,3,-2,-13,-1,22,-11,2,18,-23,-3,-2,-65,3,-2,-65,0,10,-65],
 [0,1,2,0,2,5,0,5,3,1,4,5,1,5,2,3,5,6,3,6,7,4,8,6,4,6,5,7,6,9,7,9,8,8,9,6,3,7,8,3,8,4],rock,group);
 spine.visible=!black;const gate0=gateFrame(group,0,available[0]),gate1=gateFrame(group,1,available[1]);fork={group,gates:[gate0,gate1],misses:0};
 for(const gate of fork.gates){const el=$('route'+gate.side);el.style.setProperty('--route',gate.accent);el.querySelector('span')!.textContent=black&&stage===1?(gate.side?'RADAR • FEWER FIGHTERS':'PUMPS • +2s INTAKE'):(gate.side?'RIGHT ROUTE':'LEFT ROUTE');
  el.querySelector('b')!.textContent=gate.upgrade.name.toUpperCase();el.querySelector('small')!.textContent=gate.upgrade.desc;}
 $('routeSigns').hidden=false;$('game').classList.add('choosing-route');$('routeInstruction').textContent='FLY THROUGH A GATE';visualFork();beep(260,.4,'triangle',.07,650);updateHUD();
}
function applyRoute(side:RouteSide){
 if(!fork||fork.chosen!==undefined)return;
 const gate=fork.gates[side];fork.chosen=side;
 if(stage===0){
  scoreDisplay=0;score=kills=comboTimer=loopCount=0;combo=bestCombo=1;
  missiles=3;boost=75;core=new Reactor();rollCooldown=roll=fireCd=missileCd=0;economy=new CombatEconomy();
 }
 if(black&&stage===1)tide.route=side;gate.upgrade.apply();mission.kit.push(gate.upgrade.name);
 $('routeSigns').hidden=true;$('game').classList.remove('choosing-route');
 const award=$('routeAward');award.style.setProperty('--route',gate.accent);$('routeAwardName').textContent=gate.upgrade.name.toUpperCase();$('routeAwardEffect').textContent=gate.upgrade.desc;award.hidden=false;
 award.classList.remove('arrive');void award.offsetWidth;award.classList.add('arrive');routeRewardTimer=1.55;
 // A full-screen colour wash, large expanding shockwave, spark burst and a sustained stinger.
 $('routeFlash').style.setProperty('--route',gate.accent);$('routeFlash').classList.remove('burst');void $('routeFlash').offsetWidth;$('routeFlash').classList.add('burst');
 flightFx.routeReward(project(player.position),gate.accent);ring(gate.color);flareWorld(player.position,true);shake=.6;slowTime=.32;
 beep(230,.18,'triangle',.08,460);setTimeout(()=>beep(460,.18,'triangle',.08,920),100);setTimeout(()=>beep(680,.4,'triangle',.09,1360),205);
 // Same simulation continues, without a state transition, overlay or input lock.
 if(stage===0){trainSide=side===0?-1:1;train('gate');}stage++;elapsed=0;spawnCd=2.7;if(stage>1)missiles=Math.min(maxMissiles,missiles+3);boost=Math.max(boost,65);boostEmpty=false;wasBoosting=false;
 routeTarget.set(stage===1?(side===0?0xb99480:0xb67e64):stage===2?(side===0?0x87738f:0xb17b83):(side===0?0x77879c:0xa57890));updateHUD();
}
function updateFork(dt:number,speed:number){
 if(!fork)return;
 const old=fork.group.position.z;
 // Give a pilot who is still in the middle a little extra decision time.
 fork.group.position.z+=dt*speed;
 if(fork.chosen===undefined){
   const result=crossGate(old,fork.group.position.z,player.position.x,player.position.y);
   if(result.crossed){if(result.selected!==undefined)applyRoute(result.selected);else{
     // Only physical passage counts. Replay the same two options rather than auto-picking.
     fork.misses++;fork.group.position.z=ROUTE.startZ*.75;
     $('routeInstruction').textContent='MISSED GATE · TRY AGAIN';beep(120,.3,'triangle',.07,75);
   }}
 }else{
   const selected=fork.chosen;
   fork.gates.forEach(g=>{g.material.opacity=g.side===selected?Math.max(.15,1-fork!.group.position.z/95):.16;});
   if(fork.group.position.z>90){const saved=routeRewardTimer;const award=$('routeAward');const wasHidden=award.hidden;scene.remove(fork.group);const mats=new Set<T.Material>();fork.group.traverse(o=>{if(o instanceof T.Mesh){o.geometry.dispose();if(Array.isArray(o.material))o.material.forEach(m=>mats.add(m));else mats.add(o.material);}});mats.forEach(m=>m.dispose());fork=undefined;routeRewardTimer=saved;award.hidden=wasHidden;}
 }
}
function visualFork(){
 if(!fork||fork.chosen!==undefined)return;
 const inside=containingGate(player.position.x,player.position.y);
 for(const gate of fork.gates){
   const label=$('route'+gate.side),p=project(new T.Vector3(gateX(gate.side),ROUTE.centerY+ROUTE.halfHeight+2,fork.group.position.z));
   // Labels stay separated at long range, but follow their respective portal.
   const lo=gate.side===0?innerWidth*.235:innerWidth*.735,hi=gate.side===0?innerWidth*.265:innerWidth*.765;
   label.style.left=clamp(p.x,lo,hi)+'px';label.style.top=clamp(p.y,innerHeight*.32,innerHeight*.42)+'px';
   label.classList.toggle('lined-up',inside===gate.side);
   gate.material.opacity=inside===gate.side?1:.78+.18*Math.sin(clock*4+gate.side);
 }
}
function rollStart(dir:number){if(bossDefeatTimer>=0||rollCooldown>0)return;rollLength=core.active?.38:.62;roll=rollLength;rollDir=dir;rollCooldown=core.rollDelay;bank.roll(bank.count>0&&!!returnTarget());const imprint=forge.roll();
 if(imprint){
  forgeFlash=.32;arcadeAudio.forge(imprint);ring(imprint===1?0x42f5ff:0xffa335);
  announce(imprint===1?'SPLIT SEEKERS':'PIERCING DRILL');
 }
 const converted=economy.convert(maxMissiles-missiles);missiles+=converted;if(imprint&&missiles===0)missiles=1;if(converted){if(chase){addBoost(12,true);chase.reward('RELOAD • THRUST',8);}if(stage>0&&(!fork||fork.chosen!==undefined))core.event('reload');loopCount++;if(stage===0&&trainingStep==='roll')train('reloaded');flightFx.reload(project(player.position),converted);ring(0xa9e9ff);shake=.35;if(!imprint)chime('reload');}else if(imprint){flightFx.evade(project(player.position));}else if(economy.armed){flightFx.reject();flightFx.evade(project(player.position));beep(620,.22,'triangle',.05,200);}else {flightFx.evade(project(player.position));beep(620,.22,'triangle',.05,200);}}
let commendTime=0;
const lamps=checks.map(([key,title])=>{
 const i=document.createElement('i');i.title=key+' • '+title;$('skillLights').append(i);return i;
});
function badge(key:Skill){
 if(stage===0||!mission.claim(key))return;
 const points=Math.round(500*core.multiplier*director.mode.score);award(500);
 commendTime=1.8;
 $('skillHint').textContent=key+'  +'+points;
 $('skills').classList.add('earned');
 beep(1080,.19,'triangle',.04,1580);
}
function flightPanel(){
 const route=fork&&fork.chosen===undefined;
 const boss=enemies.find(e=>e.kind===2&&e.hp>0);
 const practice=enemies.find(e=>e.practice&&e.hp>0);
 const status=$('skills');
 status.hidden=stage===0||!!route;
 $('chainBar').hidden=combo<2;
 $('chainTime').style.width=clamp(comboTimer*20,0,100)+'%';
 $('chainBar').classList.toggle('short',comboTimer<1.4);
 if(!status.hidden){
  lamps.forEach((lamp,i)=>lamp.classList.toggle('lit',mission.skills.has(checks[i][0])));
  status.classList.toggle('earned',commendTime>0);
  const tip=$('skillHint');
  if(commendTime<=0){
   tip.textContent=practice?(core.canRam(0)&&!roll?'RAM DRONE':'DODGE DRONE'):core.hot?'COOL CANNON':
    forge.loaded?(forge.loaded===1?'SALVO READY':'PIERCE READY'):forge.stored?'ROLL TO FORGE':
    economy.armed&&missiles<maxMissiles?'ROLL • RELOAD':
    bank.count?'RETURN  '+bank.count+'/3':'SKILLS  '+mission.skills.size+'/5';
  }
 }
 $('boss').hidden=!boss;
 if(boss){
  $('bossFill').style.width=100*boss.hp/boss.max+'%';
  $('bossHP').textContent='P'+bossPhase+'  '+Math.ceil(boss.hp)+' / '+boss.max;
 }
 const leg=stage===0?'TRAINING':stage===1?'FREIGHT':stage===2?'PURSUIT':'FORTRESS';
 $('sector').textContent=stage?'0'+stage+' / 03   '+leg:leg;
 const sector=$('progress');
 const progress=stage===0?(TRAINING_STEPS.indexOf(trainingStep)+1)/TRAINING_STEPS.length:
  stage===3?(boss?1-boss.hp/boss.max:bossDefeatTimer>=0?1:0):
  stage===1?(pursuit.broken?.96+.01*pursuit.exitAge:pursuit.time/finishAt):
  Math.min(.97,elapsed/41);
 sector.style.width=(route?100:clamp(progress*100,0,100))+'%';
 $('objective').textContent=route?'CHOOSE A ROUTE':stage===0?'FLIGHT TRAINING':
  stage===3?(bossDefeatTimer>=0?'WARDEN DOWN':enemies.some(e=>e.linked&&e.hp>0)?'BREAK SHIELD RELAY':'DESTROY THE WARDEN'):
  stage===1?(pursuit.broken?'FLY CLEAR':pursuit.strike?(strikeTime>=coreWindow?'TRAIN ESCAPING':'HIT CORE   '+(coreWindow-strikeTime).toFixed(1)+'s'):pursuit.time>=escapeAt?'TRAIN ESCAPING':pursuit.time<3?'BREAK THE AMBUSH':pursuit.time<5?'DISARM THE TRAIN':'BATTERIES  '+convoy.destroyed+' / 3'):
  rival.hull&&(rival.sector<2||!rival.escaped)?'DOWN ROOK BEFORE HE FLEES':
  practice?'SHIELD RAM DRILL':'INTERCEPT THE SQUADRON';if(black)seaPanel(!!route);if(boss&&bossPhase===4)$('objective').textContent='MELTDOWN • FIRE AT WILL';
}
function report(){
 if(chase){$('outcome').textContent=chase.gates+' GATES • '+chase.hot+' DANGER ROUTES • '+Math.round(chase.peak*METRES*3.6)+' KM/H';$('badges').textContent='FLIGHT TIME '+timeString(chase.time)+'   /   GAP '+Math.round(chase.gap*METRES)+' M';$('loadout').textContent='BREAKNECK • INTERCEPT TRIAL';$('practiceList').replaceChildren();return;}
 const outcome=[pursuit.broken?'TRAIN DOWN':convoy.destroyed+' / 3 GUNS',!rival.hull?'ROOK DOWN':stage<2?'ROOK AT LARGE':rival.escaped?'ROOK ESCAPED':'ROOK ACTIVE'];
 $('outcome').textContent=black?[(tide.sunk?'ESCORT SUNK':'ESCORT ACTIVE'),(tide.sabotage?tide.route?'RADAR DOWN':'PUMPS DOWN':'RIG INTACT'),tide.skips+' SKIPS'].join(' / '):outcome.join('    /    ');
 $('badges').textContent=mission.report;
 $('loadout').textContent=mission.kit.join('   /   ')||'STANDARD LOADOUT';
 $('practiceList').replaceChildren(...checks.map(([key,detail])=>{
  const row=document.createElement('div');
  const done=mission.skills.has(key);row.classList.toggle('done',done);
  const name=document.createElement('b');name.textContent=(done?'◆ ':'◇ ')+key;
  row.append(name,black&&key==='EVADE'?'Dodge a naval barrage':detail);return row;
 }));
}
function updateHUD(){
 flightPanel();if(chase)chasePanel();
 bonusTime-=.065;if(bonusTime<=0)$('bonus').hidden=true;
 scoreDisplay=score-scoreDisplay<5?score:scoreDisplay+Math.ceil(.48*(score-scoreDisplay));
 $('score').textContent=String(scoreDisplay).padStart(6,'0');$('combo').textContent='×'+combo;
 $('game').classList.toggle('boost-active',boosting);
 $('game').classList.toggle('critical',hp<30);
 $('game').classList.toggle('reload-armed',economy.armed);
 $('warning').textContent=hp<30?'AIRFRAME CRITICAL':'';
}
let padBlocked=false;
function pad(){let p:Gamepad|null|undefined;if(!padBlocked){try{p=Array.from(navigator.getGamepads?.()||[]).find(Boolean);}catch{padBlocked=true;}}$('padState').textContent=p?'GAMEPAD CONNECTED':'KEYBOARD / GAMEPAD';let b=p?.buttons.map(a=>a.pressed)||[];const click=(i:number)=>b[i]&&!gamepadPrev[i];if(state==='menu'&&click(3))reset(false,false,true);else if((state==='menu'||state==='end')&&click(2))reset(false,true);else if(state==='menu'&&(click(14)||click(15)))selectMode((difficulty+(click(15)?1:2))%3);else if(state==='menu'&&(click(0)||click(9)))reset();else if(state==='play'){if(click(9))setState('paused');else if(click(4))rollStart(-1);else if(click(5))rollStart(1);}else if(state==='paused'&&(click(9)||click(0)))setState('play');else if(state==='end'&&click(0))reset(false,black,!!chase);gamepadPrev=b;return p;}
function play(dt:number,p:Gamepad|null|undefined){usingPad=!!p;nearLock=Math.max(0,nearLock-dt);commendTime=Math.max(0,commendTime-dt);bank.advance(dt);if(bossDefeatTimer>=0){bossDefeatTimer-=dt;if(bossDefeatTimer<=0)finish(true);return;}if(!fork||fork.chosen!==undefined)elapsed+=dt;if(routeRewardTimer>0){routeRewardTimer=Math.max(0,routeRewardTimer-dt);if(routeRewardTimer===0)$('routeAward').hidden=true;}perfectTimer=Math.max(0,perfectTimer-dt);if(stage===0&&trainingStep!=='cannon')touchButtons.clearFire();
 if(chase?.tagged){boost=Math.max(boost,65);}
 if(stage===0&&trainingStep==='missile'&&missiles===0&&!shots.some(s=>s.missile))missiles=1;
 const triggerHeld=!!(touchButtons.fireQueued||keys.has('Space')||mouseFire||p?.buttons[7]?.pressed||p?.buttons[2]?.pressed);fireCd=cannonCooldown(fireCd,dt,triggerHeld&&roll<=0);missileCd=Math.max(0,missileCd-dt);rollCooldown=Math.max(0,rollCooldown-dt);roll=Math.max(0,roll-dt);if(comboTimer>0&&enemies.some(e=>e.hp>0&&e.obj.position.z<-4&&e.obj.position.z>=-100)){comboTimer-=dt;if(comboTimer<=0)combo=1;}let x=Number(keys.has('KeyD')||keys.has('ArrowRight'))-Number(keys.has('KeyA')||keys.has('ArrowLeft')),y=Number(keys.has('KeyW')||keys.has('ArrowUp'))-Number(keys.has('KeyS')||keys.has('ArrowDown'));const ax=p?.axes[0]||0,ay=p?.axes[1]||0;x+=Math.abs(ax)>.15?ax:0;y+=Math.abs(ay)>.15?-ay:0;x=clamp(x+touchX,-1,1);y=clamp(y+touchY,-1,1);const rollKey=keys.has('KeyQ')||keys.has('KeyE');if(touchButtons.takeRoll()||(rollKey&&!rollHeld))rollStart(keys.has('KeyQ')?-1:1);rollHeld=rollKey;
if(stage>0&&(!fork||fork.chosen!==undefined)){
 if(core.starts)badge('DRIVE');
 if(core.tick(dt,triggerHeld&&roll===0,player.position.y<2.8,missiles===0)){
  missiles=1;missileCd=0;flightFx.reload(project(player.position),1);chime('reload');
 }
}
brake=keys.has('KeyC')||!!p?.buttons[3]?.pressed;
const boostKey=keys.has('ShiftLeft')||keys.has('ShiftRight')||!!p?.buttons[0]?.pressed;if(!boostKey||chase&&boost>=25)boostEmpty=false;boosting=(core.active||(boost>0&&!boostEmpty))&&roll===0&&boostKey&&!brake;
boost=clamp(boost+(boosting&&!core.active?-(chase?21:LOOP.boostDrain):core.boostRecovery+(chase?2:0))*dt,0,100);if(boost<=0)boostEmpty=true;
 if(boosting&&!wasBoosting){flightFx.activate(project(player.position));arcadeAudio.boost();chime('boost');}
 wasBoosting=boosting;
 if(economy.tick(dt,boosting&&(stage>0||trainingStep==='boost'||trainingStep==='roll'))){if(stage>0&&(!fork||fork.chosen!==undefined))core.event('boost');if(stage===0&&trainingStep==='boost')train('armed');flightFx.charge(project(player.position));ring(0xffbd5b);chime('arm');}
 
let speed=boosting?15:11.8;
 const extent=stage===0||(fork&&fork.chosen===undefined)?18:24;
 player.position.x=clamp(player.position.x+x*speed*dt,-extent,extent);player.position.y=clamp(player.position.y+y*speed*.8*dt,1.4,15);
nearGround=player.position.y<2.8;if(nearGround&&!boosting&&roll===0){addBoost(7*dt);groundTimer+=dt;if(groundTimer>1.8){groundTimer=0;flightFx.transfer(project(player.position),'boost',3);}}else groundTimer=0;player.rotation.z=roll>0?rollDir*(1-roll/rollLength)*Math.PI*2:T.MathUtils.lerp(player.rotation.z% (2*Math.PI),-x*.57,1-Math.exp(-dt*12));if(roll===0&&Math.abs(player.rotation.z)>Math.PI)player.rotation.z-=Math.sign(player.rotation.z)*Math.PI*2;player.rotation.x=T.MathUtils.lerp(player.rotation.x,y*.22,dt*7);player.rotation.y=T.MathUtils.lerp(player.rotation.y,-x*.11,dt*6);
 if(black){
  if(tide.fly(player.position.y,dt)&&!fork)arcadeAudio.skim();
  if(tide.escape){
   if(enemies.length||shots.length)retireFleet();
   const n=Math.floor(tide.escape*5);tide.escape+=dt;
   if(Math.floor(tide.escape*5)!==n){fx(new T.Vector3((n%2?1:-1)*(9+5*tide.escape),6,-46+tide.escape*21),25,true);if(n%3===0)arcadeAudio.explosion(true)}
   if(tide.escape>5)finish(true);return;
  }
 }else if(stage===1&&(!fork||fork.chosen!==undefined))runTrain(dt);
 updateAim(p);const candidates=enemies.filter(e=>e.hp>0&&e.obj.position.z<-7);const aimDistance=(e:Enemy)=>{
 const pos=e.obj.position;
 if(e.naval==='intake'&&!tide.open)return Infinity;
 if(e.guard&&e.guard.hp>0&&!core.active)return Infinity;
 if(tide.ready&&e.naval&&e.naval!=='mast')return Math.abs(pos.x-player.position.x-pos.z*aimDirection.x/aimDirection.z);
 return new T.Ray(player.position,aimDirection).distanceToPoint(pos)};lock=candidates.filter(e=>aimDistance(e)<(e.kind===2?10:4)).sort((a,b)=>aimDistance(a)-aimDistance(b))[0];if(lock?.naval&&aimSource==='forward'&&aimDistance(lock)<4)aimPoint.copy(lock.obj.position);
 if(lock&&!previousLock)arcadeAudio.lock();previousLock=lock;
if(stage===0){if(trainingStep==='aim'){trainingLock=lock?trainingLock+dt:0;if(trainingLock>.35)train('lock');}if(trainingSpawn>0){trainingSpawn-=dt;if(trainingSpawn<=0)spawnEnemy(-7,9,-60);}}
const missileTap=touchButtons.takeMissile();
 if(!fork||fork.chosen!==undefined){
 sendReturn();if(triggerHeld)shoot();if(missileTap||keys.has('KeyF')||mouseMissile||p?.buttons[6]?.pressed||p?.buttons[1]?.pressed)shoot(true);
 }else touchButtons.clearFire();
 
 if(stage>0&&!(fork&&fork.chosen===undefined)&&!chase){
 combatDirector(dt);if(black)fleetTick(dt);else{if(rival.due(stage,elapsed)&&!ace.jet.parent)deployRook();
 if(stage===1){
  firstPass();
  if(pursuit.time>=finishAt&&!fork&&!enemies.some(e=>e.hp>0)){award(1000);chooseUpgrade();return;}
 }else if(stage<3){spawnCd-=dt;const live=enemies.filter(e=>e.hp>0).length;if(!mission.practice&&rival.sector===2&&(rival.escaped||!rival.hull)){
   mission.practice=true;
   if(!core.ramCount){
    callTimer=0;$('callout').style.opacity='0';
    core.gain(30);
    spawnEnemy(clamp(player.position.x+(player.position.x>0?-6:6),-16,16),clamp(player.position.y,4,12),-96);
    const drone=enemies[enemies.length-1];drone.practice=true;drone.shot=Infinity;
    drone.tag.classList.add('practice');spawnCd=3.4;
   }
  }
  if(elapsed>=41&&!fork&&enemies.filter(e=>e.hp>0).length===0){award(1000);chooseUpgrade();return;}}
 else {if(!lastStageBoss&&elapsed>2){lastStageBoss=true;spawnEnemy(0,8,-155,2);announce('IRON WARDEN INBOUND');}spawnCd-=dt;
 const warden=enemies.find(e=>e.kind===2&&e.hp>0);
 if(warden&&bossPhase<4&&spawnCd<=0&&relayWindow(warden.age,sweep.next,sweep.charging,sweep.firing)){
  spawnEnemy(warden.obj.position.x+(warden.obj.position.x>0?-6:6),warden.obj.position.y,-55,1);
  const pod=enemies[enemies.length-1];pod.linked=true;pod.shot=Infinity;pod.tag.classList.add('linked');
  if(laserCue.hidden)announce(core.canRam(2)?'RAM THE RELAY':'SHOOT THE RELAY');spawnCd=4.6;}}}
 }for(const e of enemies){if(e.hp<=0)continue;if(bossDefeatTimer>=0)break;if(e.flash){e.flash=Math.max(0,e.flash-dt);if(e.flash===0)restoreEnemy(e);}e.age+=dt;let ep=e.obj.position;
 if(e.naval){
  e.tag.style.setProperty('--health',100*e.hp/e.max+'%');
  e.tag.classList.toggle('sealed',e.naval==='intake'&&!tide.open);
  if(e.naval!=='intake'&&(e.shot-=dt)<=0&&laserCue.hidden&&tide.next-elapsed>3){
   enemyFire(e);e.shot=stage===3?3.6:3;
  }
  continue;
 }if(e.role){attackRun(e,dt)}else if(e.obj===ace.jet){flyRook(e);continue;}if(e.obj===convoy.heart){e.tag.style.setProperty('--health',100*e.hp/e.max+'%');continue;}if(e.role){}else if(e.battery!==undefined){batteryFire(e);continue;}else if(e.linked){ep.z+=43*dt;e.obj.rotation.z=.3*Math.sin(e.age*5);}
 else if(e.practice){ep.z+=25*dt;e.obj.rotation.z=.15*Math.sin(e.age*4);e.tag.textContent=core.canRam(0)&&roll===0?'RAM':'EVADE';}else if(chase&&e.chaseGate!==undefined){ep.z=chase.distance-GATES[e.chaseGate]+22;ep.x=e.baseX+.45*Math.sin(e.age*4);ep.y=e.baseY;e.obj.rotation.z=.2*Math.cos(e.age*4);}else if(e.escort)escortFlight(e,dt);else if(stage===0){ep.z=-62;ep.x=e.baseX+Math.sin(e.age*.75+e.phase)*.8;ep.y=e.baseY+Math.sin(e.age*.6)*.3;e.obj.rotation.z=Math.sin(e.age)*.12;}else if(e.kind===2){ep.z=Math.min(-58,ep.z+19*dt);ep.x=Math.sin(e.age*.8)*9;ep.y=8+Math.sin(e.age*.5)*3;laserAttack(e);}else{ep.z+=(chase?24+(throttle-40)*.24:28+(throttle-30)*.48)*dt;const turn=e.age*1.1+e.phase;
 const dive=T.MathUtils.smoothstep(ep.z,-135,-62);
 const flank=e.baseX>=0?1:-1;
 ep.x=clamp(e.baseX+Math.sin(turn)*2.1+flank*(1-dive)*(e.kind?3:7),-21,21);
 ep.y=e.baseY+Math.sin(e.age*.9+e.phase)*.8+(1-dive)*(e.kind?3:7);
 e.obj.rotation.z=.36*Math.cos(turn)-flank*Math.sin(dive*Math.PI)*.52;
 e.obj.rotation.x=-.19*Math.sin(dive*Math.PI);
 e.obj.rotation.y=Math.PI+Math.cos(turn)*.12-flank*Math.sin(dive*Math.PI)*.2;}
 if(!e.role)e.shot-=dt;if(!e.role&&stage>0&&e.shot<0&&ep.z>-100&&!(e.kind===2&&(sweep.charging||sweep.firing))){enemyFire(e);e.shot=e.kind===2?1.7:rnd(2.1,3.7);}if(ep.z>-4&&ep.z<9&&!e.near){e.near=true;const dist=Math.hypot(ep.x-player.position.x,ep.y-player.position.y);if(stage>0&&ramContact(core,e.linked?2:e.kind,ep.x-player.position.x,ep.y-player.position.y,player.rotation.z,roll>0)){
 const blast=core.shield>=75||core.active;
 core.ram(e.linked?2:e.kind);badge('RAM');addBoost(20,true);hitFreeze=.045;
 cameraJuice.impact(0,-1,.72);arcadeAudio.ram();ring(0x42ffdb);bursts.shockwave(ep,true,core.active?0xffbf35:0x36ffef);
 hurt(e,e.hp,'ram');
 if(e.linked){
  const boss=enemies.find(other=>other.kind===2&&other.hp>0);
  if(boss){boss.shot+=1.4;hurt(boss,18,'ram');if(boss.hp>0)announce('WARDEN STAGGERED');}
 }
 if(blast)for(const other of enemies)if(other.hp>0&&other.obj.position.distanceToSquared(ep)<196)hurt(other,3,'ram');
 continue;
}else if(dist<2.3){hitPlayer(16);}else if(dist<5.5)nearMiss(boosting);}if(ep.z>17){if(e.formation!==undefined){const f=formations.get(e.formation);if(f)f.escaped=true;}e.hp=0;e.tag.remove();removeEnemy(e.obj);} }
 for(let i=shots.length-1;i>=0;i--){const s=shots[i];if(bossDefeatTimer>=0){releaseShot(s.obj);shots.splice(i,1);continue;}if(!s.scaled&&s.hostile){s.v.multiplyScalar(director.mode.speed);s.scaled=true} s.life-=dt;const start=shotStart.copy(s.obj.position);if(s.returned&&s.target&&s.target.hp>0)s.v.copy(s.target.obj.position).sub(start).normalize().multiplyScalar(138);
 if(s.skip&&s.target&&s.target.hp>0){
  const t=Math.min(1,(4-s.life)/.48),end=s.target.obj.position;
  s.obj.position.lerpVectors(s.skip,end,t);
  s.obj.position.y=.18+(t<.5?s.skip.y*(1-t*2):end.y*(2*t-1)**1.35);
  if(t>=.5&&!s.near){
   s.near=true;fleet.splash.position.copy(s.obj.position);fleet.spray=.35;
   arcadeAudio.skipCrack();bursts.shockwave(s.obj.position,false,0x6afaff);
  }
  s.v.copy(s.obj.position).sub(start).normalize().multiplyScalar(158);aftermath.exhaust(s.obj.position,s.v);
 }else{if(s.missile&&s.target&&s.target.hp>0){s.v.lerp(shotTarget.copy(s.target.obj.position).sub(s.obj.position).normalize().multiplyScalar(s.reflected?115:245),Math.min(1,dt*22));aftermath.exhaust(s.obj.position,s.v);}s.obj.position.addScaledVector(s.v,dt);}shotLine.set(start,s.obj.position);const d=shotDistance;if(s.hostile){const distance=d(player.position);if(roll>0&&distance<2.8){perfectRoll(true);s.hostile=false;s.reflected=true;s.near=true;s.mode='deflect';s.damage=5;s.life=2.5;s.obj.material=cyan;const target=enemies.filter(e=>e.hp>0&&e.obj.position.z<-6).sort((a,b)=>a.obj.position.distanceTo(player.position)-b.obj.position.distanceTo(player.position))[0];s.v.copy(target?target.obj.position.clone().sub(s.obj.position).normalize().multiplyScalar(120):new T.Vector3(0,0,-120));s.missile=!!target;s.target=target;
}else if(distance<1.6){hitPlayer(s.damage,true,s.obj.position);s.life=0;}else if(!s.near&&distance<3.4&&start.z<0&&s.obj.position.z>=0){s.near=true;nearMiss(boosting);
 if(bank.catchRound(distance,roll>0)){
  catchArt.collect(shotClosest,bank.count-1);arcadeAudio.catchRound(bank.count);s.life=0;
 }
 }}else{for(const e of enemies){if(e.hp>0&&(!s.skip||s.target===e)&&!s.pierced?.has(e)&&(
 d(e.obj.position)<(e.naval&&e.kind===2?5:e.kind===2?7:e.kind===1?2.9:2.1)||
 (e.naval&&deckHit(e,d)))){if(s.returned){bank.hits++;badge('RETURN');}
 const doubled=!!s.skip;if(s.skip){ if(e.naval!=='intake'||tide.open){tide.skips++;announce('SKIP STRIKE   ×2');arcadeAudio.battery()}s.skip=undefined;}
 hurt(e,s.damage,s.mode);if(doubled)s.damage*=.5;
 if(s.pierced){s.pierced.add(e);if(e===s.target)s.target=undefined;continue;}
 s.life=0;break;}}}if(s.life<=0){releaseShot(s.obj);shots.splice(i,1);}}
 enemies=enemies.filter(e=>e.hp>0);
}
function scenery(dt:number){for(const m of speedLines){m.visible=state==='play'&&(boosting||!!chase&&throttle>65);m.position.z+=dt*(chase?throttle*2.65:110);if(m.position.z>13){m.position.z=-150;m.position.x=rnd(-24,24);m.position.y=rnd(0,23);}}throttle=T.MathUtils.damp(throttle,chase?desiredSpeed(boosting,core.active,brake,chase.kick,chase.stall):brake?16:boosting?55:30,brake?10:chase?4.6:7,dt);
 const normalSpeed=state==='play'?throttle:12;const approach=state==='play'&&fork&&fork.chosen===undefined&&fork.group.position.z>-45&&containingGate(player.position.x,player.position.y)===undefined;const speed=approach?Math.min(normalSpeed,16):normalSpeed;worldSpeed=speed;if(chase){chaseScenery(dt,speed);}else if(black)fleetView(dt,speed);else canyon.advance(dt,speed);
 if(state==='play'&&stage>0&&bossDefeatTimer<0){
  const kind=forge.tick(dt,speed,player.position.x,player.position.y,boosting);
  if(kind){forgeFlash=.26;arcadeAudio.capture(kind);ring(kind===1?0x42f5ff:0xffa335);announce('ROLL TO FORGE');}
 }
 terrainScroll.value=(terrainScroll.value+dt*speed)%57600;
 if(!black&&state==='play'&&stage>0&&!fork&&(!chase||chase.distance>950*COURSE_SCALE&&chase.distance<3500*COURSE_SCALE)){
  wallTimer=Math.max(0,wallTimer-dt);
  const x=player.position.x,side=Math.sign(x);
  if(Math.abs(x)>16){
   const span=core.active?5.4:4.1;
   const tipY=player.position.y+side*span*Math.sin(player.rotation.z);
   const boundary=wallLimit(terrainScroll.value+1,Math.max(0,tipY),side);
   if((x+side*span-boundary)*side>=0){
    player.position.x=boundary-side*(span+.7);
    if(wallTimer<=0){wallTimer=.9;hitPlayer(14,false);cameraJuice.impact(-side,.1,.38);fx(player.position,8);}
   }
  }
 }
 if(state==='play'){updateFork(dt,speed);if(!black&&!fork&&stage>0&&bossDefeatTimer<0&&!chase)for(const o of obstacles){const z=o.strip.position.z+o.z;if(!o.passed&&z>=-2.8&&z<5){o.passed=true;const lateral=Math.abs(player.position.x-o.x);if(boosting&&lateral<11&&player.position.y<o.top+7)arcadeAudio.flyby();if(lateral<o.radius&&player.position.y<o.top+.7){hitPlayer(22,false);}else if(lateral<o.radius+2.2&&player.position.y<o.top+2.2){nearMiss(boosting);}}}}if(state==='menu'){
  idleLinkage.update(dt,0,0,0,.25,false,2);
  hangarFighter.rotation.y=-.51+.21*Math.sin(clock*.42);
  hangarFighter.rotation.z=-.15+Math.sin(clock*.8)*.06;hangarFighter.position.y=7+Math.sin(clock*1.2)*.6;}}
// BREAKNECK hooks: share the combat/flight engine, own only the encounter schedule and chase objective.
function chaseWave(index:number){
 if(!chase||chase.tagged)return;
 const side=index%2===0?-1:1, formation=++formationId;
 const count=index===0?2:index%3===0?3:2+(difficulty>0?1:0);
 formations.set(formation,{total:count,killed:0,escaped:false});
 for(let i=0;i<count;i++){
  const heavy=index>1&&index%3!==1&&i===0;
  // Predominantly forward targets, lateral flights and high/low inversions.
  const x=index%3===1?side*(8+i*5):(i-(count-1)/2)*8;
  const y=index===0?6:index%4===2?10:index%4===3?4.5:6+i*2;
  spawnEnemy(x,y,-105-i*9,heavy?1:0,formation);
  const e=enemies[enemies.length-1];e.hp=e.max=heavy?8+difficulty*2:3+difficulty;e.shot=1.45+i*.35;
  if(index%3===1&&i===0&&index>2){e.role='artillery';e.hp=e.max=7+difficulty*2;silhouette(e.obj,'artillery');}
 }
}
function chaseScenery(dt:number,speed:number){
 const c=chase!;canyon.advance(dt,speed);
 // Coastal inlet rises naturally around the flight path; the ravine falls away into clouds.
 const terrainDistance=c.distance/COURSE_SCALE;
 const canyonHeight=-112*(1-T.MathUtils.smoothstep(terrainDistance,380,920))-92*T.MathUtils.smoothstep(terrainDistance,3240,4090);
 for(const g of canyon.strips)g.position.y=canyonHeight;
 const atSea=terrainDistance<880;
 lighting.sea(atSea);
 ocean.visible=atSea;twilight.mesh.visible=!atSea;fleet.visible=false;
 if(atSea){ocean.step(dt,speed,player.position,false,false);ocean.position.y=-3.5;ocean.u.ship.value.copy(chaseArt.ship.g.position);}
 else ocean.position.y=0;
 routeTarget.set(terrainDistance<900?0x617d8d:terrainDistance<3400?0x75616b:terrainDistance<4400?0x4e607d:0x8396b9);
 (scene.fog as T.FogExp2).density=terrainDistance>3500?.0048:.0032;
 if(c.tagged){c.escapeAge+=dt;chaseArt.update(c,clock,dt);if(c.escapeAge>=2.7)finish(true);return;}
 if(hp<=0)return;
 const events=c.step(dt,speed,player.position.x,player.position.y);
 if(events.failed){finish(false);return;}
 if(events.charge){arcadeAudio.horn();announce('CARRIER CHARGING RESERVE THRUST');}
 if(events.surge){arcadeAudio.boost();arcadeAudio.flyby();bursts.shockwave(chaseArt.ship.g.position,true,0xffa044);announce('CARRIER BURNING AWAY');}
 if(events.intercept){
  announce('RESERVES EXHAUSTED • INTERCEPT NOW');arcadeAudio.freight();ring(0xffaf50);
  fires.ignite(chaseArt.ship.g.position,4.8);cameraJuice.impact(0,-.7,.42);
 }
 if(events.barrier==='clear'){
  c.barrierClears++;addBoost(13,true);c.reward('THREAD THE NEEDLE • THRUST',13);award(750);arcadeAudio.flyby();flightFx.evade(project(player.position));
 }else if(events.barrier==='contact'){
  if(roll<=0&&core.ram(1)){
   c.barrierRams++;c.reward('BULKHEAD RAM • SHOCK DRIVE',19);addBoost(28,true);award(1800);
   cameraJuice.impact(0,1,.8);arcadeAudio.ram();ring(0x38ffdc);bursts.shockwave(player.position,true,0x36ffef);fx(player.position,32,true);
  }else{
   c.barrierHits++;hitPlayer(38,false);c.impact(true);boost=Math.max(0,boost-22);c.reward('COLLISION • MOMENTUM LOST',0);
   if(c.tagged){c.tagged=false;events.tagged=false;}cameraJuice.impact(0,1,.84);fx(player.position,18);arcadeAudio.explosion(false);
  }
 }
 if(events.tailCue){chaseThreatAim.copy(player.position);arcadeAudio.horn();announce('TAIL GUNS LOCKED • EVADE');}
 if(events.tailFire){
  const origin=chaseArt.ship.g.position.clone();origin.y-=4;origin.z+=21;
  for(let j=-2;j<=2;j++){
   const p=origin.clone().add(new T.Vector3(j*4,0,0)),obj=shotMesh(hostileGeo,red,p);
   const target=chaseThreatAim.clone();target.x+=j*3.3;const v=target.sub(p).normalize().multiplyScalar(115);
   shots.push({obj,v,damage:19,hostile:true,life:4});
  }
  arcadeAudio.battery();
 }
 if(c.gateIndex<GATES.length&&c.gateIndex!==c.guardIndex&&GATES[c.gateIndex]-c.distance<155&&GATES[c.gateIndex]-c.distance>65&&!c.ready){
  c.guardIndex=c.gateIndex;
  const p=gateLayout(c.gateIndex).hot;
  spawnEnemy(p.x,p.y,-(GATES[c.gateIndex]-c.distance)+22,c.gateIndex%3===2?1:0);
  const guard=enemies[enemies.length-1];guard.chaseGate=c.gateIndex;guard.hp=guard.max=guard.kind?7+difficulty:3+difficulty;guard.shot=.85;
 }
 if(events.wave!==undefined)chaseWave(events.wave);
 if(events.leg!==undefined&&!events.intercept){arcadeAudio.horn();announce(LEGS[c.leg].name);}
 if(events.gate&&events.gate!=='miss'){
  const danger=events.gate==='hot';addBoost(danger?38:23,true);c.reward(danger?'DANGER GATE • SURGE':'CHECKPOINT • THRUST',danger?19:11);
  if(danger){core.gain(12);core.event('near');}award(danger?1500:500);
  ring(danger?0xffb94a:0x56f3ff);flightFx.activate(project(player.position));bursts.shockwave(player.position,true,danger?0xffb94a:0x56f3ff);arcadeAudio.flyby();chime('boost');cameraJuice.impact(0,.45,.24);
 }else if(events.gate==='miss'){c.reward('GATE MISSED',0);beep(190,.15,'triangle',.045,100);}
 if(events.sonic){bursts.shockwave(player.position,true,0xc5f4ff);arcadeAudio.boost();arcadeAudio.flyby();c.reward('SUPERSONIC',c.kick);cameraJuice.impact(0,-.4,.45);}
 if(events.tagged){retireFleet();award(5000);announce('TRACKER ATTACHED');arcadeAudio.freight();ring(0x63ffff);hp=Math.max(1,hp);c.escapeAge=0;}
 chaseArt.update(c,clock,dt);
}
function chasePanel(){
 const c=chase!;const closed=c.closing>=0;const urgent=c.gap>c.maxGap*.72||c.remaining<1700;
 $('sector').textContent='2.5  /  '+LEGS[c.leg].name;
 $('progress').style.width=100*(c.tagged?1:Math.min(.99,c.progress))+'%';
 $('objective').textContent=c.tagged?'TRACKER ATTACHED':c.ready?'ALIGN WITH BLUE TRACKING RING • HOLD SPEED':LEGS[c.leg].goal;
 $('chaseGap').textContent=Math.round(c.gap*METRES).toLocaleString('en-GB');
 $('chaseSpeed').textContent=String(Math.round(c.speed*METRES*3.6));
 $('chaseTime').textContent=timeString(c.time);
 $('chaseTrend').textContent=c.tagged?'INTERCEPTED':c.ready?'TRACKING BAY OPEN':c.surging?'▲ ESCAPE BURN':c.charging?'▲ CHARGING THRUST':closed?'▼ CLOSING':'▲ LOSING GROUND';
 $('chaseWindow').textContent=c.tagged?'TRACKER ATTACHED':c.intercept?'INTERCEPT WINDOW OPEN':'INTERCEPT AT 75% • '+Math.floor(c.progress*100)+'%';
 $('chaseHUD').classList.toggle('critical',urgent);$('chaseHUD').classList.toggle('window-open',c.intercept);
 $('game').classList.toggle('carrier-surge',c.surging);$('game').classList.toggle('chase-terminal',c.intercept);
 $('chaseEscapeText').textContent='ESCAPE RANGE '+Math.round(c.remaining*METRES).toLocaleString('en-GB')+' M';
 $('chaseHUD').classList.toggle('losing',!closed&&!c.tagged);$('chaseHUD').classList.toggle('tagging',c.ready);
 $('chaseRange').style.width=100*Math.min(1,c.gap/c.maxGap)+'%';$('chaseEscape').style.width=100*c.remaining/ESCAPE_DISTANCE+'%';
 $('chaseTag').style.width=Math.min(100,c.tag/TAG_TIME*100)+'%';
 $('chaseReward').textContent=c.rewardTime>0?c.lastReward:'';
 $('chaseReward').style.opacity=String(Math.min(1,c.rewardTime*3));
 $('game').classList.toggle('mach',c.sonic);
}
function chaseLabels(){
 const c=chase!,n=c.gateIndex<GATES.length?GATES[c.gateIndex]-c.distance:99999;
 const layout=gateLayout(c.gateIndex);
 for(const name of ['safe','hot'] as const){
  const p=layout[name],el=$('chase-'+name),q=project(new T.Vector3(p.x,p.y+p.ry+1,-n));
  el.hidden=c.tagged||n>210||n<10||!q.visible;el.style.left=q.x+'px';el.style.top=q.y+'px';
  el.classList.toggle('aligned',Math.abs(player.position.x-p.x)<p.rx&&Math.abs(player.position.y-p.y)<p.ry);
 }
 const mark=$('carrierMark'),target=project(chaseArt.ship.g.position.clone().add(new T.Vector3(0,10,0)));
 mark.hidden=!target.visible||c.tagged||c.ready;mark.style.left=target.x+'px';mark.style.top=target.y+'px';
 mark.textContent=c.tailWarning?'⚠ TAIL GUNS':c.surging?'▲ RESERVE BURN':c.charging?'◇ CHARGING':c.intercept?'◇ INTERCEPT':'◇ CARRIER';
 mark.classList.toggle('urgent',c.surging||c.charging||c.tailWarning);
 const nBarrier=(BARRIERS[c.barrierIndex]??99999)-c.distance,b=barrierLayout(c.barrierIndex,c.time,c.difficulty);
 const h=$('chaseHazard'),q=project(new T.Vector3(b.x,16,-nBarrier));
 h.hidden=c.tagged||nBarrier>205||nBarrier<10||!q.visible;
 h.style.left=q.x+'px';h.style.top=q.y+'px';h.textContent=core.canRam(1)&&roll<=0?'CLEAR SLOT / RAM READY':'CLEAR SLOT • DODGE';
 h.classList.toggle('armed',core.canRam(1)&&roll<=0);
}
function finishChase(won:boolean){
 const c=chase!;if(!won&&hp<=0)c.destroyed=true;setState('end');arcadeAudio.result(won);$('nextChase').hidden=$('nextTide').hidden=true;
 let record=false;let best=0;
 try{best=Number(localStorage.getItem(bestKey(difficulty))||0);if(won&&(!best||c.time<best)){best=c.time;localStorage.setItem(bestKey(difficulty),String(best));record=true;}}catch{}
 $('resultTitle').textContent=won?'CARRIER INTERCEPTED':hp<=0?'FIGHTER LOST':'CARRIER ESCAPED';
 $('resultTag').textContent='BREAKNECK / '+director.mode.name.toUpperCase()+' / '+(record?'NEW RECORD':'INTERCEPT TRIAL');
 $('rank').textContent=c.grade(won);$('finalScore').textContent=String(score);$('finalKills').textContent=String(kills);$('finalCombo').textContent='×'+bestCombo;$('finalLoops').textContent=String(loopCount);
 $('outcome').textContent=timeString(c.time)+'  •  '+c.gates+' GATES  •  '+c.hot+' DANGER ROUTES  •  '+c.barrierRams+' RAMS';
 $('badges').textContent=best?'PERSONAL BEST  '+timeString(best)+'  /  '+Math.round(c.peak*METRES*3.6)+' KM/H PEAK': 'GAP '+Math.round(c.gap*METRES)+' M';
 if(won)try{localStorage.setItem('iron-breakneck-intercept','yes')}catch{}
}
function visual(dt:number){
 catchArt.update(dt,bank.count,clock);
 const live=state==='play'&&core.active;
 driveRig.step(dt,live,muzzleTime>0);if(live!==driveSound&&state==='play'){
  driveSound=arcadeAudio.overdrive=live;arcadeAudio.surge(live);
  if(live){announce('OVERDRIVE');ring(0xffde76);rollCooldown=Math.min(rollCooldown,.5);missileCd=0;}
 }
 shieldRig.update(core,boosting,dt,roll>0||stage===0);
 const power=live?1:clamp((throttle-(chase?30:16))/(chase?57:39),0,1);
 linkage.update(dt,player.rotation.x,player.rotation.y,Math.sin(player.rotation.z),power,brake||throttle>34&&!boosting,live?Math.max(2,missiles):missiles,muzzleTime>0);
 engines.update(dt,power,live);skyTime.value+=dt;foundry.update(dt,skyTime.value);
 if(state==='play'&&hitFreeze<=0){
  const step=dt*(slowTime>0?.45:1);
  wreckage.update(step,worldSpeed,terrainScroll.value,secondary);
  fires.update(step,worldSpeed);
 }
 aftermath.update(dt,worldSpeed,player,hp,muzzleTime);
 if(!black&&!chase&&state==='play')wake.update(dt,worldSpeed,terrainScroll.value,skyTime.value,engines.load,roll>0);
 
 forgeFlash=Math.max(0,forgeFlash-dt);
 rig.update(dt,boosting,forge.stored,forge.loaded,missiles,forgeFlash,forge.wakes);
 
 muzzleTime=Math.max(0,muzzleTime-dt);
 for(const light of muzzleLights){light.visible=muzzleTime>0&&state==='play';light.material.color.setHex(live?0xffc753:0x87eeff);light.scale.set(3.9*muzzleTime/.055,1.72*muzzleTime/.055,1);}
 bursts.update(dt);projectiles.update(shots,live);shimmer.update(dt);animateSurfaces(player,Math.sin(player.rotation.z),player.rotation.x,dt);routePalette.lerp(routeTarget,Math.min(1,dt*1.2));(scene.background as T.Color).copy(routePalette);(scene.fog as T.FogExp2).color.copy(black?seaFog:routePalette);
 if(state==='play')flightTrails.update(player,dt,worldSpeed,boosting,player.rotation.z,roll>0);else flightTrails.reset();
 for(const g of jetGlows){const size=boosting?1.23:.78;g.scale.set(size,size,1);g.material.opacity=boosting?.5:.23;}
 for(const f of worldFlares){if(f.life<=0)continue;f.life-=dt;const t=Math.max(0,f.life/f.max);f.obj.material.opacity=t*t*.7;f.obj.scale.setScalar(f.size*(1+(1-t)*.6));if(f.life<=0)f.obj.visible=false;}
 reloadRing.position.copy(player.position);reloadRing.position.z+=1.3;reloadRing.visible=state==='play'&&economy.progress>0;reloadRing.rotation.z+=dt*1.7;reloadRing.scale.setScalar(1+.08*Math.sin(clock*7));(reloadRing.material as T.MeshBasicMaterial).opacity=economy.armed?.8+.18*Math.sin(clock*7):economy.progress*.25;

 ringTime=Math.max(0,ringTime-dt);rewardRing.position.copy(player.position);rewardRing.visible=state==='play'&&ringTime>0;rewardRing.scale.setScalar(.6+(1-ringTime/.62)*3.2);(rewardRing.material as T.MeshBasicMaterial).opacity=ringTime/.62*.8;
 
 if(callTimer>0){callTimer-=dt;if(callTimer<=0)$('callout').style.opacity='0';}
 const trainView=!black&&stage===1&&state==='play'?T.MathUtils.smoothstep(elapsed,0,2)*(1-T.MathUtils.smoothstep(pursuit.time,46,49)):0;
 const portrait=clamp((1.25-camera.aspect)/.65,0,1);const target=state==='menu'?new T.Vector3(0,9,18):new T.Vector3(T.MathUtils.lerp(player.position.x*(.55+.33*portrait),clamp(player.position.x*1.11,-19,19),trainView),6.65+player.position.y*.76+portrait*2+trainView*.88,18.6+portrait*12.4+trainView*1.4);cameraJuice.follow(camera,target,dt);shake=Math.max(0,shake-dt*2.6);if(shake>0){camera.position.x+=rnd(-shake,shake);camera.position.y+=rnd(-shake,shake);}camera.lookAt(state==='menu'?new T.Vector3(0,8,-40):new T.Vector3(player.position.x*T.MathUtils.lerp(.22+.46*portrait,.59+.17*portrait,trainView),8.95-2.25*trainView+player.position.y*.37-Math.max(0,5-player.position.y)*(black?.52:1.68),-43));cameraJuice.update(camera,state==='play'?player.rotation.z:0,roll>0,dt);if(state==='play'){
  const buffet=.043*engines.load+.019*Math.abs(Math.sin(player.rotation.z));
  camera.position.y+=buffet*(Math.sin(clock*101)+.37*Math.sin(clock*57));
  camera.position.x+=buffet*.63*Math.sin(clock*86);
 }
 camera.fov=T.MathUtils.lerp(camera.fov,state==='play'?(chase?clamp(60+(throttle-40)*.43,56,86):(live?70:61)+(throttle-30)*(live?.36:.52)):61,dt*6);camera.updateProjectionMatrix();camera.updateMatrixWorld();twilight.update(camera,routePalette);
 if(chase&&state==='play')chaseLabels();
 if(state==='play')engines.project(camera);
 lighting.setHeat(engines.jets,state==='play'?engines.load:0);
 const a=project(aimPoint);const c=project(player.position.clone().add(new T.Vector3(0,0,-75)));const right=project(player.position.clone().add(new T.Vector3(12,0,-75))),top=project(player.position.clone().add(new T.Vector3(0,8,-75)));const env=$('aimEnvelope');env.style.left=c.x+'px';env.style.top=c.y+'px';env.style.width=Math.max(20,Math.abs(right.x-c.x)*2)+'px';env.style.height=Math.max(20,Math.abs(top.y-c.y)*2)+'px';env.classList.toggle('at-limit',aimLimited);$('reticle').style.left=a.x+'px';$('reticle').style.top=a.y+'px';$('reticle').classList.toggle('locked',!!lock);$('reticle').classList.toggle('limited',aimLimited);const skipping=black&&tide.ready&&!!lock?.naval&&lock.naval!=='mast'&&(lock.naval!=='intake'||tide.open);
 $('reticle').classList.toggle('skipping',skipping);
 $('lockText').textContent=lock&&lock.hp>0?(skipping?'SKIP ×2':lock.naval?lock.naval.toUpperCase():lock.kind===2?'WARDEN':lock.obj===ace.jet?'ROOK':lock.battery!==undefined?'GUN':lock.obj===convoy.heart?'CORE':lock.linked?'RELAY':'LOCK')+'  '+Math.ceil(lock.hp)+' HP':'';for(const e of enemies){const q=project(e.obj.position);e.tag.style.display=q.visible?'block':'none';e.tag.style.left=q.x+'px';e.tag.style.top=q.y+'px';e.tag.classList.toggle('selected',e===lock);
 if(e.elite||e.naval||e.battery!==undefined||e.obj===convoy.heart||e.obj===ace.jet)continue;
 e.tag.classList.toggle('ram-ready',stage>0&&roll<=0&&e.kind<2&&core.canRam(e.linked?2:e.kind)&&e.obj.position.z>-55);
 e.tag.classList.toggle('ram-risk',stage>0&&roll<=0&&e.kind<2&&!core.canRam(e.linked?2:e.kind)&&e.obj.position.z>-55);}
 if(state==='play'){
  $('touch').classList.toggle('cannon-off',stage===0&&trainingStep!=='cannon');
  $('touch').classList.toggle('rolling',roll>0);
  aceHud(dt);visualFork();flightFx.draw(dt,{training:stage===0,core,rollCooldown,missileCd,boost,charge:economy.progress,missiles,capacity:maxMissiles,health:hp,boosting,rolling:roll>0,armed:economy.armed,rollReady:rollCooldown===0,plane:project(player.position),aim:a,clock,touch:matchMedia('(pointer:coarse)').matches});
 const target=bank.count?returnTarget():undefined;
 const control=usingPad?'LB / RB':handheld?'TAP ROLL':'Q / E';
 const canReturn=bank.count>0&&!!target&&rollCooldown===0&&!target.practice;
 $('touch').classList.toggle('return-ready',canReturn);
 if(stage>0&&bossDefeatTimer<0&&(!fork||fork.chosen!==undefined))catchArt.draw(bank,shots,target?.obj.position,rollCooldown===0,camera,clock,control,stage===1,callTimer>0||!laserCue.hidden||enemies.some(e=>e.practice&&e.hp>0));
 }
}
theatre(false);$('start').onclick=()=>reset();$('retry').onclick=()=>reset(false,black,!!chase);$('tide').onclick=$('nextTide').onclick=()=>reset(false,true);$('breakneck').onclick=$('nextChase').onclick=()=>reset(false,false,true);$('trainingReplay').onclick=()=>reset(true);$('hangar').onclick=()=>{clearCombat();setState('menu')};$('abort').onclick=()=>{clearCombat();setState('menu')};$('pause').onclick=()=>{if(state==='play')setState('paused');else if(state==='paused')setState('play')};$('resume').onclick=()=>setState('play');const soundButton=$('mute');
function refreshSound(){
 const label=muted?'SOUND OFF':arcadeAudio.blocked?'TAP FOR SOUND':'SOUND ON';
 if(soundButton.textContent!==label){soundButton.textContent=label;soundButton.setAttribute('aria-label',label);}
}
soundButton.onclick=()=>{
 muted=!muted&&!arcadeAudio.blocked;
 arcadeAudio.setMuted(muted);
 if(!muted)soundReady();
 refreshSound();
};
for(const event of ['pointerdown','pointerup','keydown']){
 window.addEventListener(event,e=>{
  if(e.isTrusted&&e.target!==soundButton)arcadeAudio.resumeIfSuspended();
 },true);
}
window.addEventListener('keydown',e=>{if(['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code))e.preventDefault();keys.add(e.code);if(e.repeat)return;if(e.code==='Escape'){if(state==='play')setState('paused');else if(state==='paused')setState('play');}if(state==='menu'&&e.code==='KeyV')selectMode((difficulty+1)%3);if(e.code==='Digit2'&&state==='menu')reset(false,true);if(e.code==='Digit3'&&state==='menu')reset(false,false,true);if(e.code==='Enter'){if(e.target instanceof HTMLButtonElement)return;e.preventDefault();if(state==='menu')reset();else if(state==='end')reset(false,black,!!chase);else if(state==='paused')setState('play');}});window.addEventListener('keyup',e=>keys.delete(e.code));window.addEventListener('blur',()=>{keys.clear();touchX=touchY=0;if(state==='play')setState('paused');});
const joy=$('joystick');let joyPointer:number|null=null;function joyMove(e:PointerEvent){const r=joy.getBoundingClientRect();touchX=clamp((e.clientX-r.left-r.width/2)/(r.width*.38),-1,1);touchY=clamp(-(e.clientY-r.top-r.height/2)/(r.height*.38),-1,1);$('stick').style.transform='translate('+touchX*32+'px,'+(-touchY*32)+'px)';}joy.onpointerdown=e=>{if(joyPointer!==null)return;aimSource='forward';joyPointer=e.pointerId;joy.setPointerCapture(e.pointerId);joyMove(e)};joy.onpointermove=e=>{if(joyPointer===e.pointerId)joyMove(e)};joy.onlostpointercapture=joy.onpointerup=joy.onpointercancel=e=>{if(e.pointerId!==joyPointer)return;joyPointer=null;touchX=touchY=0;$('stick').style.transform=''};
const game=$('game');game.addEventListener('pointermove',e=>{if(state==='play'&&e.pointerType==='mouse'){mouseX=e.clientX;mouseY=e.clientY;aimSource='mouse';}});
game.addEventListener('pointerdown',e=>{if(state!=='play'||e.pointerType!=='mouse'||(e.target instanceof Element&&e.target.closest('button')))return;mouseX=e.clientX;mouseY=e.clientY;aimSource='mouse';if(e.button===0)mouseFire=true;if(e.button===2)mouseMissile=true;});
window.addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')return;if(e.button===0)mouseFire=false;if(e.button===2)mouseMissile=false;});game.addEventListener('pointercancel',e=>{if(e.pointerType==='mouse')mouseFire=mouseMissile=false;});game.addEventListener('contextmenu',e=>{if(state==='play')e.preventDefault()});
document.addEventListener('visibilitychange',()=>{
 if(document.hidden&&state==='play')setState('paused');
});
window.addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);flightFx.resize()});
camera.position.set(0,10,18);setState('menu');let last=performance.now(),hudT=0,perfTime=0,perfFrames=0,renderScale=nativeScale;
function tick(now:number){const raw=(now-last)/1000;const dt=Math.min(.035,raw);last=now;clock+=dt;if(raw<1&&state==='play'){perfTime+=raw;perfFrames++;if(perfTime>2.5){const fps=perfFrames/perfTime;const next=fps<50?Math.max(handheld?.69:.8,renderScale-.15):fps>59.5?Math.min(nativeScale,renderScale+.05):renderScale;if(Math.abs(next-renderScale)>.025){renderScale=next;renderer.setPixelRatio(renderScale);}perfTime=perfFrames=0;}}
 refreshSound();const p=pad(),frozen=hitFreeze>0;hitFreeze=Math.max(0,hitFreeze-dt);
 if(state==='play'&&!frozen){slowTime=Math.max(0,slowTime-dt);play(dt*(slowTime>0?.45:1),p);}
 if(state==='play'||state==='menu'){if(!frozen)scenery(dt*(slowTime>0?.45:1));visual(dt);}
 // Resolve lethal hits after the whole frame. The Warden kill wins a tie.
 if(bossDefeatTimer>=0&&shots.length){for(const shot of shots)releaseShot(shot.obj);shots.length=0;projectiles.update(shots,core.active);}if(state==='play'&&hp<=0){if(bossDefeatTimer>=0||tide.escape)hp=1;else{fx(player.position,50,true);finish(false);}}
 if(state==='play'){hudT+=dt;if(hudT>.065){hudT=0;updateHUD();}}
 arcadeAudio.update(dt,state==='play',boosting,Math.abs(Math.sin(player.rotation.z)),hp,slowTime>0||frozen,throttle,engines.load*clamp((5-player.position.y)/3.6,0,1));
 lighting.draw(scene);requestAnimationFrame(tick);}
requestAnimationFrame(tick);
