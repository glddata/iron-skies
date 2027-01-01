import { canOffer } from './mission';
import { Reactor } from './reactor';
import * as T from 'three';
import { ROUTE, gateX, containingGate, crossGate, type RouteSide } from './routes';
import { advanceTraining, type TrainingEvent } from './tutorial';
import { CombatEconomy } from './combat';
import type { RuntimeContext, Upgrade, Gate } from './main';
type RuntimeDeps = Pick<
  RuntimeContext,
  | '$'
  | 'applyRoute'
  | 'beep'
  | 'bestCombo'
  | 'black'
  | 'boost'
  | 'boostEmpty'
  | 'box'
  | 'chain'
  | 'chooseUpgrade'
  | 'clamp'
  | 'clock'
  | 'combo'
  | 'comboTimer'
  | 'core'
  | 'economy'
  | 'elapsed'
  | 'fireCd'
  | 'flareWorld'
  | 'flightFx'
  | 'forge'
  | 'fork'
  | 'gateFrame'
  | 'hp'
  | 'kills'
  | 'lock'
  | 'loopCount'
  | 'maxMissiles'
  | 'missileCd'
  | 'missiles'
  | 'mission'
  | 'player'
  | 'poly'
  | 'project'
  | 'releaseShot'
  | 'ring'
  | 'roll'
  | 'rollCooldown'
  | 'routeColours'
  | 'routeRewardTimer'
  | 'routeTarget'
  | 'scene'
  | 'score'
  | 'scoreDisplay'
  | 'shake'
  | 'shots'
  | 'slowTime'
  | 'spawnCd'
  | 'spawnEnemy'
  | 'stage'
  | 'tide'
  | 'train'
  | 'trainSide'
  | 'trainingComplete'
  | 'trainingLock'
  | 'trainingSpawn'
  | 'trainingStep'
  | 'updateHUD'
  | 'updateTraining'
  | 'upgrades'
  | 'visualFork'
  | 'wasBoosting'
>;

