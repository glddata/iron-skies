import { phase, health, type Role } from './director';
import { silhouette } from './strike';
import { coreWindow } from './pursuit';
import { armour } from './sweep';
import { finishAt, escapeAt } from './pursuit';
import { batteryFor, mounts } from './arsenal';
import { passes } from './crossfire';
import * as T from 'three';
import type { RuntimeContext, Enemy } from './main';
type RuntimeDeps = Pick<
  RuntimeContext,
  | '$'
  | 'ace'
  | 'aftermath'
  | 'announce'
  | 'arcadeAudio'
  | 'award'
  | 'badge'
  | 'beamArt'
  | 'black'
  | 'boosting'
  | 'bossBurst'
  | 'bossPhase'
  | 'bursts'
  | 'callTimer'
  | 'cameraJuice'
  | 'clamp'
  | 'clock'
  | 'combo'
  | 'convoy'
  | 'convoySmoke'
  | 'core'
  | 'crafts'
  | 'director'
  | 'duelAt'
  | 'elapsed'
  | 'enemies'
  | 'enemyFire'
  | 'escortIndex'
  | 'exhaustPoint'
  | 'fires'
  | 'formationId'
  | 'formations'
  | 'fx'
  | 'hitPlayer'
  | 'hostileGeo'
  | 'hp'
  | 'laserCue'
  | 'leaveRook'
  | 'mark'
  | 'passIndex'
  | 'player'
  | 'pursuit'
  | 'red'
  | 'removeEnemy'
  | 'restoreEnemy'
  | 'rival'
  | 'rnd'
  | 'roll'
  | 'scene'
  | 'shotMesh'
  | 'shots'
  | 'sortie'
  | 'spawnEnemy'
  | 'stage'
  | 'strikeTime'
  | 'sweep'
  | 'throttle'
  | 'tide'
  | 'trainSide'
  | 'trainSmoke'
  | 'transmit'
  | 'worldSpeed'
>;

