import { GATES, desiredSpeed, COURSE_SCALE } from './breakneck';
import { relayWindow } from './mission';
import { finishAt } from './pursuit';
import { wallLimit } from './canyon-profile';
import { ramContact } from './reactor';
import { skyTime } from './atmosphere';
import { terrainScroll } from './surfaces';
import * as T from 'three';
import { animateSurfaces } from './assets';
import { containingGate } from './routes';
import { cannonCooldown, LOOP } from './combat';
import type { RuntimeContext, Enemy } from './main';
type RuntimeDeps = Pick<
  RuntimeContext,
  | '$'
  | 'ace'
  | 'aceHud'
  | 'addBoost'
  | 'aftermath'
  | 'aimDirection'
  | 'aimLimited'
  | 'aimPoint'
  | 'aimSource'
  | 'announce'
  | 'arcadeAudio'
  | 'attackRun'
  | 'award'
  | 'badge'
  | 'bank'
  | 'batteryFire'
  | 'black'
  | 'boost'
  | 'boostEmpty'
  | 'boosting'
  | 'bossDefeatTimer'
  | 'bossPhase'
  | 'brake'
  | 'bursts'
  | 'callTimer'
  | 'camera'
  | 'cameraJuice'
  | 'canyon'
  | 'catchArt'
  | 'chase'
  | 'chaseLabels'
  | 'chaseScenery'
  | 'chime'
  | 'chooseUpgrade'
  | 'clamp'
  | 'clock'
  | 'combatDirector'
  | 'combo'
  | 'comboTimer'
  | 'commendTime'
  | 'convoy'
  | 'core'
  | 'cyan'
  | 'deckHit'
  | 'deployRook'
  | 'director'
  | 'driveRig'
  | 'driveSound'
  | 'economy'
  | 'elapsed'
  | 'enemies'
  | 'enemyFire'
  | 'engines'
  | 'escortFlight'
  | 'finish'
  | 'fireCd'
  | 'fires'
  | 'firstPass'
  | 'fleet'
  | 'fleetTick'
  | 'fleetView'
  | 'flightFx'
  | 'flightTrails'
  | 'flyRook'
  | 'forge'
  | 'forgeFlash'
  | 'fork'
  | 'formations'
  | 'foundry'
  | 'fx'
  | 'groundTimer'
  | 'handheld'
  | 'hangarFighter'
  | 'hitFreeze'
  | 'hitPlayer'
  | 'hp'
  | 'hurt'
  | 'idleLinkage'
  | 'jetGlows'
  | 'keys'
  | 'laserAttack'
  | 'laserCue'
  | 'lastStageBoss'
  | 'lighting'
  | 'linkage'
  | 'lock'
  | 'maxMissiles'
  | 'missileCd'
  | 'missiles'
  | 'mission'
  | 'mouseFire'
  | 'mouseMissile'
  | 'muzzleLights'
  | 'muzzleTime'
  | 'nearGround'
  | 'nearLock'
  | 'nearMiss'
  | 'obstacles'
  | 'perfectRoll'
  | 'perfectTimer'
  | 'player'
  | 'previousLock'
  | 'project'
  | 'projectiles'
  | 'pursuit'
  | 'releaseShot'
  | 'reloadRing'
  | 'removeEnemy'
  | 'restoreEnemy'
  | 'retireFleet'
  | 'returnTarget'
  | 'rewardRing'
  | 'rig'
  | 'ring'
  | 'ringTime'
  | 'rival'
  | 'rnd'
  | 'roll'
  | 'rollCooldown'
  | 'rollDir'
  | 'rollHeld'
  | 'rollLength'
  | 'rollStart'
  | 'routePalette'
  | 'routeRewardTimer'
  | 'routeTarget'
  | 'runTrain'
  | 'scene'
  | 'seaFog'
  | 'secondary'
  | 'sendReturn'
  | 'shake'
  | 'shieldRig'
  | 'shimmer'
  | 'shoot'
  | 'shotClosest'
  | 'shotDistance'
  | 'shotLine'
  | 'shotStart'
  | 'shotTarget'
  | 'shots'
  | 'slowTime'
  | 'spawnCd'
  | 'spawnEnemy'
  | 'speedLines'
  | 'stage'
  | 'state'
  | 'sweep'
  | 'throttle'
  | 'tide'
  | 'touchButtons'
  | 'touchX'
  | 'touchY'
  | 'train'
  | 'trainingLock'
  | 'trainingSpawn'
  | 'trainingStep'
  | 'twilight'
  | 'updateAim'
  | 'updateFork'
  | 'usingPad'
  | 'visualFork'
  | 'wake'
  | 'wallTimer'
  | 'wasBoosting'
  | 'worldFlares'
  | 'worldSpeed'
  | 'wreckage'
>;

