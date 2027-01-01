import { eligible } from './crossfire';
import { wallLimit } from './canyon-profile';
import { terrainScroll } from './surfaces';
import * as T from 'three';
import { updateDamageParts } from './assets';
import { trainingCanDamage } from './tutorial';
import { LOOP, type Action } from './combat';
import type { RuntimeContext, Enemy } from './main';
type RuntimeDeps = Pick<
  RuntimeContext,
  | '$'
  | 'ace'
  | 'addBoost'
  | 'aftermath'
  | 'aimDirection'
  | 'aimPoint'
  | 'aimSource'
  | 'announce'
  | 'arcadeAudio'
  | 'award'
  | 'badge'
  | 'bank'
  | 'barrelSide'
  | 'beep'
  | 'bestCombo'
  | 'black'
  | 'boost'
  | 'boosting'
  | 'bossDefeatTimer'
  | 'bossPhase'
  | 'bulletGeo'
  | 'bursts'
  | 'camera'
  | 'cameraJuice'
  | 'catchArt'
  | 'chain'
  | 'chase'
  | 'chime'
  | 'clamp'
  | 'clearLaser'
  | 'combo'
  | 'comboTimer'
  | 'convoy'
  | 'core'
  | 'cyan'
  | 'damage'
  | 'deltaTarget'
  | 'director'
  | 'driveRig'
  | 'economy'
  | 'elapsed'
  | 'enemies'
  | 'fireCd'
  | 'fireInterval'
  | 'fires'
  | 'flareWorld'
  | 'flashEnemy'
  | 'flightFx'
  | 'forge'
  | 'forgeFlash'
  | 'fork'
  | 'formations'
  | 'fx'
  | 'glow'
  | 'goldShot'
  | 'hitFreeze'
  | 'hitWhite'
  | 'hostileGeo'
  | 'hp'
  | 'hurt'
  | 'kills'
  | 'laserCue'
  | 'launchWarhead'
  | 'leaveRook'
  | 'linkage'
  | 'lock'
  | 'loopCount'
  | 'maxMissiles'
  | 'missileCd'
  | 'missileDamage'
  | 'missileGeo'
  | 'missiles'
  | 'muzzleLights'
  | 'muzzleTime'
  | 'navalKill'
  | 'nearLock'
  | 'obstacles'
  | 'perfectRoll'
  | 'perfectTimer'
  | 'player'
  | 'project'
  | 'projectedTarget'
  | 'pursuit'
  | 'radioTime'
  | 'red'
  | 'removeEnemy'
  | 'repairOnKill'
  | 'restoreEnemy'
  | 'returnTarget'
  | 'rewardRing'
  | 'ring'
  | 'ringTime'
  | 'rival'
  | 'rnd'
  | 'roll'
  | 'rollCooldown'
  | 'rollDir'
  | 'rollLength'
  | 'shake'
  | 'shimmer'
  | 'shotMesh'
  | 'shots'
  | 'slowTime'
  | 'spread'
  | 'stage'
  | 'state'
  | 'stunt'
  | 'tide'
  | 'touchButtons'
  | 'train'
  | 'trainingStep'
  | 'transmit'
  | 'wakeHint'
  | 'wreckage'
>;