export function startTrainingImpl(ctx: RuntimeDeps): void {
  ctx.trainingStep = 'aim';
  ctx.trainingLock = 0;
  ctx.trainingSpawn = 0;
  ctx.spawnEnemy(6, 7, -65);
  ctx.updateTraining();
}
export function trainImpl(ctx: RuntimeDeps, event: TrainingEvent): void {
  if (ctx.stage !== 0) return;
  const next = advanceTraining(ctx.trainingStep, event);
  if (next === ctx.trainingStep) return;
  if (next === 'complete') {
    ctx.trainingComplete = true;
    try {
      localStorage.setItem('iron-skies-trained', 'yes');
    } catch {}
    ctx.$('training').hidden = true;
    return;
  }
  ctx.trainingStep = next;
  ctx.trainingLock = 0;
  ctx.updateTraining();
  ctx.beep(580, 0.18, 'triangle', 0.08, 950);
  if (next === 'missile') ctx.trainingSpawn = 0.7;
  if (next === 'boost') {
    ctx.economy = new CombatEconomy();
    ctx.boost = Math.max(ctx.boost, 65);
    ctx.missiles = Math.min(ctx.missiles, ctx.maxMissiles - 2);
  }
  if (next === 'route') {
    ctx.chooseUpgrade();
  }
}
export function clearForkImpl(ctx: RuntimeDeps): void {
  if (ctx.fork) {
    ctx.scene.remove(ctx.fork.group);
    const mats = new Set<T.Material>();
    ctx.fork.group.traverse((o) => {
      if (o instanceof T.Mesh) {
        o.geometry.dispose();
        if (Array.isArray(o.material)) o.material.forEach((m) => mats.add(m));
        else mats.add(o.material);
      }
    });
    mats.forEach((m) => m.dispose());
    ctx.fork = undefined;
  }
  ctx.$('game').classList.remove('choosing-route');
  ctx.$('routeSigns').hidden = true;
  ctx.$('routeAward').hidden = true;
  ctx.routeRewardTimer = 0;
}
export function gateFrameImpl(
  ctx: RuntimeDeps,
  group: T.Group,
  side: RouteSide,
  upgrade: Upgrade,
): Gate {
  const colour = ctx.routeColours[side],
    g = new T.Group();
  g.position.set(gateX(side), ROUTE.centerY, 0);
  group.add(g);
  const m = new T.MeshBasicMaterial({
    color: colour.hex,
    transparent: true,
    opacity: 0.95,
    depthWrite: false,
  });
  if (ctx.black) m.color.setRGB(5, 2.5, 0.22);
  const post = new T.MeshStandardMaterial({
    color: 0x9a754a,
    flatShading: true,
    roughness: 0.35,
    metalness: 0.6,
  });
  const halo = new T.MeshBasicMaterial({
    color: colour.hex,
    transparent: true,
    opacity: 0.15,
    blending: T.AdditiveBlending,
    depthWrite: false,
  });
  const rw = ROUTE.halfWidth,
    rh = ROUTE.halfHeight;
  // Thick metallic frame with luminous inner edges and luminous outer aura.
  for (const sx of [-1, 1]) {
    ctx.box(0.74, rh * 2 + 0.9, 0.9, post, [sx * (rw + 0.36), 0, 0], g);
    ctx.box(0.44, rh * 2, 0.44, m, [sx * rw, 0, 0.48], g);
    ctx.box(1.15, rh * 2 + 0.4, 0.25, halo, [sx * rw, 0, 0.63], g);
    // Clipped corner lights.
    for (const sy of [-1, 1]) {
      ctx.box(1.75, 0.28, 0.45, m, [sx * (rw - 0.7), sy * rh, 0.5], g);
      ctx.box(0.28, 1.6, 0.45, m, [sx * rw, sy * (rh - 0.7), 0.5], g);
    }
  }
  for (const sy of [-1, 1]) {
    ctx.box(rw * 2 + 1.4, 0.72, 0.9, post, [0, sy * (rh + 0.36), 0], g);
    ctx.box(rw * 2, 0.44, 0.44, m, [0, sy * rh, 0.48], g);
    ctx.box(rw * 2, 0.95, 0.25, halo, [0, sy * rh, 0.63], g);
  }
  // Layered chevrons on the canyon floor lead through the gate.
  for (let z = 8; z <= 72; z += 12) {
    for (const sx of [-1, 1]) {
      const chevron = ctx.box(0.33, 0.05, 4.3, m, [sx * 2.1, ctx.black ? -6.6 : -9.8, z], g);
      chevron.rotation.y = sx * 0.52;
    }
  }
  for (const sx of [-1, 1]) {
    ctx.box(0.18, 0.08, 115, halo, [sx * (rw - 0.7), -9.83, 8], g);
    ctx.box(0.1, 0.08, 110, m, [sx * (rw - 0.7), -9.79, 8], g);
  }
  // Short, spaced approach frames increase depth perception.
  for (const z of [18, 36]) {
    for (const sx of [-1, 1]) {
      ctx.box(0.13, 13, 0.12, halo, [sx * rw, -0.5, z], g);
    }
    ctx.box(rw * 2, 0.15, 0.12, halo, [0, rh, z], g);
  }
  return { mesh: g, material: m, color: colour.hex, accent: colour.css, side, upgrade };
}
export function chooseUpgradeImpl(ctx: RuntimeDeps): void {
  ctx.forge.clearWakes();
  if (ctx.fork) return;
  const available = ctx.upgrades.filter((u) => canOffer(u.name, ctx.hp, ctx.chain));
  for (let i = available.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [available[i], available[j]] = [available[j], available[i]];
  }
  // Keep flight active; remove residual hostile projectiles before the choice.
  ctx.shots.forEach((s) => ctx.releaseShot(s.obj));
  ctx.shots = [];
  ctx.lock = undefined;
  const group = new T.Group();
  group.position.z = ROUTE.startZ;
  ctx.scene.add(group);
  const rock = new T.MeshStandardMaterial({
    color: 0x58334f,
    roughness: 1,
    flatShading: true,
    side: T.DoubleSide,
  });
  // A central isolated canyon spine splits the path into two openings.
  // It starts just beyond the entrance and slopes upwards to a long natural divider.
  const spine = ctx.poly(
    [
      -2, -2, 12, 2, -2, 12, 0, 4, 7, -3, -2, -13, 3, -2, -13, -1, 22, -11, 2, 18, -23, -3, -2, -65,
      3, -2, -65, 0, 10, -65,
    ],
    [
      0, 1, 2, 0, 2, 5, 0, 5, 3, 1, 4, 5, 1, 5, 2, 3, 5, 6, 3, 6, 7, 4, 8, 6, 4, 6, 5, 7, 6, 9, 7,
      9, 8, 8, 9, 6, 3, 7, 8, 3, 8, 4,
    ],
    rock,
    group,
  );
  spine.visible = !ctx.black;
  const gate0 = ctx.gateFrame(group, 0, available[0]),
    gate1 = ctx.gateFrame(group, 1, available[1]);
  ctx.fork = { group, gates: [gate0, gate1], misses: 0 };
  for (const gate of ctx.fork.gates) {
    const el = ctx.$('route' + gate.side);
    el.style.setProperty('--route', gate.accent);
    el.querySelector('span')!.textContent =
      ctx.black && ctx.stage === 1
        ? gate.side
          ? 'RADAR • FEWER FIGHTERS'
          : 'PUMPS • +2s INTAKE'
        : gate.side
          ? 'RIGHT ROUTE'
          : 'LEFT ROUTE';
    el.querySelector('b')!.textContent = gate.upgrade.name.toUpperCase();
    el.querySelector('small')!.textContent = gate.upgrade.desc;
  }
  ctx.$('routeSigns').hidden = false;
  ctx.$('game').classList.add('choosing-route');
  ctx.$('routeInstruction').textContent = 'FLY THROUGH A GATE';
  ctx.visualFork();
  ctx.beep(260, 0.4, 'triangle', 0.07, 650);
  ctx.updateHUD();
}
export function applyRouteImpl(ctx: RuntimeDeps, side: RouteSide): void {
  if (!ctx.fork || ctx.fork.chosen !== undefined) return;
  const gate = ctx.fork.gates[side];
  ctx.fork.chosen = side;
  if (ctx.stage === 0) {
    ctx.scoreDisplay = 0;
    ctx.score = ctx.kills = ctx.comboTimer = ctx.loopCount = 0;
    ctx.combo = ctx.bestCombo = 1;
    ctx.missiles = 3;
    ctx.boost = 75;
    ctx.core = new Reactor();
    ctx.rollCooldown = ctx.roll = ctx.fireCd = ctx.missileCd = 0;
    ctx.economy = new CombatEconomy();
  }
  if (ctx.black && ctx.stage === 1) ctx.tide.route = side;
  gate.upgrade.apply();
  ctx.mission.kit.push(gate.upgrade.name);
  ctx.$('routeSigns').hidden = true;
  ctx.$('game').classList.remove('choosing-route');
  const award = ctx.$('routeAward');
  award.style.setProperty('--route', gate.accent);
  ctx.$('routeAwardName').textContent = gate.upgrade.name.toUpperCase();
  ctx.$('routeAwardEffect').textContent = gate.upgrade.desc;
  award.hidden = false;
  award.classList.remove('arrive');
  void award.offsetWidth;
  award.classList.add('arrive');
  ctx.routeRewardTimer = 1.55;
  // A full-screen colour wash, large expanding shockwave, spark burst and a sustained stinger.
  ctx.$('routeFlash').style.setProperty('--route', gate.accent);
  ctx.$('routeFlash').classList.remove('burst');
  void ctx.$('routeFlash').offsetWidth;
  ctx.$('routeFlash').classList.add('burst');
  ctx.flightFx.routeReward(ctx.project(ctx.player.position), gate.accent);
  ctx.ring(gate.color);
  ctx.flareWorld(ctx.player.position, true);
  ctx.shake = 0.6;
  ctx.slowTime = 0.32;
  ctx.beep(230, 0.18, 'triangle', 0.08, 460);
  setTimeout(() => ctx.beep(460, 0.18, 'triangle', 0.08, 920), 100);
  setTimeout(() => ctx.beep(680, 0.4, 'triangle', 0.09, 1360), 205);
  // Same simulation continues, without a state transition, overlay or input lock.
  if (ctx.stage === 0) {
    ctx.trainSide = side === 0 ? -1 : 1;
    ctx.train('gate');
  }
  ctx.stage++;
  ctx.elapsed = 0;
  ctx.spawnCd = 2.7;
  if (ctx.stage > 1) ctx.missiles = Math.min(ctx.maxMissiles, ctx.missiles + 3);
  ctx.boost = Math.max(ctx.boost, 65);
  ctx.boostEmpty = false;
  ctx.wasBoosting = false;
  ctx.routeTarget.set(
    ctx.stage === 1
      ? side === 0
        ? 0xb99480
        : 0xb67e64
      : ctx.stage === 2
        ? side === 0
          ? 0x87738f
          : 0xb17b83
        : side === 0
          ? 0x77879c
          : 0xa57890,
  );
  ctx.updateHUD();
}
export function updateForkImpl(ctx: RuntimeDeps, dt: number, speed: number): void {
  if (!ctx.fork) return;
  const old = ctx.fork.group.position.z;
  // Give a pilot who is still in the middle a little extra decision time.
  ctx.fork.group.position.z += dt * speed;
  if (ctx.fork.chosen === undefined) {
    const result = crossGate(
      old,
      ctx.fork.group.position.z,
      ctx.player.position.x,
      ctx.player.position.y,
    );
    if (result.crossed) {
      if (result.selected !== undefined) ctx.applyRoute(result.selected);
      else {
        // Only physical passage counts. Replay the same two options rather than auto-picking.
        ctx.fork.misses++;
        ctx.fork.group.position.z = ROUTE.startZ * 0.75;
        ctx.$('routeInstruction').textContent = 'MISSED GATE · TRY AGAIN';
        ctx.beep(120, 0.3, 'triangle', 0.07, 75);
      }
    }
  } else {
    const selected = ctx.fork.chosen;
    ctx.fork.gates.forEach((g) => {
      g.material.opacity =
        g.side === selected ? Math.max(0.15, 1 - ctx.fork!.group.position.z / 95) : 0.16;
    });
    if (ctx.fork.group.position.z > 90) {
      const saved = ctx.routeRewardTimer;
      const award = ctx.$('routeAward');
      const wasHidden = award.hidden;
      ctx.scene.remove(ctx.fork.group);
      const mats = new Set<T.Material>();
      ctx.fork.group.traverse((o) => {
        if (o instanceof T.Mesh) {
          o.geometry.dispose();
          if (Array.isArray(o.material)) o.material.forEach((m) => mats.add(m));
          else mats.add(o.material);
        }
      });
      mats.forEach((m) => m.dispose());
      ctx.fork = undefined;
      ctx.routeRewardTimer = saved;
      award.hidden = wasHidden;
    }
  }
}
export function visualForkImpl(ctx: RuntimeDeps): void {
  if (!ctx.fork || ctx.fork.chosen !== undefined) return;
  const inside = containingGate(ctx.player.position.x, ctx.player.position.y);
  for (const gate of ctx.fork.gates) {
    const label = ctx.$('route' + gate.side),
      p = ctx.project(
        new T.Vector3(
          gateX(gate.side),
          ROUTE.centerY + ROUTE.halfHeight + 2,
          ctx.fork.group.position.z,
        ),
      );
    // Labels stay separated at long range, but follow their respective portal.
    const lo = gate.side === 0 ? innerWidth * 0.235 : innerWidth * 0.735,
      hi = gate.side === 0 ? innerWidth * 0.265 : innerWidth * 0.765;
    label.style.left = ctx.clamp(p.x, lo, hi) + 'px';
    label.style.top = ctx.clamp(p.y, innerHeight * 0.32, innerHeight * 0.42) + 'px';
    label.classList.toggle('lined-up', inside === gate.side);
    gate.material.opacity =
      inside === gate.side ? 1 : 0.78 + 0.18 * Math.sin(ctx.clock * 4 + gate.side);
  }
}