export function clearLaserImpl(ctx: RuntimeDeps): void {
  ctx.sweep.reset();
  ctx.beamArt.hide();
  ctx.laserCue.hidden = true;
}
export function laserAttackImpl(ctx: RuntimeDeps, e: Enemy): void {
  const wasHit = ctx.sweep.hit,
    priming = ctx.sweep.charging,
    live = ctx.sweep.firing,
    step = Math.floor(ctx.sweep.intensity * 6);
  const contact = ctx.sweep.advance(e.age, ctx.player.position.x, ctx.player.position.y);
  if (live && !ctx.sweep.firing && !wasHit) ctx.badge('EVADE');
  ctx.beamArt.update(ctx.sweep, e.obj.position, e.age);
  if (ctx.sweep.charging && !priming) {
    ctx.callTimer = 0;
    ctx.$('callout').style.opacity = '0';
  }
  if (ctx.sweep.charging && (!priming || step !== Math.floor(ctx.sweep.intensity * 6)))
    ctx.arcadeAudio.chargeLaser(ctx.sweep.intensity);
  if (ctx.sweep.firing && !live) {
    ctx.arcadeAudio.fireLaser();
    ctx.cameraJuice.impact(0, 0.4, 0.26);
  }
  if (contact) ctx.hitPlayer(35, false, e.obj.position);
  ctx.laserCue.hidden = !ctx.sweep.charging && !ctx.sweep.firing;
  if (ctx.laserCue.hidden) return;
  const safe = Math.abs(ctx.player.position.y - ctx.sweep.height) > 2.25;
  ctx.laserCue.classList.toggle('clear', safe);
  const order = safe ? 'CLEAR' : ctx.sweep.height < 8.2 ? '▲ CLIMB' : '▼ DIVE';
  const arrow = ctx.sweep.direction > 0 ? '❯❯❯' : '❮❮❮';
  const label =
    order +
    '   ' +
    arrow +
    '   ' +
    (ctx.sweep.charging ? 'LASER ' + (ctx.sweep.next - e.age).toFixed(1) + 's' : 'SWEEP');
  if (ctx.laserCue.textContent !== label) ctx.laserCue.textContent = label;
  ctx.laserCue.style.setProperty('--charge', 100 * ctx.sweep.intensity + '%');
}
export function sortieImpl(ctx: RuntimeDeps, role: Role, forced?: number): void {
  const count = Math.min(
    forced ?? ctx.director.number(role),
    14 - ctx.enemies.filter((e) => e.hp > 0 && e.role).length,
  );
  if (count <= 0) return;
  const id = ++ctx.formationId;
  if (count > 1) ctx.formations.set(id, { total: count, killed: 0, escaped: false });
  let guard: Enemy | undefined;
  for (let i = 0; i < count; i++) {
    const r = role === 'suppressor' && i ? 'hunter' : role;
    const x =
      role === 'suppressor'
        ? i
          ? Math.ceil(i / 2) * (i % 2 ? 7 : -7)
          : 0
        : (i - (count - 1) / 2) * (role === 'swarm' ? 4.7 : 9);
    const y =
      r === 'artillery' && ctx.player.position.y < 3.2
        ? 2
        : r === 'swarm'
          ? 5 + Math.abs(x) * 0.32
          : r === 'suppressor'
            ? 11
            : i % 2
              ? 5
              : 9;
    ctx.spawnEnemy(
      ctx.clamp(x, -19, 19),
      y,
      -117 - i * 4,
      r === 'bulwark' || r === 'artillery' || r === 'suppressor' ? 1 : 0,
      count > 1 ? id : undefined,
    );
    const e = ctx.enemies[ctx.enemies.length - 1];
    e.role = r;
    e.hp = e.max = health[r];
    e.guard = guard;
    e.shot = 1.25 + i * 0.19;
    if (r === 'suppressor') guard = e;
    silhouette(e.obj, r);
    if (guard && guard !== e) e.tag.classList.add('screened');
    if (r === 'lancer' || r === 'bulwark' || r === 'suppressor') {
      e.tag.classList.add('special', r);
      e.tag.textContent = r === 'lancer' ? 'RAM' : r === 'bulwark' ? 'MSL' : 'JAM';
    }
  }
}
export function attackRunImpl(ctx: RuntimeDeps, e: Enemy, dt: number): void {
  const p = e.obj.position,
    r = e.role!,
    pilot = ctx.player.position;
  if (e.guard && e.guard.hp <= 0) {
    e.guard = undefined;
    e.tag.classList.remove('screened');
    ctx.fx(p, 5);
  }
  const closing = r === 'lancer' ? 46 : r === 'swarm' ? 31 : 21;
  p.z += dt * (closing + (ctx.throttle - 30) * 0.34) * (r === 'lancer' && p.z > -52 ? 1.55 : 1);
  if (e.elite) {
    p.z = Math.min(-51, -138 + e.age * 37) + 6 * Math.sin(e.age * 2);
    const crossing = T.MathUtils.smoothstep(e.age % 4, 1.9, 3.4),
      side = Math.floor(e.age / 4) % 2 ? -1 : 1;
    p.x = side * (1 - crossing * 2) * 12;
    p.y = 8 + 4.2 * Math.sin(e.age * 1.6);
    e.obj.rotation.z = side * crossing * (1 - crossing) * 3.6;
    e.tag.style.setProperty('--health', (100 * e.hp) / e.max + '%');
  } else if (r === 'lancer') {
    if (p.z < -46) {
      p.x = T.MathUtils.damp(p.x, pilot.x, 3, dt);
      p.y = T.MathUtils.damp(p.y, pilot.y, 4, dt);
    } else if (!e.committed) {
      e.committed = true;
      e.tag.classList.add('committed');
      ctx.arcadeAudio.flyby();
    }
    e.tag.textContent = ctx.core.canRam(0) && !ctx.roll ? 'RAM' : 'DODGE';
  } else {
    p.x = ctx.clamp(e.baseX + Math.sin(e.age * 1.6) * (r === 'hunter' ? 7 : 1.2), -21, 21);
    p.y = e.baseY + 0.7 * Math.sin(e.age * 2.3);
  }
  if (!e.elite) e.obj.rotation.z = 0.27 * Math.cos(e.age * 2);
  if (r === 'swarm' && p.z < -65 && e.shot > 0 && e.age > 1.1) {
    if (Math.abs(e.baseX) < 4 && ctx.laserCue.hidden) ctx.enemyFire(e);
    e.shot = -1;
  }
  if (r === 'lancer' || r === 'swarm' || p.z > -20) return;
  e.shot -= dt;
  if (e.shot < 0.75 && r === 'hunter' && !e.committed) {
    e.committed = true;
    e.mark = pilot.clone();
    e.tag.classList.add('committed');
  }
  if (e.shot <= 0 && ctx.laserCue.hidden) {
    if (r !== 'suppressor') ctx.enemyFire(e);
    e.tag.classList.remove('committed');
    e.committed = false;
    e.mark = undefined;
    e.shot = r === 'hunter' ? 1.35 : 2.5;
  }
}
export function combatDirectorImpl(ctx: RuntimeDeps, dt: number): void {
  const boss = ctx.enemies.find((e) => e.kind === 2 && e.hp > 0);
  const warning =
    !ctx.laserCue.hidden ||
    (!ctx.black && ctx.stage === 3 && !!boss && ctx.sweep.next - boss.age < 2.4);
  const recovery = ctx.black
    ? (ctx.stage === 2 && ctx.duelAt >= 0) ||
      (ctx.stage < 3 && ctx.tide.resolved >= 0) ||
      (ctx.stage === 3 && ctx.tide.silent && ctx.elapsed >= 8 && ctx.elapsed < 19)
    : (ctx.stage === 1 && (ctx.pursuit.time < 9 || ctx.pursuit.broken || ctx.pursuit.time > 37)) ||
      (ctx.stage === 2 && (ctx.elapsed < 10 || ctx.elapsed > 40));
  const role = ctx.director.decide(dt, ctx.stage, ctx.elapsed, {
    x: ctx.player.position.x,
    y: ctx.player.position.y,
    hull: ctx.hp,
    combo: ctx.combo,
    drive: ctx.core.active,
    blocked:
      warning ||
      recovery ||
      !!ctx.tide.escape ||
      ctx.enemies.filter((e) => e.hp > 0 && !e.naval).length >= 7,
    phase: ctx.bossPhase,
  });
  if (role) ctx.sortie(role);
  if (!boss) return;
  const next = phase(boss.hp / boss.max);
  if (next > ctx.bossPhase) {
    ctx.bossPhase = next;
    ctx.bossBurst = 0.9;
    ctx.arcadeAudio.bulkhead(true);
    ctx.bursts.shockwave(boss.obj.position, true, 0xff7733);
    if (next === 2 && !(ctx.black && ctx.tide.silent && ctx.elapsed < 19)) ctx.sortie('hunter', 2);
    if (next === 3 && !(ctx.black && ctx.tide.silent && ctx.elapsed < 19)) ctx.sortie('lancer', 2);
    if (next === 4) {
      ctx.tide.meltdown = true;
      ctx.arcadeAudio.horn();
    }
    ctx.announce(['', '', 'FLIGHT DECK OPEN', 'HULL BREACH', 'MELTDOWN'][next]);
  }
  if (!ctx.black) {
    for (const s of [-1, 1]) {
      const gun = boss.obj.getObjectByName('turret-' + s);
      if (gun) {
        gun.rotation.y = Math.sin(ctx.elapsed * 3) * 0.6;
        gun.position.x = s * (4.6 + (ctx.bossPhase - 1) * 1.3);
      }
    }
    boss.obj.rotation.z = 0.04 * ctx.bossPhase * Math.sin(ctx.elapsed);
  }
  if (ctx.bossPhase >= 2) {
    ctx.bossBurst -= dt;
    if (ctx.bossBurst <= 0 && !warning) {
      ctx.bossBurst = ctx.bossPhase === 4 ? 1.4 : ctx.bossPhase === 3 ? 2.15 : 3.1;
      if (ctx.black || ctx.bossPhase >= 3) ctx.enemyFire(boss);
      if (ctx.black) {
        for (const s of [-1, 1]) {
          const p = boss.obj.position.clone();
          p.x = s * 18;
          p.y = 15;
          const v = ctx.player.position.clone().sub(p);
          v.x += s * 4 * Math.cos(ctx.elapsed * 2.3);
          ctx.shots.push({
            obj: ctx.shotMesh(ctx.hostileGeo, ctx.red, p),
            v: v.normalize().multiplyScalar(58),
            life: 2,
            damage: 8,
            hostile: true,
          });
        }
      }
      if (ctx.bossPhase >= 3) {
        const p = boss.obj.position.clone();
        p.x += ctx.elapsed % 2 > 1 ? 7 : -7;
        p.y += 5;
        ctx.fx(p, 16, true);
        ctx.fires.ignite(p, 1.35);
        ctx.aftermath.breakUp(p, 0);
      }
    }
  }
}
export function spawnEnemyImpl(
  ctx: RuntimeDeps,
  x: number,
  y: number,
  z: number,
  kind = 0,
  formation?: number,
  art?: T.Group,
): void {
  const obj = art ?? ctx.crafts.enemy(kind);
  obj.position.set(x, y, z);
  ctx.scene.add(obj);
  const tag = document.createElement('div');
  tag.className = 'enemy-tag';
  ctx.$('target-layer').append(tag);
  const hit = kind === 2 ? armour.warden : kind === 1 ? 4 : 2;
  ctx.enemies.push({
    obj,
    hp: hit,
    max: hit,
    baseX: x,
    baseY: y,
    age: 0,
    phase: ctx.rnd(0, Math.PI * 2),
    kind,
    shot: ctx.rnd(1, 3),
    tag,
    near: false,
    formation,
  });
}
export function deployRookImpl(ctx: RuntimeDeps): void {
  ctx.rival.enter(ctx.stage);
  ctx.ace.shell.visible = ctx.rival.armour > 0;
  ctx.spawnEnemy(-ctx.trainSide * 15, 12, -94, 1, undefined, ctx.ace.jet);
  const e = ctx.enemies[ctx.enemies.length - 1];
  e.hp = e.max = ctx.rival.strength;
  e.shot = Infinity;
  e.tag.className = 'rookTag';
  e.tag.textContent = ctx.stage === 1 ? 'ROOK  /  ARMOUR' : 'ROOK';
  ctx.transmit(
    ctx.stage === 1
      ? 'That freight is mine.'
      : ctx.stage === 3
        ? 'Warden, take the wings.'
        : ctx.pursuit.broken
          ? 'That was my ride home.'
          : !ctx.rival.armour
            ? 'I liked that paint job.'
            : 'Still flying my route?',
  );
}
export function leaveRookImpl(ctx: RuntimeDeps, e: Enemy, broken = false): void {
  ctx.restoreEnemy(e);
  e.hp = 0;
  e.tag.remove();
  ctx.removeEnemy(e.obj);
  ctx.rival.escaped = true;
  ctx.rival.armed = false;
  if (broken) {
    ctx.award(1500);
    ctx.fx(e.obj.position, 21);
    ctx.bursts.shockwave(e.obj.position, true, 0xff5831);
    ctx.arcadeAudio.explosion(false);
    ctx.transmit('Keep the armour. I’ll be back.');
  } else if (ctx.stage === 2) ctx.transmit('See you at the fortress.');
}
export function flyRookImpl(ctx: RuntimeDeps, e: Enemy): void {
  const t = e.age,
    p = e.obj.position;
  const entry = T.MathUtils.smoothstep(t, 0, 1.2);
  const away = T.MathUtils.smoothstep(t, ctx.rival.limit - 0.72, ctx.rival.limit);
  const weave = Math.sin((t - 1.3) * 1.49) * 11;
  p.set(
    T.MathUtils.lerp(-ctx.trainSide * 15, weave, entry),
    9 + Math.sin(t * 2) * 2 + away * 19,
    -94 + entry * 42 + Math.sin(t * 1.9) * 9 - away * 38,
  );
  e.obj.rotation.set(0.05 + away * 0.65, 0, -Math.cos((t - 1.3) * 1.49) * 0.5 + away * 3.7);
  if (t >= ctx.rival.limit) {
    ctx.leaveRook(e);
    return;
  }
  const cue = ctx.rival.attack(t, ctx.player.position.x, ctx.player.position.y, ctx.boosting);
  if (cue === 'mark') {
    ctx.mark.set(ctx.rival.aimX, ctx.rival.aimY, -2);
    ctx.arcadeAudio.prime();
  }
  if (cue === 'fire') {
    // Paired flank shots are within graze range. Roll into the centre
    // round for a reflection or move clear of all three.
    for (const offset of [-2.7, 0, 2.7]) {
      const v = new T.Vector3(ctx.rival.aimX + offset, ctx.rival.aimY, 0)
        .sub(p)
        .normalize()
        .multiplyScalar(65);
      ctx.shots.push({
        obj: ctx.shotMesh(ctx.hostileGeo, ctx.red, p),
        v,
        life: 2,
        damage: 10,
        hostile: true,
      });
    }
    ctx.arcadeAudio.battery();
    ctx.fx(p, 5);
  }
  e.tag.style.setProperty('--health', (100 * e.hp) / e.max + '%');
  const label =
    ctx.stage === 1 ? 'ROOK  /  ARMOUR' : 'ROOK   ' + Math.ceil(ctx.rival.limit - t) + 's';
  if (e.tag.textContent !== label) e.tag.textContent = label;
  e.tag.classList.toggle('charging', ctx.rival.armed);
  ctx.ace.lamps.color.setHex(ctx.rival.armed ? 0xfff3af : 0xff3821);
}
export function runTrainImpl(ctx: RuntimeDeps, dt: number): void {
  const prev = ctx.pursuit.time;
  ctx.pursuit.step(dt, ctx.convoy.down, !ctx.enemies.some((e) => e.hp > 0));
  const t = ctx.pursuit.time;
  if (ctx.pursuit.strike && !ctx.pursuit.broken) {
    const previous = ctx.strikeTime;
    ctx.strikeTime += dt;
    if (
      ctx.strikeTime > 2 &&
      ctx.strikeTime < coreWindow &&
      Math.floor(previous * 2) !== Math.floor(ctx.strikeTime * 2)
    )
      ctx.arcadeAudio.escapePulse(ctx.strikeTime > coreWindow - 1.6);
  }
  ctx.convoy.advance(
    t,
    dt,
    ctx.worldSpeed,
    ctx.trainSide,
    ctx.strikeTime,
    ctx.pursuit.broken ? ctx.pursuit.exitAge : -1,
  );
  if (prev < 2.1 && t >= 2.1) ctx.arcadeAudio.freight();
  if (ctx.pursuit.broken) {
    if (ctx.pursuit.exitAge < 2.8 && (ctx.trainSmoke -= dt) <= 0) {
      ctx.trainSmoke = 0.065;
      ctx.convoy.enginePoint(ctx.exhaustPoint);
      ctx.exhaustPoint.y += 2;
      ctx.aftermath.burn(ctx.exhaustPoint, 1.5, false);
      ctx.fx(ctx.exhaustPoint, 6);
    }
    if (ctx.pursuit.blasts < 7 && ctx.pursuit.exitAge >= ctx.pursuit.blasts * 0.22) {
      const i = ctx.pursuit.blasts++;
      ctx.exhaustPoint.set(ctx.convoy.x, 5, ctx.convoy.z - 91 + i * 20);
      ctx.fx(ctx.exhaustPoint, 34, true);
      ctx.fires.ignite(ctx.exhaustPoint, 6);
      ctx.aftermath.breakUp(ctx.exhaustPoint, 1);
      ctx.bursts.shockwave(ctx.exhaustPoint, true, 0xffad31);
      ctx.arcadeAudio.explosion(i % 3 === 0);
      ctx.cameraJuice.impact(-ctx.trainSide, 0.4, i === 0 ? 0.64 : 0.21);
    }
  } else if (ctx.pursuit.strike && t < finishAt) {
    if (prev < escapeAt) {
      ctx.spawnEnemy(ctx.convoy.x, 11.3, ctx.convoy.z - 87, 1, undefined, ctx.convoy.heart);
      const heart = ctx.enemies[ctx.enemies.length - 1];
      heart.max = heart.hp = armour.engine;
      heart.tag.className = 'battery reactor';
      heart.tag.textContent = 'CORE';
      heart.shot = Infinity;
    }
    ctx.convoy.heart.position.z = ctx.convoy.z - 87;
    ctx.convoy.heart.children[0].rotation.y = Math.sin(ctx.clock * 6) * 0.6;
    ctx.convoy.heart.scale.setScalar(1.15 + 0.16 * Math.sin(ctx.clock * 12));
  }
  // Follow the deck when crossing a moving carriage, with clearance for the camera.
  const clearance =
    1 - T.MathUtils.smoothstep(Math.abs(ctx.player.position.x - ctx.convoy.x), 3.95, 7.6);
  const nose = ctx.convoy.z - 91;
  const lift =
    T.MathUtils.smoothstep(28 - nose, 0, 25) * (1 - T.MathUtils.smoothstep(-ctx.convoy.z, 36, 58));
  ctx.player.position.y = Math.max(
    ctx.player.position.y,
    1.4 + clearance * lift * (5 + 3 * (1 - T.MathUtils.smoothstep(Math.abs(nose), 10, 29))),
  );
  if ((ctx.trainSmoke -= dt) <= 0 && t > 1 && t < 47 && !ctx.pursuit.broken) {
    ctx.trainSmoke = 0.11;
    ctx.convoySmoke();
  }
  if (t >= escapeAt) {
    for (const e of ctx.enemies)
      if (e.battery !== undefined && e.hp > 0) {
        ctx.restoreEnemy(e);
        ctx.convoy.stow(e.battery);
        e.hp = 0;
        e.tag.remove();
        ctx.removeEnemy(e.obj);
      }
  }
}
export function convoySmokeImpl(ctx: RuntimeDeps): void {
  for (let i = 0; i < 3; i++)
    if (ctx.convoy.down[i]) {
      ctx.exhaustPoint.set(ctx.convoy.x, 4.53, ctx.convoy.z + mounts[i]);
      ctx.aftermath.burn(ctx.exhaustPoint, 0.88, false);
    }
  for (const side of [-1, 1]) ctx.aftermath.stack(ctx.convoy.x + side * 1.67, ctx.convoy.z - 95);
}
export function firstPassImpl(ctx: RuntimeDeps): void {
  if (ctx.pursuit.time >= escapeAt) {
    if (ctx.strikeTime >= coreWindow)
      for (const e of ctx.enemies)
        if (e.obj === ctx.convoy.heart && e.hp > 0) {
          ctx.restoreEnemy(e);
          e.hp = 0;
          e.tag.remove();
          ctx.removeEnemy(e.obj);
        }
    return;
  }
  const run = passes[ctx.passIndex];
  if (run && ctx.pursuit.time >= run.at) {
    const i = batteryFor(ctx.passIndex++);
    if (!ctx.convoy.down[i]) {
      let gun = ctx.enemies.find((e) => e.battery === i && e.hp > 0);
      if (!gun) {
        const obj = ctx.convoy.deploy(i);
        ctx.spawnEnemy(obj.position.x, obj.position.y, obj.position.z, 1, undefined, obj);
        gun = ctx.enemies[ctx.enemies.length - 1];
        gun.battery = i;
        gun.max = gun.hp = armour.guns[i];
        gun.shot = Infinity;
        gun.tag.className = 'battery';
        gun.tag.textContent = '0' + (i + 1);
      }
      const side = ctx.player.position.x * run.side > 15 ? -run.side : run.side;
      gun.volley = {
        x: ctx.player.position.x + side * run.offset,
        y: ctx.player.position.y,
        sent: 0,
      };
      gun.age = 0;
      ctx.arcadeAudio.prime();
    } else {
      // Spare fire from an older wagon only if the player left its gun intact.
      const prior = ctx.enemies.find((e) => e.battery !== undefined && e.hp > 0);
      if (prior) {
        prior.volley = {
          x: ctx.player.position.x + run.side * 2.5,
          y: ctx.player.position.y,
          sent: 0,
        };
        prior.age = 0;
        ctx.arcadeAudio.prime();
      }
    }
  }
  const count = ctx.pursuit.escort(
    ctx.elapsed,
    ctx.enemies.filter((e) => e.escort && e.hp > 0).length,
    ctx.combo,
    ctx.hp,
    ctx.core.active,
  );
  if (!count) return;
  const opening = ctx.escortIndex === 0;
  const shape = opening ? 1 : (ctx.escortIndex - 1) % 3;
  ctx.escortIndex++;
  const id = ++ctx.formationId;
  ctx.formations.set(id, { total: count, killed: 0, escaped: false });
  if (count === 4) ctx.announce('INTERCEPTORS INBOUND');
  for (let k = 0; k < count; k++) {
    const j = k - (count - 1) / 2;
    const x = opening
      ? j * 5
      : shape === 0
        ? ctx.convoy.x - j * 3 * ctx.trainSide
        : shape === 1
          ? j * 9
          : ctx.trainSide * (j * 5 - 7);
    ctx.spawnEnemy(
      ctx.clamp(x, -19, 19),
      opening ? 6 + Math.abs(j) : shape === 1 ? 10 - j * 2 : 8 + Math.abs(j) * 2,
      (opening ? -82 : -98) - Math.abs(j) * 9,
      count === 4 && k === 1 ? 1 : 0,
      id,
    );
    const e = ctx.enemies[ctx.enemies.length - 1];
    e.escort = { shape, j };
    e.shot = opening ? 2.5 : 1.2 + Math.abs(j) * 0.43 + (j + 1) * 0.18;
  }
}
export function escortFlightImpl(ctx: RuntimeDeps, e: Enemy, dt: number): void {
  const { shape, j } = e.escort!,
    p = e.obj.position;
  const turn = T.MathUtils.smoothstep(e.age, 0.4, 3.8);
  const dest = shape === 0 ? j * 8 : shape === 1 ? -j * 9 : ctx.trainSide * (9 + j * 4);
  p.z += (26 + (ctx.throttle - 30) * 0.32) * dt;
  p.x = T.MathUtils.lerp(e.baseX, dest, turn);
  p.y = e.baseY + Math.sin(turn * Math.PI) * (shape === 1 ? j * 3 : 2) - turn * 2;
  e.obj.rotation.z = (e.baseX - dest) * 0.026 * Math.sin(turn * Math.PI);
  e.obj.rotation.y = Math.PI + e.obj.rotation.z * 0.5;
}
export function batteryFireImpl(ctx: RuntimeDeps, e: Enemy): void {
  const i = e.battery!,
    v = e.volley!;
  const hot = v.sent < 3;
  ctx.convoy.aim(i, v.x, v.y, hot ? Math.min(1, e.age * 2) : 0);
  e.tag.classList.toggle('primed', hot);
  e.tag.style.setProperty('--health', (100 * e.hp) / e.max + '%');
  if (hot && e.age >= 0.53 + v.sent * 0.26) {
    const p = e.obj.position;
    const origin = new T.Vector3(v.sent % 2 ? -0.92 : 0.92, 0, 5.9)
      .applyQuaternion(e.obj.quaternion)
      .add(p);
    const obj = ctx.shotMesh(ctx.hostileGeo, ctx.red, origin);
    const velocity = new T.Vector3(v.x, v.y, 0).sub(origin).normalize().multiplyScalar(52);
    ctx.shots.push({ obj, v: velocity, damage: 9, hostile: true, life: 3 });
    ctx.fx(origin, 4);
    ctx.arcadeAudio.battery();
    v.sent++;
  }
}
