import { silhouette } from './strike';
import { type Station } from './fleet';
import * as T from 'three';
import type { RuntimeContext, Enemy } from './main';
type RuntimeDeps = Pick<
  RuntimeContext,
  | '$'
  | 'addBoost'
  | 'announce'
  | 'arcadeAudio'
  | 'award'
  | 'badge'
  | 'boosting'
  | 'bossPhase'
  | 'broadside'
  | 'callTimer'
  | 'cameraJuice'
  | 'chooseUpgrade'
  | 'clamp'
  | 'deckPoint'
  | 'director'
  | 'duel'
  | 'duelAt'
  | 'elapsed'
  | 'enemies'
  | 'fleet'
  | 'fork'
  | 'hitPlayer'
  | 'hp'
  | 'laserCue'
  | 'lastStageBoss'
  | 'lock'
  | 'nearMiss'
  | 'ocean'
  | 'player'
  | 'releaseShot'
  | 'removeEnemy'
  | 'restoreEnemy'
  | 'retireFleet'
  | 'shots'
  | 'sortie'
  | 'spawnEnemy'
  | 'stage'
  | 'station'
  | 'stunt'
  | 'tide'
>;

export function deckHitImpl(
  ctx: RuntimeDeps,
  e: Enemy,
  distance: (p: T.Vector3) => number,
): boolean {
  const pos = e.obj.position;
  if (e.naval === 'escort')
    return [-13, 13].some((x) => distance(ctx.deckPoint.set(x, 10, -59)) < 3.8);
  return (
    (e.naval === 'port' || e.naval === 'starboard') &&
    distance(ctx.deckPoint.set(pos.x, 10, -40)) < 4
  );
}
export function stationImpl(
  ctx: RuntimeDeps,
  name: Station,
  x: number,
  y: number,
  z: number,
  health: number,
): void {
  ctx.spawnEnemy(x, y, z, name === 'intake' ? 2 : 1, undefined, ctx.fleet.targets[name]);
  const e = ctx.enemies[ctx.enemies.length - 1];
  e.hp = e.max = health;
  e.naval = name;
  e.tag.className = 'battery naval';
  e.shot = 2.1;
}
export function navalKillImpl(ctx: RuntimeDeps, part: Station): void {
  if (part === 'port' || part === 'starboard') {
    if (!ctx.tide.disarmed++) {
      ctx.tide.opened = 0;
      ctx.arcadeAudio.bulkhead(true);
      ctx.station('intake', 0, 8, -45, 260);
      ctx.announce('INTAKE OPEN');
    } else ctx.announce('BOW GUNS SILENT');
  } else {
    ctx.tide.resolved = ctx.elapsed;
    ctx.laserCue.hidden = true;
    ctx.$('seaBand').hidden = true;
    ctx.fleet.markers.visible = ctx.fleet.salvo.visible = false;
    if (part === 'intake') {
      ctx.tide.escape = 0.001;
      ctx.hp = Math.max(1, ctx.hp);
      ctx.arcadeAudio.freight();
      ctx.announce('FLY THROUGH');
      for (const s of ctx.shots) s.life = 0;
    } else if (part === 'escort') {
      ctx.tide.sunk = true;
      ctx.award(3000);
      ctx.arcadeAudio.freight();
      ctx.announce('DESTROYER SUNK   +3000');
    } else {
      ctx.tide.sabotage = true;
      ctx.award(2000);
      ctx.announce(ctx.tide.route ? 'RADAR DOWN   •   SKY CLEAR' : 'PUMPS DOWN   •   +2s OPEN');
    }
  }
}
export function retireFleetImpl(ctx: RuntimeDeps): void {
  for (const e of ctx.enemies) {
    ctx.restoreEnemy(e);
    ctx.removeEnemy(e.obj);
    e.tag.remove();
    e.hp = 0;
  }
  ctx.enemies = [];
  ctx.shots.forEach((s) => ctx.releaseShot(s.obj));
  ctx.shots = [];
  ctx.lock = undefined;
  ctx.laserCue.hidden = true;
  ctx.$('seaBand').hidden = true;
  ctx.fleet.salvo.visible = ctx.fleet.markers.visible = false;
}
export function broadsideImpl(ctx: RuntimeDeps): void {
  const left = ctx.tide.next - ctx.elapsed,
    high = ctx.tide.high,
    safe = ctx.tide.safe(ctx.player.position.y);
  const active = left <= ctx.director.mode.warn && left > -0.22;
  ctx.laserCue.hidden = ctx.$('seaBand').hidden = !active;
  ctx.fleet.markers.visible = active;
  ctx.fleet.salvo.visible = active && left < 0.52;
  if (left <= -0.22) {
    ctx.tide.high = !high;
    ctx.tide.next += ctx.stage === 3 ? 5.6 - 0.49 * (ctx.bossPhase - 1) : 8;
    ctx.tide.lastBeat = -1;
    ctx.tide.salvos++;
    return;
  }
  if (!active) return;
  const u = ctx.clamp(1 - left / ctx.director.mode.warn, 0, 1),
    beat = Math.floor(u * 6);
  if (beat !== ctx.tide.lastBeat) {
    ctx.tide.lastBeat = beat;
    ctx.arcadeAudio.chargeLaser(u);
    ctx.callTimer = 0;
    ctx.$('callout').style.opacity = '0';
    if (beat === 4) ctx.arcadeAudio.battery();
    if (beat === 6) {
      if (safe) {
        ctx.badge('EVADE');
        ctx.nearMiss(ctx.boosting);
      } else ctx.hitPlayer(24, false);
      ctx.cameraJuice.impact(0, high ? -1 : 1, safe ? 0.16 : 0.42);
    }
  }
  ctx.laserCue.classList.toggle('clear', safe);
  ctx.laserCue.style.setProperty('--charge', u * 100 + '%');
  ctx.laserCue.textContent =
    (safe ? 'CLEAR' : high ? '▼ DIVE' : '▲ CLIMB') +
    '   ' +
    (high ? 'HIGH FLAK' : 'BROADSIDE') +
    '   ' +
    Math.max(0, left).toFixed(1);
  ctx.$('seaBand').classList.toggle('low', high);
  ctx.fleet.markers.position.set(0, high ? 6 : 9, -22);
  ctx.fleet.salvo.position.set(0, high ? 10.5 : 4.5, -left * 113);
}
export function fleetTickImpl(ctx: RuntimeDeps, dt: number): void {
  if (ctx.tide.entered !== ctx.stage) {
    ctx.tide.enter(ctx.stage);
    if (ctx.stage === 1) ctx.tide.next = 18;
    if (ctx.stage === 3) ctx.tide.next = 14;
  }
  const exposed = ctx.tide.open;
  ctx.tide.advance(dt);
  if (exposed !== ctx.tide.open) ctx.arcadeAudio.bulkhead(ctx.tide.open);
  if (ctx.stage === 2 && (ctx.tide.resolved >= 0 || ctx.elapsed >= 60)) {
    if (ctx.duelAt < 0) {
      ctx.duelAt = ctx.elapsed;
      ctx.retireFleet();
    }
    if (ctx.elapsed - ctx.duelAt < 3) return;
    if (!ctx.duel) {
      ctx.spawnEnemy(0, 9, -138, 1);
      ctx.duel = ctx.enemies[ctx.enemies.length - 1];
      ctx.duel.elite = true;
      ctx.duel.hp = ctx.duel.max = 54;
      ctx.duel.role = 'hunter';
      ctx.duel.shot = 2.4;
      ctx.duel.obj.scale.multiplyScalar(1.42);
      silhouette(ctx.duel.obj, 'hunter');
      ctx.duel.tag.className = 'battery';
      ctx.announce('KESTREL   •   INTERCEPT');
      ctx.arcadeAudio.horn();
    }
    if (ctx.duel.hp > 0 && ctx.duel.age < 18) return;
    if (ctx.duel.hp > 0) ctx.announce('KESTREL ESCAPED');
    if (!ctx.fork) {
      ctx.retireFleet();
      ctx.chooseUpgrade();
    }
    return;
  }
  if (
    ctx.stage === 1 &&
    ((ctx.tide.resolved >= 0 && ctx.elapsed - ctx.tide.resolved > 3.6) || ctx.elapsed >= 59)
  ) {
    if (!ctx.fork) {
      ctx.retireFleet();
      ctx.chooseUpgrade();
    }
    return;
  }
  if (ctx.tide.resolved >= 0) return;
  if (ctx.stage === 2 && ctx.elapsed >= 3 && ctx.elapsed < 8) {
    const height = ctx.tide.route ? 6 : 10;
    const z = (ctx.elapsed - 7) * 30;
    const pass = ctx.tide.route
      ? ctx.player.position.y > height + 1.5
      : ctx.player.position.y < height - 1.5;
    if (z < 0 && z > -73) {
      ctx.laserCue.hidden = false;
      ctx.laserCue.classList.toggle('clear', pass);
      ctx.laserCue.textContent = pass
        ? 'CLEAR   •   PIPE BRIDGE'
        : ctx.tide.route
          ? '▲ CLIMB OVER PIPE'
          : '▼ DIVE UNDER PIPE';
      ctx.laserCue.style.setProperty('--charge', 100 * (1 + z / 73) + '%');
    } else ctx.laserCue.hidden = true;
    if (!ctx.tide.crossed && z >= 0) {
      ctx.tide.crossed = true;
      if (!pass) ctx.hitPlayer(14, false);
      else {
        ctx.stunt('THREAD', 250);
        ctx.addBoost(15, true);
        ctx.arcadeAudio.flyby();
      }
    }
  }
  if (ctx.stage === 2 && ctx.elapsed >= 21 && ctx.tide.wave < 20 && ctx.director.rest <= 0) {
    ctx.tide.wave = Infinity;
    ctx.sortie('suppressor', 3);
    ctx.announce('BREAK THE JAMMER');
  }
  if (ctx.stage === 1 && ctx.elapsed > 15 && !ctx.fleet.targets.escort.parent)
    ctx.station('escort', 0, 4, -59, 64);
  if (ctx.stage === 2 && ctx.elapsed > 32) {
    const n = ctx.tide.route ? 'mast' : 'pump';
    if (!ctx.fleet.targets[n].parent)
      ctx.station(n, ctx.tide.route ? 11 : -11, ctx.tide.route ? 12 : 3.5, -66, 48);
  }
  if (ctx.stage === 3 && ctx.elapsed > 10 && !ctx.lastStageBoss) {
    ctx.arcadeAudio.horn();
    ctx.lastStageBoss = true;
    ctx.station('port', -17, 6, -40, 44);
    ctx.station('starboard', 17, 6, -40, 44);
    ctx.announce(
      ctx.tide.silent
        ? 'RADAR DOWN   •   NO ESCORT'
        : ctx.tide.window === 8
          ? 'INTAKE   +2s'
          : 'BREAK A BOW GUN',
    );
  }
  if (ctx.stage !== 2 || ctx.elapsed >= 8) ctx.broadside();
}
export function fleetViewImpl(ctx: RuntimeDeps, dt: number, speed: number): void {
  const f = ctx.fleet,
    gap = ctx.fork && ctx.fork.chosen === undefined,
    t = ctx.tide.resolved < 0 ? 0 : (ctx.tide.sink += dt);
  const rig = ctx.stage === 2 && !gap,
    boss = ctx.stage === 3;
  ctx.ocean.step(dt, speed, ctx.player.position, ctx.stage > 1, !ctx.laserCue.hidden || !!gap);
  const ship = ctx.ocean.u.ship.value;
  ship.setScalar(0);
  const sailing = ctx.stage === 1 && (!gap || (ctx.tide.sunk && t < 3));
  f.crossing.visible = rig && ctx.elapsed >= 0.3 && ctx.elapsed < 8;
  f.crossing.position.set(0, ctx.tide.route ? 6 : 10, (ctx.elapsed - 7) * 30);
  f.wreck.visible = boss && ctx.tide.escape > 0 && ctx.tide.escape < 1.3;
  f.wreck.position.set(0, 8 - ctx.tide.escape * ctx.tide.escape * 13, -45 + 24 * ctx.tide.escape);
  f.wreck.rotation.set(ctx.tide.escape * 1.35, 0, ctx.tide.escape * 2);
  f.escort.visible = sailing;
  f.mast.visible =
    rig && (ctx.duelAt < 0 || (ctx.tide.sabotage && t < 2)) && ctx.elapsed > 24 && !!ctx.tide.route;
  f.pumps.visible =
    rig && (ctx.duelAt < 0 || (ctx.tide.sabotage && t < 2)) && ctx.elapsed > 24 && !ctx.tide.route;
  const z = -66 - Math.max(0, 15 - ctx.elapsed) * 22;
  if (sailing) {
    f.escort.position.set(0, -t * 9, z);
    f.escort.rotation.set(0, Math.max(0, 15 - ctx.elapsed) * 0.21, Math.min(0.55, t * 0.35));
    ship.set(0, 25, z + 6);
  }
  f.mast.position.set(
    ctx.tide.route ? 11 : -11,
    ctx.tide.route ? 0 : -8,
    -74 - Math.max(0, 32 - ctx.elapsed) * 35,
  );
  f.mast.rotation.z = -t * 1.2;
  f.pumps.position.set(-11, -t * 3, f.mast.position.z);
  const drift = ctx.ocean.u.drift.value;
  f.rigs.forEach((g, i) => {
    const along = i < 4 && rig;
    g.visible = true;
    g.scale.setScalar(along ? 1 : 1.2 + i * 0.08);
    g.position.set(
      along ? 0 : (i % 2 ? 1 : -1) * (103 + 18 * (i % 3)),
      0,
      along
        ? 32 - ((4 * 100 + i * 100 - (drift % 400)) % 400)
        : 20 - ((700 + i * 103 - ((drift * 0.51) % 700)) % 700),
    );
  });
  const cross = ctx.tide.escape,
    forward = 25 * cross - Math.max(0, 10 - ctx.elapsed) * 27;
  f.bridge.visible = boss;
  f.bridge.position.set(0, 20 + cross * 11, -54 + forward);
  if (boss) ship.set(0, 27, -42 + forward);
  for (const [i, s] of [-1, 1].entries()) {
    const h = f.halves[i],
      d = f.doors[i],
      a = f.guns[i],
      x = (17 + cross * 11) * s;
    h.visible = d.visible = boss;
    h.position.set(x, -cross * 2, -77 + forward);
    h.rotation.z = -s * cross * 0.18;
    a.visible = (sailing || boss) && !cross;
    if (sailing) a.position.set(13 * s, 10 - t * 13, z + 2);
    else
      a.position.set(x, (i ? f.targets.starboard : f.targets.port).parent ? 9 : 0, -46 + forward);
    a.rotation.x = ctx.tide.high ? -0.25 : 0.14;
    a.rotation.y = boss && ctx.bossPhase >= 2 ? Math.sin(ctx.elapsed * 2.3) * 0.42 : 0;
    if (boss && ctx.bossPhase >= 3) {
      h.rotation.z += s * 0.09;
      h.position.x += s * 2;
    }
    if (boss) f.bridge.rotation.z = ctx.bossPhase >= 3 ? -0.16 : 0;
    d.rotation.z = ctx.bossPhase === 4 ? s * 0.53 : 0;
    d.position.set(
      s * (4 + (ctx.tide.open || cross ? 8 : 0) + cross * 10),
      8 - cross * 7,
      -42 + forward,
    );
  }
  f.targets.intake.rotation.z += dt * (1.4 + 0.65 * ctx.bossPhase);
  f.guide.visible = ctx.stage === 1 && !gap && ctx.elapsed >= 14 && !ctx.tide.sunk;
  f.guide.position.set(0, 1, -37 + (drift % 4));
  f.spray = Math.max(0, f.spray - dt);
  f.splash.visible = f.spray > 0;
  f.splash.scale.setScalar(0.5 + (0.35 - f.spray) * 5);
  f.splash.position.y = -3 + f.spray * 10;
  if (ctx.stage === 2 && ctx.tide.sabotage && !ctx.tide.route && t > 0 && t < 2) {
    f.splash.position.set(-11, 2, -65);
    f.splash.visible = true;
  }
}
