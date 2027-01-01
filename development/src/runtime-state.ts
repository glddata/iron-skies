import { Breakneck, timeString, bestKey, METRES } from './breakneck';
import { Director, modes } from './director';
import { Tide } from './tide';
import { Mission } from './mission';
import { Rival } from './rook';
import { Pursuit } from './pursuit';
import { Reactor } from './reactor';
import * as T from 'three';
import { CYBER } from './visuals';
import { CombatEconomy } from './combat';
import type { RuntimeContext } from './main';
type RuntimeDeps = Pick<
  RuntimeContext,
  | '$'
  | 'ace'
  | 'aftermath'
  | 'aimSource'
  | 'announce'
  | 'arcadeAudio'
  | 'bank'
  | 'barrelSide'
  | 'beep'
  | 'best'
  | 'bestCombo'
  | 'black'
  | 'bonusTime'
  | 'boost'
  | 'boostEmpty'
  | 'boosting'
  | 'bossBurst'
  | 'bossDefeatTimer'
  | 'bossPhase'
  | 'brake'
  | 'bursts'
  | 'callTimer'
  | 'cameraJuice'
  | 'canyon'
  | 'catchArt'
  | 'chain'
  | 'chase'
  | 'chaseArt'
  | 'chasePanel'
  | 'chooseUpgrade'
  | 'clearCombat'
  | 'clearFork'
  | 'clearLaser'
  | 'clock'
  | 'combo'
  | 'comboTimer'
  | 'commendTime'
  | 'convoy'
  | 'core'
  | 'damage'
  | 'difficulty'
  | 'director'
  | 'driveSound'
  | 'duel'
  | 'duelAt'
  | 'economy'
  | 'elapsed'
  | 'enemies'
  | 'escortIndex'
  | 'finishChase'
  | 'fireCd'
  | 'fireInterval'
  | 'fires'
  | 'fleet'
  | 'flightFx'
  | 'flightTrails'
  | 'forge'
  | 'forgeFlash'
  | 'fork'
  | 'formationId'
  | 'formations'
  | 'groundTimer'
  | 'hangarFighter'
  | 'hitFreeze'
  | 'hp'
  | 'joyPointer'
  | 'keys'
  | 'kills'
  | 'laserCue'
  | 'lastStageBoss'
  | 'lighting'
  | 'linkage'
  | 'lock'
  | 'loopCount'
  | 'maxMissiles'
  | 'missileCd'
  | 'missileDamage'
  | 'missiles'
  | 'mission'
  | 'mouseFire'
  | 'mouseMissile'
  | 'nearGround'
  | 'nearLock'
  | 'ocean'
  | 'passIndex'
  | 'perfectTimer'
  | 'player'
  | 'previousLock'
  | 'projectiles'
  | 'pursuit'
  | 'radioTime'
  | 'releaseShot'
  | 'reloadRing'
  | 'removeEnemy'
  | 'repairOnKill'
  | 'report'
  | 'restoreEnemy'
  | 'rewardRing'
  | 'ringTime'
  | 'rival'
  | 'roll'
  | 'rollCooldown'
  | 'rollHeld'
  | 'routePalette'
  | 'routeRewardTimer'
  | 'routeTarget'
  | 'scene'
  | 'score'
  | 'scoreDisplay'
  | 'setState'
  | 'shake'
  | 'shimmer'
  | 'shots'
  | 'slowTime'
  | 'soundReady'
  | 'spawnCd'
  | 'speedLines'
  | 'spread'
  | 'stage'
  | 'startTraining'
  | 'state'
  | 'strikeTime'
  | 'sweep'
  | 'theatre'
  | 'throttle'
  | 'tide'
  | 'touchX'
  | 'touchY'
  | 'trainSide'
  | 'trainSmoke'
  | 'trainingComplete'
  | 'trainingLock'
  | 'trainingSpawn'
  | 'trainingStep'
  | 'twilight'
  | 'updateHUD'
  | 'wake'
  | 'wakeHint'
  | 'wallTimer'
  | 'wasBoosting'
  | 'worldFlares'
  | 'wreckage'
>;