export function returnTargetImpl(ctx: RuntimeDeps): Enemy | undefined {
  let best: Enemy | undefined,
    closest = -1;
  for (const e of ctx.enemies) {
    if (e.hp <= 0 || (e.naval === 'intake' && !ctx.tide.open)) continue;
    const pos = e.obj.position,
      d = ctx.deltaTarget.copy(pos).sub(ctx.player.position);
    const cosine = d.dot(ctx.aimDirection) / Math.max(0.001, d.length());
    if (!eligible(d.x, d.y, d.z, cosine, e === ctx.lock)) continue;
    ctx.projectedTarget.copy(pos).project(ctx.camera);
    if (Math.abs(ctx.projectedTarget.x) > 0.98 || Math.abs(ctx.projectedTarget.y) > 0.98) continue;
    if (e !== ctx.lock && cosine <= closest) continue;
    let blocked = false;
    for (const o of ctx.obstacles) {
      if (ctx.black) break;
      const z = o.strip.position.z + o.z;
      if (z >= 0 || z <= d.z) continue;
      const u = z / d.z;
      if (
        Math.abs(ctx.player.position.x + u * d.x - o.x) < o.radius &&
        ctx.player.position.y + u * d.y < o.top
      ) {
        blocked = true;
        break;
      }
    }
    // The central flight corridor is open. Check the cliff profile near its edges.
    if (Math.max(Math.abs(pos.x), Math.abs(ctx.player.position.x)) > 19) {
      for (let z = 4; z < -d.z && !blocked; z += 4) {
        const u = z / -d.z,
          x = ctx.player.position.x + d.x * u,
          y = ctx.player.position.y + d.y * u;
        if (
          Math.abs(x) > 19 &&
          (wallLimit(terrainScroll.value + z, y, Math.sign(x)) - x) * Math.sign(x) < 0
        )
          blocked = true;
      }
    }
    if (blocked) continue;
    if (e === ctx.lock) return e;
    best = e;
    closest = cosine;
  }
  return best;
}
export function sendReturnImpl(ctx: RuntimeDeps): void {
  if (!ctx.bank.due) return;
  const enemy = ctx.returnTarget(),
    i = ctx.bank.take(!!enemy);
  if (i < 0 || !enemy) return;
  const p = ctx.catchArt.muzzle(i),
    obj = ctx.shotMesh(ctx.bulletGeo, ctx.cyan, p);
  const v = enemy.obj.position.clone().sub(p).normalize().multiplyScalar(138);
  ctx.shots.push({
    obj,
    v,
    life: 1.1,
    damage: 1,
    mode: 'return',
    hostile: false,
    returned: true,
    target: enemy,
  });
  ctx.arcadeAudio.returnFire(i);
}
export function fxImpl(ctx: RuntimeDeps, p: T.Vector3, n = 12, large = false): void {
  ctx.bursts.burst(p, n, large);
}
export function ringImpl(ctx: RuntimeDeps, tone: number): void {
  ctx.ringTime = 0.62;
  (ctx.rewardRing.material as T.MeshBasicMaterial).color.setHex(tone);
  ctx.rewardRing.position.copy(ctx.player.position);
  ctx.rewardRing.scale.setScalar(0.6);
}
export function chimeImpl(ctx: RuntimeDeps, type: 'arm' | 'reload' | 'boost'): void {
  if (type === 'arm') {
    ctx.beep(440, 0.22, 'triangle', 0.09, 880);
    setTimeout(() => ctx.beep(850, 0.16, 'sine', 0.06, 1200), 95);
  } else if (type === 'reload') {
    ctx.beep(280, 0.18, 'triangle', 0.08, 620);
    setTimeout(() => ctx.beep(620, 0.23, 'triangle', 0.09, 1040), 100);
  } else {
    ctx.beep(220, 0.19, 'sawtooth', 0.045, 440);
    setTimeout(() => ctx.beep(440, 0.16, 'triangle', 0.035, 660), 70);
  }
}
export function addBoostImpl(
  ctx: RuntimeDeps,
  n: number,
  show = false,
  origin = ctx.player.position,
): number {
  const before = ctx.boost;
  ctx.boost = ctx.clamp(ctx.boost + n, 0, 100);
  const gain = Math.round(ctx.boost - before);
  if (show && gain > 0)
    ctx.flightFx.transfer(
      ctx.project(origin),
      'boost',
      Math.min(17, Math.max(3, Math.ceil(gain / 2))),
    );
  return gain;
}
export function nearMissImpl(ctx: RuntimeDeps, boosted: boolean): void {
  if (ctx.bossDefeatTimer >= 0 || ctx.nearLock > 0) return;
  ctx.nearLock = 0.24;
  if (ctx.stage > 0 && (!ctx.fork || ctx.fork.chosen !== undefined)) {
    ctx.core.gain(boosted ? 7 : 3);
    ctx.core.event('near');
  }
  if (ctx.chase) ctx.chase.reward('GRAZE • THRUST', 11);
  if (ctx.black && ctx.player.position.y < 2.8) ctx.stunt('SEA SKIM', 500);
  else ctx.award(250 * ctx.combo);
  ctx.addBoost(LOOP.nearBoost, true);
  ctx.flightFx.evade(ctx.project(ctx.player.position));
  ctx.beep(500, 0.13, 'triangle', 0.055, 930);
}
export function perfectRollImpl(ctx: RuntimeDeps, deflected = false): void {
  if (ctx.perfectTimer > 0) return;
  ctx.perfectTimer = 0.65;
  if (ctx.stage > 0) {
    ctx.core.gain(deflected ? 20 : 15);
    ctx.core.event('perfect');
  }
  if (ctx.chase) {
    ctx.addBoost(18, true);
    ctx.chase.reward('PERFECT ROLL • THRUST', 14);
  }
  ctx.rollCooldown *= 0.5;
  ctx.award(300 * ctx.combo);
  ctx.slowTime = 0.28;
  ctx.shake = 0.25;
  ctx.fx(ctx.player.position, 12);
  const amount = Math.min(1, ctx.maxMissiles - ctx.missiles);
  ctx.missiles += amount;
  if (amount) ctx.flightFx.reload(ctx.project(ctx.player.position), amount);
  else ctx.flightFx.evade(ctx.project(ctx.player.position));
  ctx.ring(0x74d9ff);
  ctx.beep(870, 0.18, 'triangle', 0.07, 390);
}
export function flashEnemyImpl(ctx: RuntimeDeps, e: Enemy): void {
  e.flash = 0.07;
  e.obj.traverse((o) => {
    if (o instanceof T.Mesh) {
      if (!o.userData.savedMaterial) o.userData.savedMaterial = o.material;
      o.material = ctx.hitWhite;
    }
  });
}
export function restoreEnemyImpl(ctx: RuntimeDeps, e: Enemy): void {
  e.obj.traverse((o) => {
    if (o instanceof T.Mesh && o.userData.savedMaterial) {
      o.material = o.userData.savedMaterial;
      delete o.userData.savedMaterial;
    }
  });
}
export function hurtImpl(ctx: RuntimeDeps, e: Enemy, d: number, mode?: Action): void {
  if (e.naval === 'intake' && !ctx.tide.open) {
    ctx.arcadeAudio.hit(true);
    return;
  }
  if (!ctx.black && e.kind === 2 && ctx.bossPhase < 4) {
    const relay = ctx.enemies.some((a) => a.linked && a.hp > 0);
    if (relay && mode !== 'ram' && mode !== 'return') d *= 0.18;
    else if (mode === 'cannon' || mode === 'boost') d *= ctx.core.active ? 0.74 : 0.63;
  }
  if (e.guard && e.guard.hp > 0 && mode !== 'ram' && mode !== 'return' && !ctx.core.active) {
    ctx.arcadeAudio.hit(true);
    return;
  }
  if (e.role === 'bulwark' && (mode === 'cannon' || mode === 'boost') && !ctx.core.active)
    d *= 0.22;
  if (e.hp <= 0) return;
  if (ctx.stage === 0 && !trainingCanDamage(ctx.trainingStep, mode)) return;
  if (e.obj === ctx.ace.jet) {
    const plated = ctx.rival.armour > 0;
    ctx.rival.damage(d);
    if (plated && !ctx.rival.armour) {
      ctx.ace.shell.visible = false;
      ctx.fx(e.obj.position, 15);
      if (ctx.stage === 1) {
        ctx.leaveRook(e, true);
        return;
      }
    }
    if (
      ctx.stage === 2 &&
      ctx.rival.hull &&
      ctx.radioTime <= 0 &&
      !ctx.rival.replied &&
      (mode === 'return' || mode === 'deflect' || mode === 'missile')
    ) {
      ctx.transmit(mode === 'missile' ? 'That one cost me a fin.' : 'Those were my rounds!');
      ctx.rival.replied = true;
    }
    if (!ctx.rival.hull) {
      ctx.restoreEnemy(e);
      ctx.rival.armed = false;
      ctx.award(6000);
      ctx.announce('ROOK DOWN   +6000');
      ctx.transmit('Fine. The sky’s yours.');
    }
  }
  e.hp -= d;
  if (ctx.stage > 0 && mode !== 'return') {
    ctx.core.idle = 0;
    if (mode === 'missile') {
      ctx.core.gain(e.hp <= 0 ? 23 : 8);
      if (e.hp <= 0) ctx.core.event('missile');
    }
    if (e.hp <= 0 && (mode === 'cannon' || mode === 'boost')) {
      ctx.core.event('cannon');
      ctx.rollCooldown = Math.max(0, ctx.rollCooldown - 0.12);
    }
  }
  if (mode === 'missile') {
    ctx.arcadeAudio.missileImpact();
    ctx.cameraJuice.impact(0.18, -1, 0.36);
    if (e.hp > 0) {
      ctx.flareWorld(e.obj.position, true);
      ctx.fires.ignite(e.obj.position, 3.2);
    }
    ctx.hitFreeze = 0.03;
  }
  if (e.hp > 0) {
    if (!e.naval && e.battery === undefined && e.obj !== ctx.convoy.heart && e.obj !== ctx.ace.jet)
      updateDamageParts(e.obj, e.hp / e.max, (p) => ctx.fx(p, 12));
    ctx.flashEnemy(e);
  }
  if (mode === 'cannon' || (ctx.chase && mode === 'boost'))
    ctx.addBoost(LOOP.cannonBoost, true, e.obj.position);
  ctx.flightFx.impact(ctx.project(e.obj.position), e.hp <= 0, e.kind === 2);
  if (e.hp <= 0) ctx.fx(e.obj.position, e.kind === 2 ? 55 : 28, e.kind === 2);
  if (e.hp <= 0) {
    ctx.flareWorld(e.obj.position, e.kind === 2 || mode === 'missile');
    if (e.kind > 0) {
      ctx.hitFreeze = 0.03;
      ctx.arcadeAudio.freeze();
    } else ctx.slowTime = Math.max(ctx.slowTime, 0.055);
  }
  if (e.hp > 0) {
    ctx.bursts.ricochet(e.obj.position, e.kind);
    ctx.arcadeAudio.hit(e.kind > 0);
    return;
  }
  const pos = e.obj.position.clone();
  ctx.aftermath.breakUp(pos, e.kind);
  ctx.fires.ignite(pos, mode === 'ram' ? 1.9 : e.kind === 2 ? 12 : e.kind === 1 ? 6.4 : 4.4);
  if (e.naval) {
    ctx.restoreEnemy(e);
    ctx.navalKill(e.naval);
  } else if (e.obj === ctx.convoy.heart) {
    ctx.restoreEnemy(e);
    ctx.pursuit.wreck();
    ctx.award(5000);
    ctx.announce('TRAIN WRECKED   +5000');
    ctx.slowTime = 0.32;
    ctx.arcadeAudio.freight();
  } else if (e.battery !== undefined) {
    ctx.restoreEnemy(e);
    ctx.convoy.destroy(e.battery);
    if (ctx.convoy.destroyed === 3) {
      ctx.award(3000);
      ctx.announce('+3000   •   HIT THE CORE');
      ctx.arcadeAudio.result(true);
    }
  } else ctx.wreckage.split(e.obj, e.kind, mode === 'ram');
  if (
    !e.naval &&
    ctx.stage > 0 &&
    e.obj !== ctx.ace.jet &&
    e.obj !== ctx.convoy.heart &&
    e.battery === undefined &&
    e.kind !== 2 &&
    (mode === 'cannon' || mode === 'boost') &&
    pos.z < 0 &&
    !ctx.forge.loaded &&
    !ctx.forge.stored
  ) {
    ctx.forge.drop(pos.x, pos.y, pos.z, e.kind + 1);
    if (!ctx.wakeHint && ctx.laserCue.hidden && !(ctx.stage === 1 && ctx.elapsed < 8)) {
      ctx.announce('BOOST THROUGH THE WAKE');
      ctx.wakeHint = true;
    }
  }
  if (ctx.chase) {
    if (mode === 'cannon' || mode === 'boost') {
      ctx.addBoost(15, true, pos);
      ctx.chase.reward('CANNON • THRUST', 9);
    } else if (mode === 'missile') {
      ctx.chase.reward('MISSILE • SURGE', 15);
    } else if (mode === 'ram') {
      ctx.chase.reward('RAM • SHOCK DRIVE', 19);
    } else if (mode === 'return' || mode === 'deflect') {
      ctx.addBoost(22, true, pos);
      ctx.chase.reward('RETURN • THRUST', 12);
    }
  }
  ctx.combo = ctx.clamp(ctx.combo + 1, 1, 16);
  ctx.comboTimer = 5;
  ctx.bestCombo = Math.max(ctx.bestCombo, ctx.combo);
  if (mode === 'missile') {
    ctx.addBoost(LOOP.missileBoost, true, e.obj.position);
    ctx.ring(0x75e5ff);
    ctx.chime('boost');
  } else if (mode === 'ram') {
    ctx.ring(0xfcb55f);
  }
  let n = Math.round((e.kind === 2 ? 5000 : e.kind === 1 ? 350 : 150) * ctx.combo);
  ctx.award(n);
  ctx.kills++;
  if (e.elite) {
    ctx.stunt('KESTREL', 5000);
    ctx.core.gain(30);
    ctx.missiles = Math.min(ctx.maxMissiles, ctx.missiles + 2);
  }
  if (mode === 'return' || mode === 'deflect') ctx.stunt('RETURN KILL', 2500);
  if (mode === 'ram' && ctx.director.ram()) ctx.stunt('TRIPLE RAM', 2000);
  if (e.kind === 2 && ctx.core.active) ctx.stunt('OVERKILL', 10000);
  if (e.formation !== undefined) {
    const f = ctx.formations.get(e.formation);
    if (f) {
      f.killed++;
      if (f.killed === f.total && !f.escaped) {
        ctx.stunt('FORMATION', 1000);
        if (mode !== 'return') {
          ctx.core.gain(10);
          ctx.core.event('formation');
          ctx.addBoost(LOOP.formationBoost, true, pos);
        }
        ctx.flightFx.charge(ctx.project(pos));
        ctx.beep(550, 0.3, 'triangle', 0.065, 1100);
        ctx.formations.delete(e.formation);
      }
    }
  }
  ctx.shake = e.kind === 2 ? 1.2 : 0.24;
  if (mode !== 'missile') ctx.arcadeAudio.explosion(e.kind > 0);
  if (pos.distanceTo(ctx.player.position) < 32)
    ctx.cameraJuice.impact(Math.sign(ctx.player.position.x - pos.x), 0.6, 0.45);
  if (ctx.repairOnKill && ctx.hp > 0) ctx.hp = Math.min(100, ctx.hp + ctx.repairOnKill);
  e.tag.remove();
  ctx.removeEnemy(e.obj);
  if ((ctx.chain || ctx.core.active) && mode !== 'return') {
    for (const other of ctx.enemies)
      if (
        other !== e &&
        other.hp > 0 &&
        other.obj.position.distanceTo(pos) < (ctx.core.active ? 21 : 16)
      )
        ctx.hurt(other, ctx.core.active ? 3 : 1);
  }
  if (ctx.stage === 0) {
    if (ctx.trainingStep === 'cannon') ctx.train('cannon-kill');
    else if (ctx.trainingStep === 'missile') ctx.train('missile-kill');
  }
  if (e.kind === 2 && !e.naval) {
    ctx.clearLaser();
    ctx.announce('WARDEN DESTROYED');
    ctx.bossDefeatTimer = 1.1;
    ctx.boosting = false;
    for (const shot of ctx.shots) shot.life = 0;
  }
}
export function launchWarheadImpl(ctx: RuntimeDeps, target: Enemy): void {
  const releaseSide = ctx.linkage.release();
  const pattern = ctx.forge.fire();
  if (pattern) {
    ctx.badge('FORGE');
    ctx.core.event('heist');
    ctx.forgeFlash = 0.28;
    ctx.arcadeAudio.release(pattern);
  }
  const targets = [target];
  if (pattern === 1 || ctx.core.active) {
    const extras = ctx.enemies
      .filter((e) => e !== target && e.hp > 0 && e.obj.position.z < -7)
      .sort(
        (a, b) =>
          a.obj.position.distanceToSquared(target.obj.position) -
          b.obj.position.distanceToSquared(target.obj.position),
      );
    targets.push(...extras.slice(0, ctx.core.active && pattern === 1 ? 4 : 2));
    if (ctx.core.active && targets.length === 1 && target.kind !== 2) targets.push(target);
  }
  for (let i = 0; i < targets.length; i++) {
    const victim = targets[i],
      side = i === 0 ? 0 : i === 1 ? -1 : 1;
    const origin = ctx.player.localToWorld(new T.Vector3((side || releaseSide) * 2.5, -0.43, -1));
    const obj = ctx.shotMesh(ctx.missileGeo, ctx.glow, origin);
    const v = victim.obj.position.clone().sub(origin).normalize().multiplyScalar(190);
    v.x += side * 60;
    ctx.aftermath.exhaust(origin, v, true);
    const skip =
      !i &&
      ctx.black &&
      ctx.tide.ready &&
      victim === ctx.lock &&
      victim.naval &&
      victim.naval !== 'mast'
        ? origin.clone()
        : undefined;
    ctx.shots.push({
      obj,
      v,
      skip,
      life: 4,
      damage:
        ctx.missileDamage *
        (skip ? 2 : 1) *
        (pattern === 2 ? 1.75 : 1) *
        (i ? 0.6 : 1) *
        (ctx.core.active ? 1.2 : 1),
      hostile: false,
      target: victim,
      missile: true,
      mode: 'missile',
      pattern,
      pierced: pattern === 2 ? new Set<Enemy>() : undefined,
    });
  }
}
export function shootImpl(ctx: RuntimeDeps, missile = false): void {
  if (
    ctx.stage === 0 &&
    ((missile && ctx.trainingStep !== 'missile') || (!missile && ctx.trainingStep !== 'cannon'))
  )
    return;
  if (missile) {
    if (ctx.missileCd > 0) return;
    if (ctx.missiles <= 0 && !ctx.core.active) {
      ctx.missileCd = 0.8;
      ctx.flightFx.reject();
      ctx.beep(100, 0.12, 'triangle', 0.065, 60);
      return;
    }
    const target =
      (ctx.lock && ctx.lock.hp > 0 ? ctx.lock : undefined) ||
      (ctx.aimSource === 'forward'
        ? ctx.enemies
            .filter(
              (e) => e.hp > 0 && e.obj.position.z < -7 && (e.naval !== 'intake' || ctx.tide.open),
            )
            .sort(
              (a, b) =>
                a.obj.position.distanceTo(ctx.player.position) -
                b.obj.position.distanceTo(ctx.player.position),
            )[0]
        : undefined);
    if (!target || (target.naval === 'intake' && !ctx.tide.open)) {
      ctx.missileCd = 0.5;
      ctx.flightFx.reject();
      ctx.beep(100, 0.12, 'triangle', 0.065, 60);
      return;
    }
    if (!ctx.core.active) {
      ctx.missiles--;
      if (ctx.missiles === 0) ctx.core.empty = 0;
    }
    ctx.missileCd = ctx.core.active ? 0.21 : 0.4;
    ctx.flightFx.launch(ctx.project(ctx.player.position));
    ctx.cameraJuice.impact(-0.36, 1, 0.32);
    ctx.arcadeAudio.missile();
    ctx.launchWarhead(target);
    return;
  }
  if (ctx.fireCd > 0 || ctx.roll > 0) return;
  ctx.touchButtons.clearFire();
  ctx.fireCd += ctx.fireInterval * ctx.core.rate;
  if (ctx.stage > 0 && (!ctx.fork || ctx.fork.chosen !== undefined)) ctx.core.volley();
  ctx.muzzleTime = 0.055;
  ctx.cameraJuice.impact(Math.random() - 0.5, 0.86, ctx.core.unleashed ? 0.175 : 0.118);
  ctx.barrelSide *= -1;
  for (const side of [-1, 1]) {
    if (ctx.core.active && side !== ctx.barrelSide) continue;
    const o = ctx.shotMesh(
      ctx.bulletGeo,
      ctx.core.active ? ctx.goldShot : ctx.boosting ? ctx.glow : ctx.cyan,
      (ctx.core.active
        ? ctx.driveRig.arms[side < 0 ? 0 : 1]
        : ctx.muzzleLights[side < 0 ? 0 : 1]
      ).getWorldPosition(new T.Vector3()),
    );
    const v = ctx.aimPoint.clone().sub(o.position).normalize().multiplyScalar(215);
    v.x += side * ctx.spread;
    o.quaternion.setFromUnitVectors(new T.Vector3(0, 0, -1), v.clone().normalize());
    ctx.shots.push({
      obj: o,
      v,
      life: 1.5,
      damage:
        ctx.damage *
        (ctx.core.active ? 1 : 0.5) *
        (ctx.boosting ? 1.5 : 1) *
        (ctx.core.unleashed ? 1.35 : 1),
      pierced: ctx.core.unleashed ? new Set<Enemy>() : undefined,
      hostile: false,
      mode: ctx.boosting ? 'boost' : 'cannon',
    });
  }
  ctx.arcadeAudio.fire(ctx.boosting || ctx.core.unleashed);
}
export function enemyFireImpl(ctx: RuntimeDeps, e: Enemy): void {
  if (e.hp <= 0 || e.obj.position.z > -12) return;
  let count = e.role === 'artillery' ? 7 : e.kind === 2 ? 5 : e.role === 'hunter' ? 3 : 1;
  for (let i = 0; i < count; i++) {
    const p = e.obj.position.clone().add(new T.Vector3((i - (count - 1) / 2) * 3, 0, 3));
    const obj = ctx.shotMesh(ctx.hostileGeo, ctx.red, p);
    let v = (e.mark ?? ctx.player.position).clone().sub(p);
    v.x += (i - (count - 1) / 2) * (e.role === 'artillery' ? 3 : 4);
    v.y += ctx.rnd(-1, 1);
    if (e.role === 'artillery' && e.baseY === 2) v.y = 0;
    v.normalize().multiplyScalar(52 + ctx.stage * 5);
    ctx.shots.push({ obj, v, damage: e.kind === 2 ? 10 : 13, hostile: true, life: 4 });
  }
}
export function hitPlayerImpl(
  ctx: RuntimeDeps,
  n: number,
  canEvade = true,
  source?: T.Vector3,
): void {
  if (ctx.state !== 'play' || ctx.stage === 0 || ctx.bossDefeatTimer >= 0 || ctx.hp <= 0) return;
  if (ctx.roll > 0 && canEvade) {
    ctx.perfectRoll();
    return;
  }
  if (ctx.core.guard > 0) return;
  if (ctx.chase) {
    ctx.chase.impact();
    ctx.boost = Math.max(0, ctx.boost - 6);
  }
  const spill = ctx.core.absorb(n);
  if (!spill) {
    ctx.shimmer.hit(source);
    ctx.arcadeAudio.shieldHit();
    ctx.cameraJuice.impact(0, 0.55, 0.18);
    ctx.ring(0x39ffd5);
    return;
  }
  ctx.hp = Math.max(0, ctx.hp - spill);
  ctx.comboTimer = 0;
  ctx.combo = 1;
  ctx.shake = 0.45;
  ctx.cameraJuice.impact(
    source ? Math.sign(ctx.player.position.x - source.x) : Math.sign(Math.random() - 0.5),
    source ? Math.sign(ctx.player.position.y - source.y) : 0.6,
    Math.min(0.85, n / 20),
  );
  ctx.arcadeAudio.damage();
  ctx.shimmer.hit(source);
  ctx.$('flash').style.opacity = '.22';
  setTimeout(() => (ctx.$('flash').style.opacity = '0'), 120);
}
export function rollStartImpl(ctx: RuntimeDeps, dir: number): void {
  if (ctx.bossDefeatTimer >= 0 || ctx.rollCooldown > 0) return;
  ctx.rollLength = ctx.core.active ? 0.38 : 0.62;
  ctx.roll = ctx.rollLength;
  ctx.rollDir = dir;
  ctx.rollCooldown = ctx.core.rollDelay;
  ctx.bank.roll(ctx.bank.count > 0 && !!ctx.returnTarget());
  const imprint = ctx.forge.roll();
  if (imprint) {
    ctx.forgeFlash = 0.32;
    ctx.arcadeAudio.forge(imprint);
    ctx.ring(imprint === 1 ? 0x42f5ff : 0xffa335);
    ctx.announce(imprint === 1 ? 'SPLIT SEEKERS' : 'PIERCING DRILL');
  }
  const converted = ctx.economy.convert(ctx.maxMissiles - ctx.missiles);
  ctx.missiles += converted;
  if (imprint && ctx.missiles === 0) ctx.missiles = 1;
  if (converted) {
    if (ctx.chase) {
      ctx.addBoost(12, true);
      ctx.chase.reward('RELOAD • THRUST', 8);
    }
    if (ctx.stage > 0 && (!ctx.fork || ctx.fork.chosen !== undefined)) ctx.core.event('reload');
    ctx.loopCount++;
    if (ctx.stage === 0 && ctx.trainingStep === 'roll') ctx.train('reloaded');
    ctx.flightFx.reload(ctx.project(ctx.player.position), converted);
    ctx.ring(0xa9e9ff);
    ctx.shake = 0.35;
    if (!imprint) ctx.chime('reload');
  } else if (imprint) {
    ctx.flightFx.evade(ctx.project(ctx.player.position));
  } else if (ctx.economy.armed) {
    ctx.flightFx.reject();
    ctx.flightFx.evade(ctx.project(ctx.player.position));
    ctx.beep(620, 0.22, 'triangle', 0.05, 200);
  } else {
    ctx.flightFx.evade(ctx.project(ctx.player.position));
    ctx.beep(620, 0.22, 'triangle', 0.05, 200);
  }
}
