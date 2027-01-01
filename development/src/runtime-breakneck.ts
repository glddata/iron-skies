import { LEGS, GATES, gateLayout, COURSE_SCALE } from './breakneck';
import { silhouette } from './strike';
import * as T from 'three';
import type { RuntimeContext } from './main';
type RuntimeDeps = Pick<
  RuntimeContext,
  | 'addBoost'
  | 'announce'
  | 'arcadeAudio'
  | 'award'
  | 'beep'
  | 'boost'
  | 'bursts'
  | 'cameraJuice'
  | 'canyon'
  | 'chase'
  | 'chaseArt'
  | 'chaseThreatAim'
  | 'chaseWave'
  | 'chime'
  | 'clock'
  | 'core'
  | 'difficulty'
  | 'enemies'
  | 'finish'
  | 'fires'
  | 'fleet'
  | 'flightFx'
  | 'formationId'
  | 'formations'
  | 'fx'
  | 'hitPlayer'
  | 'hostileGeo'
  | 'hp'
  | 'lighting'
  | 'ocean'
  | 'player'
  | 'project'
  | 'red'
  | 'retireFleet'
  | 'ring'
  | 'roll'
  | 'routeTarget'
  | 'scene'
  | 'shotMesh'
  | 'shots'
  | 'spawnEnemy'
  | 'twilight'
>;