export function theatreImpl(ctx: RuntimeDeps, sea: boolean): void {
  ctx.black = sea;
  ctx.lighting.sea(sea);
  ctx.tide = new Tide();
  ctx.fleet.visible = ctx.ocean.visible = sea;
  ctx.twilight.mesh.visible = !sea;
  ctx.$('game').classList.toggle('sea', sea);
  try {
    ctx.$('seaBest').textContent = String(Number(localStorage.getItem('iron-tide') || 0)).padStart(
      6,
      '0',
    );
  } catch {}
  document.querySelector('.brand small')!.textContent = sea
    ? 'OPERATION BLACK TIDE'
    : 'OPERATION DUSTFALL';
  if (sea) {
    for (const g of ctx.canyon.strips) g.visible = false;
    for (const g of ctx.fleet.children) g.visible = false;
    ctx.fleet.spray = 0;
    ctx.ocean.u.ship.value.setScalar(0);
    ctx.ocean.u.drift.value = 0;
  } else ctx.canyon.advance(0, 0);
  ctx.$('reticle').classList.remove('skipping');
  ctx.$('seaBand').hidden = true;
}
export function selectModeImpl(ctx: RuntimeDeps, n: number): void {
  ctx.difficulty = n;
  ctx.director.rating = n;
  document
    .querySelectorAll('#modes button')
    .forEach((b, i) => b.setAttribute('aria-pressed', String(i === n)));
  ctx.$('modeHint').textContent =
    ['Standard patrols', 'Faster salvos', 'Maximum pressure'][n] + '  •  ×' + modes[n].score;
  try {
    localStorage.setItem('iron-mode', String(n));
  } catch {}
}
export function clearCombatImpl(ctx: RuntimeDeps): void {
  ctx.chase = undefined;
  ctx.chaseArt.hide();
  ctx.ocean.visible = false;
  ctx.ocean.position.y = 0;
  ctx.$('chaseHUD').hidden = ctx.$('chaseLabels').hidden = true;
  ctx.$('game').classList.remove('breakneck', 'mach', 'carrier-surge', 'chase-terminal');
  ctx.$('nextChase').hidden = true;
  for (const g of ctx.canyon.strips) g.position.y = 0;
  ctx.twilight.mesh.visible = true;
  (ctx.scene.fog as T.FogExp2).density = 0.00385;
  ctx.duel = undefined;
  ctx.duelAt = -1;
  ctx.barrelSide = 1;
  ctx.nearLock = 0;
  ctx.director = new Director();
  ctx.director.rating = ctx.difficulty;
  ctx.sweep.warning = ctx.director.mode.warn;
  ctx.bossPhase = 1;
  ctx.bossBurst = ctx.scoreDisplay = ctx.bonusTime = 0;
  ctx.$('bonus').hidden = true;
  ctx.clearLaser();
  ctx.mission = new Mission();
  ctx.commendTime = 0;
  ctx.callTimer = 0;
  ctx.$('callout').style.opacity = '0';
  ctx.$('warning').textContent = '';
  ctx.routeRewardTimer = 0;
  ctx.$('routeAward').hidden = true;
  ctx.boosting = false;
  ctx.shake = 0;
  for (const e of ctx.enemies)
    if (e.naval || e.battery !== undefined || e.obj === ctx.convoy.heart || e.obj === ctx.ace.jet)
      ctx.restoreEnemy(e);
  ctx.rival = new Rival();
  ctx.radioTime = 0;
  ctx.$('rookRadio').hidden = ctx.$('rookMark').hidden = true;
  ctx.convoy.reset();
  ctx.pursuit = new Pursuit();
  ctx.strikeTime = 0;
  ctx.trainSmoke = 0;
  ctx.trainSide = 1;
  ctx.bank.reset();
  ctx.catchArt.reset();
  ctx.passIndex = ctx.escortIndex = 0;
  ctx.linkage.reset();
  ctx.brake = false;
  ctx.throttle = 30;
  ctx.wallTimer = 0;
  ctx.core = new Reactor();
  ctx.driveSound = ctx.arcadeAudio.overdrive = false;
  ctx.fires.reset();
  ctx.wreckage.reset();
  ctx.aftermath.reset();
  ctx.wake.reset();
  ctx.forge.reset();
  ctx.forgeFlash = 0;
  ctx.wakeHint = false;
  ctx.clearFork();
  ctx.flightFx.reset();
  ctx.flightTrails.reset();
  ctx.bursts.reset();
  ctx.cameraJuice.reset();
  ctx.hitFreeze = 0;
  ctx.previousLock = undefined;
  for (const f of ctx.worldFlares) {
    f.life = 0;
    f.obj.visible = false;
  }
  ctx.projectiles.update([]);
  ctx.shimmer.reset();
  ctx.formations.clear();
  ctx.enemies.forEach((e) => {
    if (e.hp > 0) ctx.removeEnemy(e.obj);
    e.tag.remove();
  });
  ctx.shots.forEach((s) => ctx.releaseShot(s.obj));
  ctx.enemies = [];
  ctx.shots = [];
  ctx.lock = undefined;
}
export function setStateImpl(ctx: RuntimeDeps, v: typeof ctx.state): void {
  if (v === 'menu') ctx.theatre(false);
  ctx.$('seaBand').hidden = true;
  if (v === 'paused' || v === 'end') ctx.report();
  if (v === 'paused' || (ctx.state === 'paused' && v === 'play'))
    ctx.beep(v === 'paused' ? 720 : 420, 0.065, 'triangle', 0.07, v === 'paused' ? 420 : 720);
  if (v !== 'play') {
    ctx.laserCue.hidden = true;
    ctx.$('rookRadio').hidden = ctx.$('rookMark').hidden = true;
    ctx.keys.clear();
    ctx.joyPointer = null;
    ctx.touchX = ctx.touchY = 0;
    ctx.$('stick').style.transform = '';
  }
  ctx.state = v;
  ctx.$('chaseHUD').hidden = ctx.$('chaseLabels').hidden = !(ctx.chase && v === 'play');
  ctx.$('menu').hidden = v !== 'menu';
  ctx.$('hud').hidden = v === 'menu';
  ctx.$('end').hidden = v !== 'end';
  ctx.$('paused').hidden = v !== 'paused';
  ctx.$('touch').hidden = v !== 'play' || !matchMedia('(pointer:coarse)').matches;
  ctx.player.visible = v !== 'menu';
  ctx.hangarFighter.visible = v === 'menu';
  if (v !== 'play') {
    ctx.flightTrails.reset();
    ctx.speedLines.forEach((m) => (m.visible = false));
    ctx.reloadRing.visible = ctx.rewardRing.visible = false;
  }
  ctx.$('pause').hidden = v === 'menu';
  ctx.$('game').classList.toggle('in-flight', v === 'play');
  if (v !== 'play') ctx.mouseFire = ctx.mouseMissile = false;
  ctx.$('routeSigns').hidden = v !== 'play' || !ctx.fork || ctx.fork.chosen !== undefined;
  ctx.$('routeAward').hidden = v !== 'play' || ctx.routeRewardTimer <= 0;
  ctx.$('training').hidden = v !== 'play' || ctx.stage !== 0 || ctx.trainingStep === 'route';
}
export function resetImpl(
  ctx: RuntimeDeps,
  doTraining = !ctx.trainingComplete,
  sea = false,
  race = false,
): void {
  ctx.soundReady();
  ctx.clearCombat();
  ctx.theatre(sea);
  ctx.routeTarget.set(CYBER.fog);
  ctx.routePalette.copy(ctx.routeTarget);
  ctx.economy = new CombatEconomy();
  ctx.aimSource = 'forward';
  ctx.mouseFire = ctx.mouseMissile = false;
  ctx.boostEmpty = ctx.rollHeld = ctx.nearGround = false;
  ctx.groundTimer = ctx.slowTime = ctx.ringTime = ctx.loopCount = ctx.perfectTimer = 0;
  ctx.wasBoosting = false;
  ctx.formationId = 0;
  ctx.$('game').classList.remove('boost-active', 'reload-armed');
  ctx.stage = 0;
  ctx.trainingStep = doTraining ? 'aim' : 'route';
  ctx.trainingLock = ctx.trainingSpawn = 0;
  ctx.elapsed = 0;
  ctx.score = 0;
  ctx.kills = 0;
  ctx.combo = 1;
  ctx.bestCombo = 1;
  ctx.comboTimer = 0;
  ctx.hp = 100;
  ctx.boost = 65;
  ctx.missiles = 3;
  ctx.maxMissiles = 6;
  ctx.damage = 1;
  ctx.fireInterval = 0.078;
  ctx.missileDamage = 8;
  ctx.rollCooldown = ctx.roll = ctx.fireCd = ctx.missileCd = 0;
  ctx.spawnCd = 1;
  ctx.repairOnKill = 0;
  ctx.chain = false;
  ctx.spread = 0;
  ctx.lastStageBoss = false;
  ctx.bossDefeatTimer = -1;
  ctx.player.position.set(0, 5, 0);
  ctx.player.rotation.set(0, 0, 0);
  if (race) {
    ctx.chase = new Breakneck(ctx.difficulty);
    ctx.stage = 2;
    ctx.boost = 100;
    ctx.missiles = 4;
    ctx.throttle = 40;
    ctx.core.gain(12);
    ctx.$('game').classList.add('breakneck');
    document.querySelector('.brand small')!.textContent = 'OPERATION BREAKNECK';
    ctx.routeTarget.set(0x426078);
    ctx.routePalette.copy(ctx.routeTarget);
    ctx.chaseArt.update(ctx.chase, ctx.clock, 0);
    for (const g of ctx.canyon.strips) g.position.y = -112;
    ctx.announce('KEEP IT ON RADAR');
    ctx.arcadeAudio.horn();
  }
  ctx.setState('play');
  if (race) {
    ctx.$('chaseHUD').hidden = ctx.$('chaseLabels').hidden = false;
    ctx.chasePanel();
  } else if (ctx.black) {
    ctx.stage = 1;
    ctx.missiles = 6;
    ctx.announce('BLACK TIDE');
  } else if (doTraining) {
    ctx.startTraining();
  } else ctx.chooseUpgrade();
  ctx.beep(300, 0.4, 'triangle', 0.09, 750);
  ctx.updateHUD();
}
export function finishImpl(ctx: RuntimeDeps, won: boolean): void {
  if (ctx.state !== 'play') return;
  if (ctx.chase) {
    ctx.finishChase(won);
    return;
  }
  ctx.$('nextChase').hidden = !(ctx.black && won);
  ctx.setState('end');
  ctx.arcadeAudio.result(won);
  ctx.$('nextTide').hidden = ctx.black || !won;
  if (ctx.black) {
    try {
      localStorage.setItem(
        'iron-tide',
        String(Math.max(ctx.score, Number(localStorage.getItem('iron-tide') || 0))),
      );
    } catch {}
  } else {
    ctx.best = Math.max(ctx.best, ctx.score);
    try {
      localStorage.setItem('iron-skies-best', String(ctx.best));
    } catch {}
    ctx.$('best').textContent = String(ctx.best).padStart(6, '0');
  }
  ctx.$('resultTitle').textContent = won ? 'MISSION COMPLETE' : 'FIGHTER LOST';
  ctx.$('resultTag').textContent =
    ctx.director.mode.name.toUpperCase() +
    ' / ' +
    (ctx.black
      ? 'BLACK TIDE / ' + (won ? 'VICTORY' : 'REPORT')
      : won
        ? 'OPERATION DUSTFALL / VICTORY'
        : 'OPERATION DUSTFALL / REPORT');
  ctx.$('rank').textContent = ctx.black
    ? ctx.mission.grade(won, ctx.tide.sunk, ctx.tide.sabotage)
    : ctx.mission.grade(won, ctx.pursuit.broken, !ctx.rival.hull);
  ctx.$('finalScore').textContent = String(ctx.score);
  ctx.$('finalKills').textContent = String(ctx.kills);
  ctx.$('finalCombo').textContent = '×' + ctx.bestCombo;
  ctx.$('finalLoops').textContent = String(ctx.loopCount);
}
export function finishChaseImpl(ctx: RuntimeDeps, won: boolean): void {
  const c = ctx.chase!;
  if (!won && ctx.hp <= 0) c.destroyed = true;
  ctx.setState('end');
  ctx.arcadeAudio.result(won);
  ctx.$('nextChase').hidden = ctx.$('nextTide').hidden = true;
  let record = false;
  let best = 0;
  try {
    best = Number(localStorage.getItem(bestKey(ctx.difficulty)) || 0);
    if (won && (!best || c.time < best)) {
      best = c.time;
      localStorage.setItem(bestKey(ctx.difficulty), String(best));
      record = true;
    }
  } catch {}
  ctx.$('resultTitle').textContent = won
    ? 'CARRIER INTERCEPTED'
    : ctx.hp <= 0
      ? 'FIGHTER LOST'
      : 'CARRIER ESCAPED';
  ctx.$('resultTag').textContent =
    'BREAKNECK / ' +
    ctx.director.mode.name.toUpperCase() +
    ' / ' +
    (record ? 'NEW RECORD' : 'INTERCEPT TRIAL');
  ctx.$('rank').textContent = c.grade(won);
  ctx.$('finalScore').textContent = String(ctx.score);
  ctx.$('finalKills').textContent = String(ctx.kills);
  ctx.$('finalCombo').textContent = '×' + ctx.bestCombo;
  ctx.$('finalLoops').textContent = String(ctx.loopCount);
  ctx.$('outcome').textContent =
    timeString(c.time) +
    '  •  ' +
    c.gates +
    ' GATES  •  ' +
    c.hot +
    ' DANGER ROUTES  •  ' +
    c.barrierRams +
    ' RAMS';
  ctx.$('badges').textContent = best
    ? 'PERSONAL BEST  ' +
      timeString(best) +
      '  /  ' +
      Math.round(c.peak * METRES * 3.6) +
      ' KM/H PEAK'
    : 'GAP ' + Math.round(c.gap * METRES) + ' M';
  if (won)
    try {
      localStorage.setItem('iron-breakneck-intercept', 'yes');
    } catch {}
}