export function playImpl(ctx: RuntimeDeps, dt: number, p: Gamepad | null | undefined): void {
  ctx.usingPad = !!p;
  ctx.nearLock = Math.max(0, ctx.nearLock - dt);
  ctx.commendTime = Math.max(0, ctx.commendTime - dt);
  ctx.bank.advance(dt);
  if (ctx.bossDefeatTimer >= 0) {
    ctx.bossDefeatTimer -= dt;
    if (ctx.bossDefeatTimer <= 0) ctx.finish(true);
    return;
  }
  if (!ctx.fork || ctx.fork.chosen !== undefined) ctx.elapsed += dt;
  if (ctx.routeRewardTimer > 0) {
    ctx.routeRewardTimer = Math.max(0, ctx.routeRewardTimer - dt);
    if (ctx.routeRewardTimer === 0) ctx.$('routeAward').hidden = true;
  }
  ctx.perfectTimer = Math.max(0, ctx.perfectTimer - dt);
  if (ctx.stage === 0 && ctx.trainingStep !== 'cannon') ctx.touchButtons.clearFire();
  if (ctx.chase?.tagged) {
    ctx.boost = Math.max(ctx.boost, 65);
  }
  if (
    ctx.stage === 0 &&
    ctx.trainingStep === 'missile' &&
    ctx.missiles === 0 &&
    !ctx.shots.some((s) => s.missile)
  )
    ctx.missiles = 1;
  const triggerHeld = !!(
    ctx.touchButtons.fireQueued ||
    ctx.keys.has('Space') ||
    ctx.mouseFire ||
    p?.buttons[7]?.pressed ||
    p?.buttons[2]?.pressed
  );
  ctx.fireCd = cannonCooldown(ctx.fireCd, dt, triggerHeld && ctx.roll <= 0);
  ctx.missileCd = Math.max(0, ctx.missileCd - dt);
  ctx.rollCooldown = Math.max(0, ctx.rollCooldown - dt);
  ctx.roll = Math.max(0, ctx.roll - dt);
  if (
    ctx.comboTimer > 0 &&
    ctx.enemies.some((e) => e.hp > 0 && e.obj.position.z < -4 && e.obj.position.z >= -100)
  ) {
    ctx.comboTimer -= dt;
    if (ctx.comboTimer <= 0) ctx.combo = 1;
  }
  let x =
      Number(ctx.keys.has('KeyD') || ctx.keys.has('ArrowRight')) -
      Number(ctx.keys.has('KeyA') || ctx.keys.has('ArrowLeft')),
    y =
      Number(ctx.keys.has('KeyW') || ctx.keys.has('ArrowUp')) -
      Number(ctx.keys.has('KeyS') || ctx.keys.has('ArrowDown'));
  const ax = p?.axes[0] || 0,
    ay = p?.axes[1] || 0;
  x += Math.abs(ax) > 0.15 ? ax : 0;
  y += Math.abs(ay) > 0.15 ? -ay : 0;
  x = ctx.clamp(x + ctx.touchX, -1, 1);
  y = ctx.clamp(y + ctx.touchY, -1, 1);
  const rollKey = ctx.keys.has('KeyQ') || ctx.keys.has('KeyE');
  if (ctx.touchButtons.takeRoll() || (rollKey && !ctx.rollHeld))
    ctx.rollStart(ctx.keys.has('KeyQ') ? -1 : 1);
  ctx.rollHeld = rollKey;
  if (ctx.stage > 0 && (!ctx.fork || ctx.fork.chosen !== undefined)) {
    if (ctx.core.starts) ctx.badge('DRIVE');
    if (
      ctx.core.tick(
        dt,
        triggerHeld && ctx.roll === 0,
        ctx.player.position.y < 2.8,
        ctx.missiles === 0,
      )
    ) {
      ctx.missiles = 1;
      ctx.missileCd = 0;
      ctx.flightFx.reload(ctx.project(ctx.player.position), 1);
      ctx.chime('reload');
    }
  }
  ctx.brake = ctx.keys.has('KeyC') || !!p?.buttons[3]?.pressed;
  const boostKey =
    ctx.keys.has('ShiftLeft') || ctx.keys.has('ShiftRight') || !!p?.buttons[0]?.pressed;
  if (!boostKey || (ctx.chase && ctx.boost >= 25)) ctx.boostEmpty = false;
  ctx.boosting =
    (ctx.core.active || (ctx.boost > 0 && !ctx.boostEmpty)) &&
    ctx.roll === 0 &&
    boostKey &&
    !ctx.brake;
  ctx.boost = ctx.clamp(
    ctx.boost +
      (ctx.boosting && !ctx.core.active
        ? -(ctx.chase ? 21 : LOOP.boostDrain)
        : ctx.core.boostRecovery + (ctx.chase ? 2 : 0)) *
        dt,
    0,
    100,
  );
  if (ctx.boost <= 0) ctx.boostEmpty = true;
  if (ctx.boosting && !ctx.wasBoosting) {
    ctx.flightFx.activate(ctx.project(ctx.player.position));
    ctx.arcadeAudio.boost();
    ctx.chime('boost');
  }
  ctx.wasBoosting = ctx.boosting;
  if (
    ctx.economy.tick(
      dt,
      ctx.boosting &&
        (ctx.stage > 0 || ctx.trainingStep === 'boost' || ctx.trainingStep === 'roll'),
    )
  ) {
    if (ctx.stage > 0 && (!ctx.fork || ctx.fork.chosen !== undefined)) ctx.core.event('boost');
    if (ctx.stage === 0 && ctx.trainingStep === 'boost') ctx.train('armed');
    ctx.flightFx.charge(ctx.project(ctx.player.position));
    ctx.ring(0xffbd5b);
    ctx.chime('arm');
  }

  let speed = ctx.boosting ? 15 : 11.8;
  const extent = ctx.stage === 0 || (ctx.fork && ctx.fork.chosen === undefined) ? 18 : 24;
  ctx.player.position.x = ctx.clamp(ctx.player.position.x + x * speed * dt, -extent, extent);
  ctx.player.position.y = ctx.clamp(ctx.player.position.y + y * speed * 0.8 * dt, 1.4, 15);
  ctx.nearGround = ctx.player.position.y < 2.8;
  if (ctx.nearGround && !ctx.boosting && ctx.roll === 0) {
    ctx.addBoost(7 * dt);
    ctx.groundTimer += dt;
    if (ctx.groundTimer > 1.8) {
      ctx.groundTimer = 0;
      ctx.flightFx.transfer(ctx.project(ctx.player.position), 'boost', 3);
    }
  } else ctx.groundTimer = 0;
  ctx.player.rotation.z =
    ctx.roll > 0
      ? ctx.rollDir * (1 - ctx.roll / ctx.rollLength) * Math.PI * 2
      : T.MathUtils.lerp(ctx.player.rotation.z % (2 * Math.PI), -x * 0.57, 1 - Math.exp(-dt * 12));
  if (ctx.roll === 0 && Math.abs(ctx.player.rotation.z) > Math.PI)
    ctx.player.rotation.z -= Math.sign(ctx.player.rotation.z) * Math.PI * 2;
  ctx.player.rotation.x = T.MathUtils.lerp(ctx.player.rotation.x, y * 0.22, dt * 7);
  ctx.player.rotation.y = T.MathUtils.lerp(ctx.player.rotation.y, -x * 0.11, dt * 6);
  if (ctx.black) {
    if (ctx.tide.fly(ctx.player.position.y, dt) && !ctx.fork) ctx.arcadeAudio.skim();
    if (ctx.tide.escape) {
      if (ctx.enemies.length || ctx.shots.length) ctx.retireFleet();
      const n = Math.floor(ctx.tide.escape * 5);
      ctx.tide.escape += dt;
      if (Math.floor(ctx.tide.escape * 5) !== n) {
        ctx.fx(
          new T.Vector3(
            (n % 2 ? 1 : -1) * (9 + 5 * ctx.tide.escape),
            6,
            -46 + ctx.tide.escape * 21,
          ),
          25,
          true,
        );
        if (n % 3 === 0) ctx.arcadeAudio.explosion(true);
      }
      if (ctx.tide.escape > 5) ctx.finish(true);
      return;
    }
  } else if (ctx.stage === 1 && (!ctx.fork || ctx.fork.chosen !== undefined)) ctx.runTrain(dt);
  ctx.updateAim(p);
  const candidates = ctx.enemies.filter((e) => e.hp > 0 && e.obj.position.z < -7);
  const aimDistance = (e: Enemy) => {
    const pos = e.obj.position;
    if (e.naval === 'intake' && !ctx.tide.open) return Infinity;
    if (e.guard && e.guard.hp > 0 && !ctx.core.active) return Infinity;
    if (ctx.tide.ready && e.naval && e.naval !== 'mast')
      return Math.abs(
        pos.x - ctx.player.position.x - (pos.z * ctx.aimDirection.x) / ctx.aimDirection.z,
      );
    return new T.Ray(ctx.player.position, ctx.aimDirection).distanceToPoint(pos);
  };
  ctx.lock = candidates
    .filter((e) => aimDistance(e) < (e.kind === 2 ? 10 : 4))
    .sort((a, b) => aimDistance(a) - aimDistance(b))[0];
  if (ctx.lock?.naval && ctx.aimSource === 'forward' && aimDistance(ctx.lock) < 4)
    ctx.aimPoint.copy(ctx.lock.obj.position);
  if (ctx.lock && !ctx.previousLock) ctx.arcadeAudio.lock();
  ctx.previousLock = ctx.lock;
  if (ctx.stage === 0) {
    if (ctx.trainingStep === 'aim') {
      ctx.trainingLock = ctx.lock ? ctx.trainingLock + dt : 0;
      if (ctx.trainingLock > 0.35) ctx.train('lock');
    }
    if (ctx.trainingSpawn > 0) {
      ctx.trainingSpawn -= dt;
      if (ctx.trainingSpawn <= 0) ctx.spawnEnemy(-7, 9, -60);
    }
  }
  const missileTap = ctx.touchButtons.takeMissile();
  if (!ctx.fork || ctx.fork.chosen !== undefined) {
    ctx.sendReturn();
    if (triggerHeld) ctx.shoot();
    if (
      missileTap ||
      ctx.keys.has('KeyF') ||
      ctx.mouseMissile ||
      p?.buttons[6]?.pressed ||
      p?.buttons[1]?.pressed
    )
      ctx.shoot(true);
  } else ctx.touchButtons.clearFire();

  if (ctx.stage > 0 && !(ctx.fork && ctx.fork.chosen === undefined) && !ctx.chase) {
    ctx.combatDirector(dt);
    if (ctx.black) ctx.fleetTick(dt);
    else {
      if (ctx.rival.due(ctx.stage, ctx.elapsed) && !ctx.ace.jet.parent) ctx.deployRook();
      if (ctx.stage === 1) {
        ctx.firstPass();
        if (ctx.pursuit.time >= finishAt && !ctx.fork && !ctx.enemies.some((e) => e.hp > 0)) {
          ctx.award(1000);
          ctx.chooseUpgrade();
          return;
        }
      } else if (ctx.stage < 3) {
        ctx.spawnCd -= dt;
        const live = ctx.enemies.filter((e) => e.hp > 0).length;
        if (
          !ctx.mission.practice &&
          ctx.rival.sector === 2 &&
          (ctx.rival.escaped || !ctx.rival.hull)
        ) {
          ctx.mission.practice = true;
          if (!ctx.core.ramCount) {
            ctx.callTimer = 0;
            ctx.$('callout').style.opacity = '0';
            ctx.core.gain(30);
            ctx.spawnEnemy(
              ctx.clamp(ctx.player.position.x + (ctx.player.position.x > 0 ? -6 : 6), -16, 16),
              ctx.clamp(ctx.player.position.y, 4, 12),
              -96,
            );
            const drone = ctx.enemies[ctx.enemies.length - 1];
            drone.practice = true;
            drone.shot = Infinity;
            drone.tag.classList.add('practice');
            ctx.spawnCd = 3.4;
          }
        }
        if (ctx.elapsed >= 41 && !ctx.fork && ctx.enemies.filter((e) => e.hp > 0).length === 0) {
          ctx.award(1000);
          ctx.chooseUpgrade();
          return;
        }
      } else {
        if (!ctx.lastStageBoss && ctx.elapsed > 2) {
          ctx.lastStageBoss = true;
          ctx.spawnEnemy(0, 8, -155, 2);
          ctx.announce('IRON WARDEN INBOUND');
        }
        ctx.spawnCd -= dt;
        const warden = ctx.enemies.find((e) => e.kind === 2 && e.hp > 0);
        if (
          warden &&
          ctx.bossPhase < 4 &&
          ctx.spawnCd <= 0 &&
          relayWindow(warden.age, ctx.sweep.next, ctx.sweep.charging, ctx.sweep.firing)
        ) {
          ctx.spawnEnemy(
            warden.obj.position.x + (warden.obj.position.x > 0 ? -6 : 6),
            warden.obj.position.y,
            -55,
            1,
          );
          const pod = ctx.enemies[ctx.enemies.length - 1];
          pod.linked = true;
          pod.shot = Infinity;
          pod.tag.classList.add('linked');
          if (ctx.laserCue.hidden)
            ctx.announce(ctx.core.canRam(2) ? 'RAM THE RELAY' : 'SHOOT THE RELAY');
          ctx.spawnCd = 4.6;
        }
      }
    }
  }
  for (const e of ctx.enemies) {
    if (e.hp <= 0) continue;
    if (ctx.bossDefeatTimer >= 0) break;
    if (e.flash) {
      e.flash = Math.max(0, e.flash - dt);
      if (e.flash === 0) ctx.restoreEnemy(e);
    }
    e.age += dt;
    let ep = e.obj.position;
    if (e.naval) {
      e.tag.style.setProperty('--health', (100 * e.hp) / e.max + '%');
      e.tag.classList.toggle('sealed', e.naval === 'intake' && !ctx.tide.open);
      if (
        e.naval !== 'intake' &&
        (e.shot -= dt) <= 0 &&
        ctx.laserCue.hidden &&
        ctx.tide.next - ctx.elapsed > 3
      ) {
        ctx.enemyFire(e);
        e.shot = ctx.stage === 3 ? 3.6 : 3;
      }
      continue;
    }
    if (e.role) {
      ctx.attackRun(e, dt);
    } else if (e.obj === ctx.ace.jet) {
      ctx.flyRook(e);
      continue;
    }
    if (e.obj === ctx.convoy.heart) {
      e.tag.style.setProperty('--health', (100 * e.hp) / e.max + '%');
      continue;
    }
    if (e.role) {
    } else if (e.battery !== undefined) {
      ctx.batteryFire(e);
      continue;
    } else if (e.linked) {
      ep.z += 43 * dt;
      e.obj.rotation.z = 0.3 * Math.sin(e.age * 5);
    } else if (e.practice) {
      ep.z += 25 * dt;
      e.obj.rotation.z = 0.15 * Math.sin(e.age * 4);
      e.tag.textContent = ctx.core.canRam(0) && ctx.roll === 0 ? 'RAM' : 'EVADE';
    } else if (ctx.chase && e.chaseGate !== undefined) {
      ep.z = ctx.chase.distance - GATES[e.chaseGate] + 22;
      ep.x = e.baseX + 0.45 * Math.sin(e.age * 4);
      ep.y = e.baseY;
      e.obj.rotation.z = 0.2 * Math.cos(e.age * 4);
    } else if (e.escort) ctx.escortFlight(e, dt);
    else if (ctx.stage === 0) {
      ep.z = -62;
      ep.x = e.baseX + Math.sin(e.age * 0.75 + e.phase) * 0.8;
      ep.y = e.baseY + Math.sin(e.age * 0.6) * 0.3;
      e.obj.rotation.z = Math.sin(e.age) * 0.12;
    } else if (e.kind === 2) {
      ep.z = Math.min(-58, ep.z + 19 * dt);
      ep.x = Math.sin(e.age * 0.8) * 9;
      ep.y = 8 + Math.sin(e.age * 0.5) * 3;
      ctx.laserAttack(e);
    } else {
      ep.z += (ctx.chase ? 24 + (ctx.throttle - 40) * 0.24 : 28 + (ctx.throttle - 30) * 0.48) * dt;
      const turn = e.age * 1.1 + e.phase;
      const dive = T.MathUtils.smoothstep(ep.z, -135, -62);
      const flank = e.baseX >= 0 ? 1 : -1;
      ep.x = ctx.clamp(
        e.baseX + Math.sin(turn) * 2.1 + flank * (1 - dive) * (e.kind ? 3 : 7),
        -21,
        21,
      );
      ep.y = e.baseY + Math.sin(e.age * 0.9 + e.phase) * 0.8 + (1 - dive) * (e.kind ? 3 : 7);
      e.obj.rotation.z = 0.36 * Math.cos(turn) - flank * Math.sin(dive * Math.PI) * 0.52;
      e.obj.rotation.x = -0.19 * Math.sin(dive * Math.PI);
      e.obj.rotation.y = Math.PI + Math.cos(turn) * 0.12 - flank * Math.sin(dive * Math.PI) * 0.2;
    }
    if (!e.role) e.shot -= dt;
    if (
      !e.role &&
      ctx.stage > 0 &&
      e.shot < 0 &&
      ep.z > -100 &&
      !(e.kind === 2 && (ctx.sweep.charging || ctx.sweep.firing))
    ) {
      ctx.enemyFire(e);
      e.shot = e.kind === 2 ? 1.7 : ctx.rnd(2.1, 3.7);
    }
    if (ep.z > -4 && ep.z < 9 && !e.near) {
      e.near = true;
      const dist = Math.hypot(ep.x - ctx.player.position.x, ep.y - ctx.player.position.y);
      if (
        ctx.stage > 0 &&
        ramContact(
          ctx.core,
          e.linked ? 2 : e.kind,
          ep.x - ctx.player.position.x,
          ep.y - ctx.player.position.y,
          ctx.player.rotation.z,
          ctx.roll > 0,
        )
      ) {
        const blast = ctx.core.shield >= 75 || ctx.core.active;
        ctx.core.ram(e.linked ? 2 : e.kind);
        ctx.badge('RAM');
        ctx.addBoost(20, true);
        ctx.hitFreeze = 0.045;
        ctx.cameraJuice.impact(0, -1, 0.72);
        ctx.arcadeAudio.ram();
        ctx.ring(0x42ffdb);
        ctx.bursts.shockwave(ep, true, ctx.core.active ? 0xffbf35 : 0x36ffef);
        ctx.hurt(e, e.hp, 'ram');
        if (e.linked) {
          const boss = ctx.enemies.find((other) => other.kind === 2 && other.hp > 0);
          if (boss) {
            boss.shot += 1.4;
            ctx.hurt(boss, 18, 'ram');
            if (boss.hp > 0) ctx.announce('WARDEN STAGGERED');
          }
        }
        if (blast)
          for (const other of ctx.enemies)
            if (other.hp > 0 && other.obj.position.distanceToSquared(ep) < 196)
              ctx.hurt(other, 3, 'ram');
        continue;
      } else if (dist < 2.3) {
        ctx.hitPlayer(16);
      } else if (dist < 5.5) ctx.nearMiss(ctx.boosting);
    }
    if (ep.z > 17) {
      if (e.formation !== undefined) {
        const f = ctx.formations.get(e.formation);
        if (f) f.escaped = true;
      }
      e.hp = 0;
      e.tag.remove();
      ctx.removeEnemy(e.obj);
    }
  }
  for (let i = ctx.shots.length - 1; i >= 0; i--) {
    const s = ctx.shots[i];
    if (ctx.bossDefeatTimer >= 0) {
      ctx.releaseShot(s.obj);
      ctx.shots.splice(i, 1);
      continue;
    }
    if (!s.scaled && s.hostile) {
      s.v.multiplyScalar(ctx.director.mode.speed);
      s.scaled = true;
    }
    s.life -= dt;
    const start = ctx.shotStart.copy(s.obj.position);
    if (s.returned && s.target && s.target.hp > 0)
      s.v.copy(s.target.obj.position).sub(start).normalize().multiplyScalar(138);
    if (s.skip && s.target && s.target.hp > 0) {
      const t = Math.min(1, (4 - s.life) / 0.48),
        end = s.target.obj.position;
      s.obj.position.lerpVectors(s.skip, end, t);
      s.obj.position.y = 0.18 + (t < 0.5 ? s.skip.y * (1 - t * 2) : end.y * (2 * t - 1) ** 1.35);
      if (t >= 0.5 && !s.near) {
        s.near = true;
        ctx.fleet.splash.position.copy(s.obj.position);
        ctx.fleet.spray = 0.35;
        ctx.arcadeAudio.skipCrack();
        ctx.bursts.shockwave(s.obj.position, false, 0x6afaff);
      }
      s.v.copy(s.obj.position).sub(start).normalize().multiplyScalar(158);
      ctx.aftermath.exhaust(s.obj.position, s.v);
    } else {
      if (s.missile && s.target && s.target.hp > 0) {
        s.v.lerp(
          ctx.shotTarget
            .copy(s.target.obj.position)
            .sub(s.obj.position)
            .normalize()
            .multiplyScalar(s.reflected ? 115 : 245),
          Math.min(1, dt * 22),
        );
        ctx.aftermath.exhaust(s.obj.position, s.v);
      }
      s.obj.position.addScaledVector(s.v, dt);
    }
    ctx.shotLine.set(start, s.obj.position);
    const d = ctx.shotDistance;
    if (s.hostile) {
      const distance = d(ctx.player.position);
      if (ctx.roll > 0 && distance < 2.8) {
        ctx.perfectRoll(true);
        s.hostile = false;
        s.reflected = true;
        s.near = true;
        s.mode = 'deflect';
        s.damage = 5;
        s.life = 2.5;
        s.obj.material = ctx.cyan;
        const target = ctx.enemies
          .filter((e) => e.hp > 0 && e.obj.position.z < -6)
          .sort(
            (a, b) =>
              a.obj.position.distanceTo(ctx.player.position) -
              b.obj.position.distanceTo(ctx.player.position),
          )[0];
        s.v.copy(
          target
            ? target.obj.position.clone().sub(s.obj.position).normalize().multiplyScalar(120)
            : new T.Vector3(0, 0, -120),
        );
        s.missile = !!target;
        s.target = target;
      } else if (distance < 1.6) {
        ctx.hitPlayer(s.damage, true, s.obj.position);
        s.life = 0;
      } else if (!s.near && distance < 3.4 && start.z < 0 && s.obj.position.z >= 0) {
        s.near = true;
        ctx.nearMiss(ctx.boosting);
        if (ctx.bank.catchRound(distance, ctx.roll > 0)) {
          ctx.catchArt.collect(ctx.shotClosest, ctx.bank.count - 1);
          ctx.arcadeAudio.catchRound(ctx.bank.count);
          s.life = 0;
        }
      }
    } else {
      for (const e of ctx.enemies) {
        if (
          e.hp > 0 &&
          (!s.skip || s.target === e) &&
          !s.pierced?.has(e) &&
          (d(e.obj.position) <
            (e.naval && e.kind === 2 ? 5 : e.kind === 2 ? 7 : e.kind === 1 ? 2.9 : 2.1) ||
            (e.naval && ctx.deckHit(e, d)))
        ) {
          if (s.returned) {
            ctx.bank.hits++;
            ctx.badge('RETURN');
          }
          const doubled = !!s.skip;
          if (s.skip) {
            if (e.naval !== 'intake' || ctx.tide.open) {
              ctx.tide.skips++;
              ctx.announce('SKIP STRIKE   ×2');
              ctx.arcadeAudio.battery();
            }
            s.skip = undefined;
          }
          ctx.hurt(e, s.damage, s.mode);
          if (doubled) s.damage *= 0.5;
          if (s.pierced) {
            s.pierced.add(e);
            if (e === s.target) s.target = undefined;
            continue;
          }
          s.life = 0;
          break;
        }
      }
    }
    if (s.life <= 0) {
      ctx.releaseShot(s.obj);
      ctx.shots.splice(i, 1);
    }
  }
  ctx.enemies = ctx.enemies.filter((e) => e.hp > 0);
}
export function sceneryImpl(ctx: RuntimeDeps, dt: number): void {
  for (const m of ctx.speedLines) {
    m.visible = ctx.state === 'play' && (ctx.boosting || (!!ctx.chase && ctx.throttle > 65));
    m.position.z += dt * (ctx.chase ? ctx.throttle * 2.65 : 110);
    if (m.position.z > 13) {
      m.position.z = -150;
      m.position.x = ctx.rnd(-24, 24);
      m.position.y = ctx.rnd(0, 23);
    }
  }
  ctx.throttle = T.MathUtils.damp(
    ctx.throttle,
    ctx.chase
      ? desiredSpeed(ctx.boosting, ctx.core.active, ctx.brake, ctx.chase.kick, ctx.chase.stall)
      : ctx.brake
        ? 16
        : ctx.boosting
          ? 55
          : 30,
    ctx.brake ? 10 : ctx.chase ? 4.6 : 7,
    dt,
  );
  const normalSpeed = ctx.state === 'play' ? ctx.throttle : 12;
  const approach =
    ctx.state === 'play' &&
    ctx.fork &&
    ctx.fork.chosen === undefined &&
    ctx.fork.group.position.z > -45 &&
    containingGate(ctx.player.position.x, ctx.player.position.y) === undefined;
  const speed = approach ? Math.min(normalSpeed, 16) : normalSpeed;
  ctx.worldSpeed = speed;
  if (ctx.chase) {
    ctx.chaseScenery(dt, speed);
  } else if (ctx.black) ctx.fleetView(dt, speed);
  else ctx.canyon.advance(dt, speed);
  if (ctx.state === 'play' && ctx.stage > 0 && ctx.bossDefeatTimer < 0) {
    const kind = ctx.forge.tick(
      dt,
      speed,
      ctx.player.position.x,
      ctx.player.position.y,
      ctx.boosting,
    );
    if (kind) {
      ctx.forgeFlash = 0.26;
      ctx.arcadeAudio.capture(kind);
      ctx.ring(kind === 1 ? 0x42f5ff : 0xffa335);
      ctx.announce('ROLL TO FORGE');
    }
  }
  terrainScroll.value = (terrainScroll.value + dt * speed) % 57600;
  if (
    !ctx.black &&
    ctx.state === 'play' &&
    ctx.stage > 0 &&
    !ctx.fork &&
    (!ctx.chase ||
      (ctx.chase.distance > 950 * COURSE_SCALE && ctx.chase.distance < 3500 * COURSE_SCALE))
  ) {
    ctx.wallTimer = Math.max(0, ctx.wallTimer - dt);
    const x = ctx.player.position.x,
      side = Math.sign(x);
    if (Math.abs(x) > 16) {
      const span = ctx.core.active ? 5.4 : 4.1;
      const tipY = ctx.player.position.y + side * span * Math.sin(ctx.player.rotation.z);
      const boundary = wallLimit(terrainScroll.value + 1, Math.max(0, tipY), side);
      if ((x + side * span - boundary) * side >= 0) {
        ctx.player.position.x = boundary - side * (span + 0.7);
        if (ctx.wallTimer <= 0) {
          ctx.wallTimer = 0.9;
          ctx.hitPlayer(14, false);
          ctx.cameraJuice.impact(-side, 0.1, 0.38);
          ctx.fx(ctx.player.position, 8);
        }
      }
    }
  }
  if (ctx.state === 'play') {
    ctx.updateFork(dt, speed);
    if (!ctx.black && !ctx.fork && ctx.stage > 0 && ctx.bossDefeatTimer < 0 && !ctx.chase)
      for (const o of ctx.obstacles) {
        const z = o.strip.position.z + o.z;
        if (!o.passed && z >= -2.8 && z < 5) {
          o.passed = true;
          const lateral = Math.abs(ctx.player.position.x - o.x);
          if (ctx.boosting && lateral < 11 && ctx.player.position.y < o.top + 7)
            ctx.arcadeAudio.flyby();
          if (lateral < o.radius && ctx.player.position.y < o.top + 0.7) {
            ctx.hitPlayer(22, false);
          } else if (lateral < o.radius + 2.2 && ctx.player.position.y < o.top + 2.2) {
            ctx.nearMiss(ctx.boosting);
          }
        }
      }
  }
  if (ctx.state === 'menu') {
    ctx.idleLinkage.update(dt, 0, 0, 0, 0.25, false, 2);
    ctx.hangarFighter.rotation.y = -0.51 + 0.21 * Math.sin(ctx.clock * 0.42);
    ctx.hangarFighter.rotation.z = -0.15 + Math.sin(ctx.clock * 0.8) * 0.06;
    ctx.hangarFighter.position.y = 7 + Math.sin(ctx.clock * 1.2) * 0.6;
  }
}
export function visualImpl(ctx: RuntimeDeps, dt: number): void {
  ctx.catchArt.update(dt, ctx.bank.count, ctx.clock);
  const live = ctx.state === 'play' && ctx.core.active;
  ctx.driveRig.step(dt, live, ctx.muzzleTime > 0);
  if (live !== ctx.driveSound && ctx.state === 'play') {
    ctx.driveSound = ctx.arcadeAudio.overdrive = live;
    ctx.arcadeAudio.surge(live);
    if (live) {
      ctx.announce('OVERDRIVE');
      ctx.ring(0xffde76);
      ctx.rollCooldown = Math.min(ctx.rollCooldown, 0.5);
      ctx.missileCd = 0;
    }
  }
  ctx.shieldRig.update(ctx.core, ctx.boosting, dt, ctx.roll > 0 || ctx.stage === 0);
  const power = live
    ? 1
    : ctx.clamp((ctx.throttle - (ctx.chase ? 30 : 16)) / (ctx.chase ? 57 : 39), 0, 1);
  ctx.linkage.update(
    dt,
    ctx.player.rotation.x,
    ctx.player.rotation.y,
    Math.sin(ctx.player.rotation.z),
    power,
    ctx.brake || (ctx.throttle > 34 && !ctx.boosting),
    live ? Math.max(2, ctx.missiles) : ctx.missiles,
    ctx.muzzleTime > 0,
  );
  ctx.engines.update(dt, power, live);
  skyTime.value += dt;
  ctx.foundry.update(dt, skyTime.value);
  if (ctx.state === 'play' && ctx.hitFreeze <= 0) {
    const step = dt * (ctx.slowTime > 0 ? 0.45 : 1);
    ctx.wreckage.update(step, ctx.worldSpeed, terrainScroll.value, ctx.secondary);
    ctx.fires.update(step, ctx.worldSpeed);
  }
  ctx.aftermath.update(dt, ctx.worldSpeed, ctx.player, ctx.hp, ctx.muzzleTime);
  if (!ctx.black && !ctx.chase && ctx.state === 'play')
    ctx.wake.update(
      dt,
      ctx.worldSpeed,
      terrainScroll.value,
      skyTime.value,
      ctx.engines.load,
      ctx.roll > 0,
    );

  ctx.forgeFlash = Math.max(0, ctx.forgeFlash - dt);
  ctx.rig.update(
    dt,
    ctx.boosting,
    ctx.forge.stored,
    ctx.forge.loaded,
    ctx.missiles,
    ctx.forgeFlash,
    ctx.forge.wakes,
  );

  ctx.muzzleTime = Math.max(0, ctx.muzzleTime - dt);
  for (const light of ctx.muzzleLights) {
    light.visible = ctx.muzzleTime > 0 && ctx.state === 'play';
    light.material.color.setHex(live ? 0xffc753 : 0x87eeff);
    light.scale.set((3.9 * ctx.muzzleTime) / 0.055, (1.72 * ctx.muzzleTime) / 0.055, 1);
  }
  ctx.bursts.update(dt);
  ctx.projectiles.update(ctx.shots, live);
  ctx.shimmer.update(dt);
  animateSurfaces(ctx.player, Math.sin(ctx.player.rotation.z), ctx.player.rotation.x, dt);
  ctx.routePalette.lerp(ctx.routeTarget, Math.min(1, dt * 1.2));
  (ctx.scene.background as T.Color).copy(ctx.routePalette);
  (ctx.scene.fog as T.FogExp2).color.copy(ctx.black ? ctx.seaFog : ctx.routePalette);
  if (ctx.state === 'play')
    ctx.flightTrails.update(
      ctx.player,
      dt,
      ctx.worldSpeed,
      ctx.boosting,
      ctx.player.rotation.z,
      ctx.roll > 0,
    );
  else ctx.flightTrails.reset();
  for (const g of ctx.jetGlows) {
    const size = ctx.boosting ? 1.23 : 0.78;
    g.scale.set(size, size, 1);
    g.material.opacity = ctx.boosting ? 0.5 : 0.23;
  }
  for (const f of ctx.worldFlares) {
    if (f.life <= 0) continue;
    f.life -= dt;
    const t = Math.max(0, f.life / f.max);
    f.obj.material.opacity = t * t * 0.7;
    f.obj.scale.setScalar(f.size * (1 + (1 - t) * 0.6));
    if (f.life <= 0) f.obj.visible = false;
  }
  ctx.reloadRing.position.copy(ctx.player.position);
  ctx.reloadRing.position.z += 1.3;
  ctx.reloadRing.visible = ctx.state === 'play' && ctx.economy.progress > 0;
  ctx.reloadRing.rotation.z += dt * 1.7;
  ctx.reloadRing.scale.setScalar(1 + 0.08 * Math.sin(ctx.clock * 7));
  (ctx.reloadRing.material as T.MeshBasicMaterial).opacity = ctx.economy.armed
    ? 0.8 + 0.18 * Math.sin(ctx.clock * 7)
    : ctx.economy.progress * 0.25;

  ctx.ringTime = Math.max(0, ctx.ringTime - dt);
  ctx.rewardRing.position.copy(ctx.player.position);
  ctx.rewardRing.visible = ctx.state === 'play' && ctx.ringTime > 0;
  ctx.rewardRing.scale.setScalar(0.6 + (1 - ctx.ringTime / 0.62) * 3.2);
  (ctx.rewardRing.material as T.MeshBasicMaterial).opacity = (ctx.ringTime / 0.62) * 0.8;

  if (ctx.callTimer > 0) {
    ctx.callTimer -= dt;
    if (ctx.callTimer <= 0) ctx.$('callout').style.opacity = '0';
  }
  const trainView =
    !ctx.black && ctx.stage === 1 && ctx.state === 'play'
      ? T.MathUtils.smoothstep(ctx.elapsed, 0, 2) *
        (1 - T.MathUtils.smoothstep(ctx.pursuit.time, 46, 49))
      : 0;
  const portrait = ctx.clamp((1.25 - ctx.camera.aspect) / 0.65, 0, 1);
  const target =
    ctx.state === 'menu'
      ? new T.Vector3(0, 9, 18)
      : new T.Vector3(
          T.MathUtils.lerp(
            ctx.player.position.x * (0.55 + 0.33 * portrait),
            ctx.clamp(ctx.player.position.x * 1.11, -19, 19),
            trainView,
          ),
          6.65 + ctx.player.position.y * 0.76 + portrait * 2 + trainView * 0.88,
          18.6 + portrait * 12.4 + trainView * 1.4,
        );
  ctx.cameraJuice.follow(ctx.camera, target, dt);
  ctx.shake = Math.max(0, ctx.shake - dt * 2.6);
  if (ctx.shake > 0) {
    ctx.camera.position.x += ctx.rnd(-ctx.shake, ctx.shake);
    ctx.camera.position.y += ctx.rnd(-ctx.shake, ctx.shake);
  }
  ctx.camera.lookAt(
    ctx.state === 'menu'
      ? new T.Vector3(0, 8, -40)
      : new T.Vector3(
          ctx.player.position.x *
            T.MathUtils.lerp(0.22 + 0.46 * portrait, 0.59 + 0.17 * portrait, trainView),
          8.95 -
            2.25 * trainView +
            ctx.player.position.y * 0.37 -
            Math.max(0, 5 - ctx.player.position.y) * (ctx.black ? 0.52 : 1.68),
          -43,
        ),
  );
  ctx.cameraJuice.update(
    ctx.camera,
    ctx.state === 'play' ? ctx.player.rotation.z : 0,
    ctx.roll > 0,
    dt,
  );
  if (ctx.state === 'play') {
    const buffet = 0.043 * ctx.engines.load + 0.019 * Math.abs(Math.sin(ctx.player.rotation.z));
    ctx.camera.position.y += buffet * (Math.sin(ctx.clock * 101) + 0.37 * Math.sin(ctx.clock * 57));
    ctx.camera.position.x += buffet * 0.63 * Math.sin(ctx.clock * 86);
  }
  ctx.camera.fov = T.MathUtils.lerp(
    ctx.camera.fov,
    ctx.state === 'play'
      ? ctx.chase
        ? ctx.clamp(60 + (ctx.throttle - 40) * 0.43, 56, 86)
        : (live ? 70 : 61) + (ctx.throttle - 30) * (live ? 0.36 : 0.52)
      : 61,
    dt * 6,
  );
  ctx.camera.updateProjectionMatrix();
  ctx.camera.updateMatrixWorld();
  ctx.twilight.update(ctx.camera, ctx.routePalette);
  if (ctx.chase && ctx.state === 'play') ctx.chaseLabels();
  if (ctx.state === 'play') ctx.engines.project(ctx.camera);
  ctx.lighting.setHeat(ctx.engines.jets, ctx.state === 'play' ? ctx.engines.load : 0);
  const a = ctx.project(ctx.aimPoint);
  const c = ctx.project(ctx.player.position.clone().add(new T.Vector3(0, 0, -75)));
  const right = ctx.project(ctx.player.position.clone().add(new T.Vector3(12, 0, -75))),
    top = ctx.project(ctx.player.position.clone().add(new T.Vector3(0, 8, -75)));
  const env = ctx.$('aimEnvelope');
  env.style.left = c.x + 'px';
  env.style.top = c.y + 'px';
  env.style.width = Math.max(20, Math.abs(right.x - c.x) * 2) + 'px';
  env.style.height = Math.max(20, Math.abs(top.y - c.y) * 2) + 'px';
  env.classList.toggle('at-limit', ctx.aimLimited);
  ctx.$('reticle').style.left = a.x + 'px';
  ctx.$('reticle').style.top = a.y + 'px';
  ctx.$('reticle').classList.toggle('locked', !!ctx.lock);
  ctx.$('reticle').classList.toggle('limited', ctx.aimLimited);
  const skipping =
    ctx.black &&
    ctx.tide.ready &&
    !!ctx.lock?.naval &&
    ctx.lock.naval !== 'mast' &&
    (ctx.lock.naval !== 'intake' || ctx.tide.open);
  ctx.$('reticle').classList.toggle('skipping', skipping);
  ctx.$('lockText').textContent =
    ctx.lock && ctx.lock.hp > 0
      ? (skipping
          ? 'SKIP ×2'
          : ctx.lock.naval
            ? ctx.lock.naval.toUpperCase()
            : ctx.lock.kind === 2
              ? 'WARDEN'
              : ctx.lock.obj === ctx.ace.jet
                ? 'ROOK'
                : ctx.lock.battery !== undefined
                  ? 'GUN'
                  : ctx.lock.obj === ctx.convoy.heart
                    ? 'CORE'
                    : ctx.lock.linked
                      ? 'RELAY'
                      : 'LOCK') +
        '  ' +
        Math.ceil(ctx.lock.hp) +
        ' HP'
      : '';
  for (const e of ctx.enemies) {
    const q = ctx.project(e.obj.position);
    e.tag.style.display = q.visible ? 'block' : 'none';
    e.tag.style.left = q.x + 'px';
    e.tag.style.top = q.y + 'px';
    e.tag.classList.toggle('selected', e === ctx.lock);
    if (
      e.elite ||
      e.naval ||
      e.battery !== undefined ||
      e.obj === ctx.convoy.heart ||
      e.obj === ctx.ace.jet
    )
      continue;
    e.tag.classList.toggle(
      'ram-ready',
      ctx.stage > 0 &&
        ctx.roll <= 0 &&
        e.kind < 2 &&
        ctx.core.canRam(e.linked ? 2 : e.kind) &&
        e.obj.position.z > -55,
    );
    e.tag.classList.toggle(
      'ram-risk',
      ctx.stage > 0 &&
        ctx.roll <= 0 &&
        e.kind < 2 &&
        !ctx.core.canRam(e.linked ? 2 : e.kind) &&
        e.obj.position.z > -55,
    );
  }
  if (ctx.state === 'play') {
    ctx.$('touch').classList.toggle('cannon-off', ctx.stage === 0 && ctx.trainingStep !== 'cannon');
    ctx.$('touch').classList.toggle('rolling', ctx.roll > 0);
    ctx.aceHud(dt);
    ctx.visualFork();
    ctx.flightFx.draw(dt, {
      training: ctx.stage === 0,
      core: ctx.core,
      rollCooldown: ctx.rollCooldown,
      missileCd: ctx.missileCd,
      boost: ctx.boost,
      charge: ctx.economy.progress,
      missiles: ctx.missiles,
      capacity: ctx.maxMissiles,
      health: ctx.hp,
      boosting: ctx.boosting,
      rolling: ctx.roll > 0,
      armed: ctx.economy.armed,
      rollReady: ctx.rollCooldown === 0,
      plane: ctx.project(ctx.player.position),
      aim: a,
      clock: ctx.clock,
      touch: matchMedia('(pointer:coarse)').matches,
    });
    const target = ctx.bank.count ? ctx.returnTarget() : undefined;
    const control = ctx.usingPad ? 'LB / RB' : ctx.handheld ? 'TAP ROLL' : 'Q / E';
    const canReturn = ctx.bank.count > 0 && !!target && ctx.rollCooldown === 0 && !target.practice;
    ctx.$('touch').classList.toggle('return-ready', canReturn);
    if (ctx.stage > 0 && ctx.bossDefeatTimer < 0 && (!ctx.fork || ctx.fork.chosen !== undefined))
      ctx.catchArt.draw(
        ctx.bank,
        ctx.shots,
        target?.obj.position,
        ctx.rollCooldown === 0,
        ctx.camera,
        ctx.clock,
        control,
        ctx.stage === 1,
        ctx.callTimer > 0 ||
          !ctx.laserCue.hidden ||
          ctx.enemies.some((e) => e.practice && e.hp > 0),
      );
  }
}