export function chaseWaveImpl(ctx: RuntimeDeps, index: number): void {
  if (!ctx.chase || ctx.chase.tagged) return;
  const side = index % 2 === 0 ? -1 : 1,
    formation = ++ctx.formationId;
  const count = index === 0 ? 2 : index % 3 === 0 ? 3 : 2 + (ctx.difficulty > 0 ? 1 : 0);
  ctx.formations.set(formation, { total: count, killed: 0, escaped: false });
  for (let i = 0; i < count; i++) {
    const heavy = index > 1 && index % 3 !== 1 && i === 0;
    // Predominantly forward targets, lateral flights and high/low inversions.
    const x = index % 3 === 1 ? side * (8 + i * 5) : (i - (count - 1) / 2) * 8;
    const y = index === 0 ? 6 : index % 4 === 2 ? 10 : index % 4 === 3 ? 4.5 : 6 + i * 2;
    ctx.spawnEnemy(x, y, -105 - i * 9, heavy ? 1 : 0, formation);
    const e = ctx.enemies[ctx.enemies.length - 1];
    e.hp = e.max = heavy ? 8 + ctx.difficulty * 2 : 3 + ctx.difficulty;
    e.shot = 1.45 + i * 0.35;
    if (index % 3 === 1 && i === 0 && index > 2) {
      e.role = 'artillery';
      e.hp = e.max = 7 + ctx.difficulty * 2;
      silhouette(e.obj, 'artillery');
    }
  }
}
export function chaseSceneryImpl(ctx: RuntimeDeps, dt: number, speed: number): void {
  const c = ctx.chase!;
  ctx.canyon.advance(dt, speed);
  // Coastal inlet rises naturally around the flight path; the ravine falls away into clouds.
  const terrainDistance = c.distance / COURSE_SCALE;
  const canyonHeight =
    -112 * (1 - T.MathUtils.smoothstep(terrainDistance, 380, 920)) -
    92 * T.MathUtils.smoothstep(terrainDistance, 3240, 4090);
  for (const g of ctx.canyon.strips) g.position.y = canyonHeight;
  const atSea = terrainDistance < 880;
  ctx.lighting.sea(atSea);
  ctx.ocean.visible = atSea;
  ctx.twilight.mesh.visible = !atSea;
  ctx.fleet.visible = false;
  if (atSea) {
    ctx.ocean.step(dt, speed, ctx.player.position, false, false);
    ctx.ocean.position.y = -3.5;
    ctx.ocean.u.ship.value.copy(ctx.chaseArt.ship.g.position);
  } else ctx.ocean.position.y = 0;
  ctx.routeTarget.set(
    terrainDistance < 900
      ? 0x617d8d
      : terrainDistance < 3400
        ? 0x75616b
        : terrainDistance < 4400
          ? 0x4e607d
          : 0x8396b9,
  );
  (ctx.scene.fog as T.FogExp2).density = terrainDistance > 3500 ? 0.0048 : 0.0032;
  if (c.tagged) {
    c.escapeAge += dt;
    ctx.chaseArt.update(c, ctx.clock, dt);
    if (c.escapeAge >= 2.7) ctx.finish(true);
    return;
  }
  if (ctx.hp <= 0) return;
  const events = c.step(dt, speed, ctx.player.position.x, ctx.player.position.y);
  if (events.failed) {
    ctx.finish(false);
    return;
  }
  if (events.charge) {
    ctx.arcadeAudio.horn();
    ctx.announce('CARRIER CHARGING RESERVE THRUST');
  }
  if (events.surge) {
    ctx.arcadeAudio.boost();
    ctx.arcadeAudio.flyby();
    ctx.bursts.shockwave(ctx.chaseArt.ship.g.position, true, 0xffa044);
    ctx.announce('CARRIER BURNING AWAY');
  }
  if (events.intercept) {
    ctx.announce('RESERVES EXHAUSTED • INTERCEPT NOW');
    ctx.arcadeAudio.freight();
    ctx.ring(0xffaf50);
    ctx.fires.ignite(ctx.chaseArt.ship.g.position, 4.8);
    ctx.cameraJuice.impact(0, -0.7, 0.42);
  }
  if (events.barrier === 'clear') {
    c.barrierClears++;
    ctx.addBoost(13, true);
    c.reward('THREAD THE NEEDLE • THRUST', 13);
    ctx.award(750);
    ctx.arcadeAudio.flyby();
    ctx.flightFx.evade(ctx.project(ctx.player.position));
  } else if (events.barrier === 'contact') {
    if (ctx.roll <= 0 && ctx.core.ram(1)) {
      c.barrierRams++;
      c.reward('BULKHEAD RAM • SHOCK DRIVE', 19);
      ctx.addBoost(28, true);
      ctx.award(1800);
      ctx.cameraJuice.impact(0, 1, 0.8);
      ctx.arcadeAudio.ram();
      ctx.ring(0x38ffdc);
      ctx.bursts.shockwave(ctx.player.position, true, 0x36ffef);
      ctx.fx(ctx.player.position, 32, true);
    } else {
      c.barrierHits++;
      ctx.hitPlayer(38, false);
      c.impact(true);
      ctx.boost = Math.max(0, ctx.boost - 22);
      c.reward('COLLISION • MOMENTUM LOST', 0);
      if (c.tagged) {
        c.tagged = false;
        events.tagged = false;
      }
      ctx.cameraJuice.impact(0, 1, 0.84);
      ctx.fx(ctx.player.position, 18);
      ctx.arcadeAudio.explosion(false);
    }
  }
  if (events.tailCue) {
    ctx.chaseThreatAim.copy(ctx.player.position);
    ctx.arcadeAudio.horn();
    ctx.announce('TAIL GUNS LOCKED • EVADE');
  }
  if (events.tailFire) {
    const origin = ctx.chaseArt.ship.g.position.clone();
    origin.y -= 4;
    origin.z += 21;
    for (let j = -2; j <= 2; j++) {
      const p = origin.clone().add(new T.Vector3(j * 4, 0, 0)),
        obj = ctx.shotMesh(ctx.hostileGeo, ctx.red, p);
      const target = ctx.chaseThreatAim.clone();
      target.x += j * 3.3;
      const v = target.sub(p).normalize().multiplyScalar(115);
      ctx.shots.push({ obj, v, damage: 19, hostile: true, life: 4 });
    }
    ctx.arcadeAudio.battery();
  }
  if (
    c.gateIndex < GATES.length &&
    c.gateIndex !== c.guardIndex &&
    GATES[c.gateIndex] - c.distance < 155 &&
    GATES[c.gateIndex] - c.distance > 65 &&
    !c.ready
  ) {
    c.guardIndex = c.gateIndex;
    const p = gateLayout(c.gateIndex).hot;
    ctx.spawnEnemy(
      p.x,
      p.y,
      -(GATES[c.gateIndex] - c.distance) + 22,
      c.gateIndex % 3 === 2 ? 1 : 0,
    );
    const guard = ctx.enemies[ctx.enemies.length - 1];
    guard.chaseGate = c.gateIndex;
    guard.hp = guard.max = guard.kind ? 7 + ctx.difficulty : 3 + ctx.difficulty;
    guard.shot = 0.85;
  }
  if (events.wave !== undefined) ctx.chaseWave(events.wave);
  if (events.leg !== undefined && !events.intercept) {
    ctx.arcadeAudio.horn();
    ctx.announce(LEGS[c.leg].name);
  }
  if (events.gate && events.gate !== 'miss') {
    const danger = events.gate === 'hot';
    ctx.addBoost(danger ? 38 : 23, true);
    c.reward(danger ? 'DANGER GATE • SURGE' : 'CHECKPOINT • THRUST', danger ? 19 : 11);
    if (danger) {
      ctx.core.gain(12);
      ctx.core.event('near');
    }
    ctx.award(danger ? 1500 : 500);
    ctx.ring(danger ? 0xffb94a : 0x56f3ff);
    ctx.flightFx.activate(ctx.project(ctx.player.position));
    ctx.bursts.shockwave(ctx.player.position, true, danger ? 0xffb94a : 0x56f3ff);
    ctx.arcadeAudio.flyby();
    ctx.chime('boost');
    ctx.cameraJuice.impact(0, 0.45, 0.24);
  } else if (events.gate === 'miss') {
    c.reward('GATE MISSED', 0);
    ctx.beep(190, 0.15, 'triangle', 0.045, 100);
  }
  if (events.sonic) {
    ctx.bursts.shockwave(ctx.player.position, true, 0xc5f4ff);
    ctx.arcadeAudio.boost();
    ctx.arcadeAudio.flyby();
    c.reward('SUPERSONIC', c.kick);
    ctx.cameraJuice.impact(0, -0.4, 0.45);
  }
  if (events.tagged) {
    ctx.retireFleet();
    ctx.award(5000);
    ctx.announce('TRACKER ATTACHED');
    ctx.arcadeAudio.freight();
    ctx.ring(0x63ffff);
    ctx.hp = Math.max(1, ctx.hp);
    c.escapeAge = 0;
  }
  ctx.chaseArt.update(c, ctx.clock, dt);
}
