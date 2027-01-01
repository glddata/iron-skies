import {
  LEGS,
  GATES,
  gateLayout,
  timeString,
  METRES,
  ESCAPE_DISTANCE,
  TAG_TIME,
  BARRIERS,
  barrierLayout,
} from './breakneck';
import { coreWindow } from './pursuit';
import { checks, type Skill } from './mission';
import { finishAt, escapeAt } from './pursuit';
import * as T from 'three';
import { TRAINING_STEPS } from './tutorial';
import type { RuntimeContext } from './main';
type RuntimeDeps = Pick<
  RuntimeContext,
  | '$'
  | 'arcadeAudio'
  | 'award'
  | 'bank'
  | 'beep'
  | 'black'
  | 'bonusTime'
  | 'boosting'
  | 'bossDefeatTimer'
  | 'bossPhase'
  | 'callTimer'
  | 'camera'
  | 'chase'
  | 'chaseArt'
  | 'chasePanel'
  | 'clamp'
  | 'combo'
  | 'comboTimer'
  | 'commendTime'
  | 'convoy'
  | 'core'
  | 'director'
  | 'duel'
  | 'duelAt'
  | 'economy'
  | 'elapsed'
  | 'enemies'
  | 'flightPanel'
  | 'forge'
  | 'fork'
  | 'hp'
  | 'lamps'
  | 'laserCue'
  | 'lock'
  | 'mark'
  | 'maxMissiles'
  | 'missiles'
  | 'mission'
  | 'player'
  | 'project'
  | 'pursuit'
  | 'radioTime'
  | 'rival'
  | 'roll'
  | 'score'
  | 'scoreDisplay'
  | 'seaPanel'
  | 'stage'
  | 'state'
  | 'strikeTime'
  | 'tide'
  | 'touchHelp'
  | 'trainingInfo'
  | 'trainingStep'
>;

export function seaPanelImpl(ctx: RuntimeDeps, route: boolean): void {
  ctx.$('sector').textContent = [
    '',
    '01   OPEN WATER',
    ctx.tide.route ? '02   CRANE DECK' : '02   FLOOD CHANNEL',
    '03   LEVIATHAN',
  ][ctx.stage];
  const remaining = Math.ceil((ctx.stage === 1 ? 59 : 60) - ctx.elapsed);
  ctx.$('objective').textContent = route
    ? 'FLY THROUGH A GATE'
    : ctx.tide.escape
      ? 'FLY CLEAR'
      : ctx.stage === 1
        ? ctx.tide.sunk
          ? 'DESTROYER SUNK'
          : ctx.elapsed < 14
            ? 'INTERCEPT FIGHTERS'
            : ctx.elapsed < 22 && !ctx.tide.ready
              ? 'DIVE TO SKIP MISSILES'
              : 'SINK DESTROYER  ' + remaining + 's'
        : ctx.stage === 2 && ctx.duelAt >= 0
          ? ctx.duel
            ? 'KESTREL   ' + Math.max(0, Math.ceil(18 - ctx.duel.age)) + 's'
            : 'REGROUP'
          : ctx.stage === 2
            ? ctx.tide.sabotage
              ? 'SABOTAGE COMPLETE'
              : (ctx.elapsed < 29
                  ? ctx.elapsed > 8
                    ? 'CLEAR THE RIG FIELD'
                    : ctx.tide.route
                      ? 'CLIMB TO RADAR'
                      : 'SKIM BELOW PIPES'
                  : ctx.tide.route
                    ? 'BREAK RADAR'
                    : 'BREAK PUMPS') +
                '  ' +
                remaining +
                's'
            : ctx.elapsed < 10
              ? 'FORTRESS APPROACH'
              : ctx.bossPhase === 4
                ? 'MELTDOWN • FIRE AT WILL'
                : !ctx.tide.disarmed
                  ? 'BREAK EITHER BOW GUN'
                  : (ctx.tide.open ? 'HIT INTAKE  ' : 'SEALED  ') +
                    (ctx.tide.window + (ctx.tide.open ? 0 : 3) - ctx.tide.opened).toFixed(1) +
                    's';
  if (ctx.stage < 3)
    ctx.$('progress').style.width =
      (route || ctx.tide.resolved >= 0 ? 100 : (100 * ctx.elapsed) / (ctx.stage === 1 ? 59 : 60)) +
      '%';
  if (ctx.tide.ready && !route && !ctx.tide.escape && ctx.lock?.naval && ctx.lock.naval !== 'mast')
    ctx.$('skillHint').textContent =
      ctx.missiles || ctx.core.active ? 'SKIP READY' : 'ROLL TO RELOAD';
}
export function stuntImpl(ctx: RuntimeDeps, label: string, points: number): void {
  if (!ctx.stage) return;
  const before = ctx.score;
  ctx.award(points);
  ctx.bonusTime = 1.1;
  const b = ctx.$('bonus');
  b.textContent = label + '  +' + (ctx.score - before).toLocaleString('en-GB');
  b.hidden = false;
  b.getAnimations().forEach((a) => a.cancel());
  b.animate(
    [
      { opacity: 0, transform: 'translateY(8px)' },
      { opacity: 1, offset: 0.12 },
      { opacity: 1, offset: 0.78 },
      { opacity: 0, transform: 'translateY(-8px)' },
    ],
    1100,
  );
  ctx.beep(740, 0.14, 'triangle', 0.07, 1460);
}
export function announceImpl(ctx: RuntimeDeps, t: string): void {
  if (!ctx.laserCue.hidden) return;
  ctx.$('callout').textContent = t;
  ctx.$('callout').style.opacity = '1';
  ctx.callTimer = 2.2;
}
export function projectImpl(
  ctx: RuntimeDeps,
  p: T.Vector3,
): { x: number; y: number; visible: boolean } {
  const v = p.clone().project(ctx.camera);
  return {
    x: ((v.x + 1) * innerWidth) / 2,
    y: ((1 - v.y) * innerHeight) / 2,
    visible: v.z < 1 && v.z > -1 && Math.abs(v.x) < 1.1 && Math.abs(v.y) < 1.1,
  };
}
export function updateTrainingImpl(ctx: RuntimeDeps): void {
  const info = ctx.trainingInfo[ctx.trainingStep];
  ctx.$('trainingTitle').textContent = info.title;
  ctx.$('trainingDetail').textContent = matchMedia('(pointer:coarse)').matches
    ? ctx.touchHelp[ctx.trainingStep]
    : info.detail;
  ctx.$('training').hidden =
    ctx.stage !== 0 || ctx.trainingStep === 'route' || ctx.state !== 'play';
  ctx.$('trainingProgress').replaceChildren(
    ...TRAINING_STEPS.map((step, i) => {
      const dot = document.createElement('i');
      dot.className =
        i < TRAINING_STEPS.indexOf(ctx.trainingStep)
          ? 'done'
          : step === ctx.trainingStep
            ? 'current'
            : '';
      return dot;
    }),
  );
}
export function aceHudImpl(ctx: RuntimeDeps, dt: number): void {
  ctx.radioTime = Math.max(0, ctx.radioTime - dt);
  ctx.$('rookRadio').hidden = !ctx.radioTime || ctx.bossDefeatTimer >= 0;
  const cross = ctx.$('rookMark');
  cross.hidden = !ctx.rival.armed || ctx.bossDefeatTimer >= 0;
  if (!cross.hidden) {
    const q = ctx.project(ctx.mark);
    cross.style.left = q.x + 'px';
    cross.style.top = q.y + 'px';
  }
}
export function badgeImpl(ctx: RuntimeDeps, key: Skill): void {
  if (ctx.stage === 0 || !ctx.mission.claim(key)) return;
  const points = Math.round(500 * ctx.core.multiplier * ctx.director.mode.score);
  ctx.award(500);
  ctx.commendTime = 1.8;
  ctx.$('skillHint').textContent = key + '  +' + points;
  ctx.$('skills').classList.add('earned');
  ctx.beep(1080, 0.19, 'triangle', 0.04, 1580);
}
export function flightPanelImpl(ctx: RuntimeDeps): void {
  const route = ctx.fork && ctx.fork.chosen === undefined;
  const boss = ctx.enemies.find((e) => e.kind === 2 && e.hp > 0);
  const practice = ctx.enemies.find((e) => e.practice && e.hp > 0);
  const status = ctx.$('skills');
  status.hidden = ctx.stage === 0 || !!route;
  ctx.$('chainBar').hidden = ctx.combo < 2;
  ctx.$('chainTime').style.width = ctx.clamp(ctx.comboTimer * 20, 0, 100) + '%';
  ctx.$('chainBar').classList.toggle('short', ctx.comboTimer < 1.4);
  if (!status.hidden) {
    ctx.lamps.forEach((lamp, i) =>
      lamp.classList.toggle('lit', ctx.mission.skills.has(checks[i][0])),
    );
    status.classList.toggle('earned', ctx.commendTime > 0);
    const tip = ctx.$('skillHint');
    if (ctx.commendTime <= 0) {
      tip.textContent = practice
        ? ctx.core.canRam(0) && !ctx.roll
          ? 'RAM DRONE'
          : 'DODGE DRONE'
        : ctx.core.hot
          ? 'COOL CANNON'
          : ctx.forge.loaded
            ? ctx.forge.loaded === 1
              ? 'SALVO READY'
              : 'PIERCE READY'
            : ctx.forge.stored
              ? 'ROLL TO FORGE'
              : ctx.economy.armed && ctx.missiles < ctx.maxMissiles
                ? 'ROLL • RELOAD'
                : ctx.bank.count
                  ? 'RETURN  ' + ctx.bank.count + '/3'
                  : 'SKILLS  ' + ctx.mission.skills.size + '/5';
    }
  }
  ctx.$('boss').hidden = !boss;
  if (boss) {
    ctx.$('bossFill').style.width = (100 * boss.hp) / boss.max + '%';
    ctx.$('bossHP').textContent =
      'P' + ctx.bossPhase + '  ' + Math.ceil(boss.hp) + ' / ' + boss.max;
  }
  const leg =
    ctx.stage === 0
      ? 'TRAINING'
      : ctx.stage === 1
        ? 'FREIGHT'
        : ctx.stage === 2
          ? 'PURSUIT'
          : 'FORTRESS';
  ctx.$('sector').textContent = ctx.stage ? '0' + ctx.stage + ' / 03   ' + leg : leg;
  const sector = ctx.$('progress');
  const progress =
    ctx.stage === 0
      ? (TRAINING_STEPS.indexOf(ctx.trainingStep) + 1) / TRAINING_STEPS.length
      : ctx.stage === 3
        ? boss
          ? 1 - boss.hp / boss.max
          : ctx.bossDefeatTimer >= 0
            ? 1
            : 0
        : ctx.stage === 1
          ? ctx.pursuit.broken
            ? 0.96 + 0.01 * ctx.pursuit.exitAge
            : ctx.pursuit.time / finishAt
          : Math.min(0.97, ctx.elapsed / 41);
  sector.style.width = (route ? 100 : ctx.clamp(progress * 100, 0, 100)) + '%';
  ctx.$('objective').textContent = route
    ? 'CHOOSE A ROUTE'
    : ctx.stage === 0
      ? 'FLIGHT TRAINING'
      : ctx.stage === 3
        ? ctx.bossDefeatTimer >= 0
          ? 'WARDEN DOWN'
          : ctx.enemies.some((e) => e.linked && e.hp > 0)
            ? 'BREAK SHIELD RELAY'
            : 'DESTROY THE WARDEN'
        : ctx.stage === 1
          ? ctx.pursuit.broken
            ? 'FLY CLEAR'
            : ctx.pursuit.strike
              ? ctx.strikeTime >= coreWindow
                ? 'TRAIN ESCAPING'
                : 'HIT CORE   ' + (coreWindow - ctx.strikeTime).toFixed(1) + 's'
              : ctx.pursuit.time >= escapeAt
                ? 'TRAIN ESCAPING'
                : ctx.pursuit.time < 3
                  ? 'BREAK THE AMBUSH'
                  : ctx.pursuit.time < 5
                    ? 'DISARM THE TRAIN'
                    : 'BATTERIES  ' + ctx.convoy.destroyed + ' / 3'
          : ctx.rival.hull && (ctx.rival.sector < 2 || !ctx.rival.escaped)
            ? 'DOWN ROOK BEFORE HE FLEES'
            : practice
              ? 'SHIELD RAM DRILL'
              : 'INTERCEPT THE SQUADRON';
  if (ctx.black) ctx.seaPanel(!!route);
  if (boss && ctx.bossPhase === 4) ctx.$('objective').textContent = 'MELTDOWN • FIRE AT WILL';
}
export function reportImpl(ctx: RuntimeDeps): void {
  if (ctx.chase) {
    ctx.$('outcome').textContent =
      ctx.chase.gates +
      ' GATES • ' +
      ctx.chase.hot +
      ' DANGER ROUTES • ' +
      Math.round(ctx.chase.peak * METRES * 3.6) +
      ' KM/H';
    ctx.$('badges').textContent =
      'FLIGHT TIME ' +
      timeString(ctx.chase.time) +
      '   /   GAP ' +
      Math.round(ctx.chase.gap * METRES) +
      ' M';
    ctx.$('loadout').textContent = 'BREAKNECK • INTERCEPT TRIAL';
    ctx.$('practiceList').replaceChildren();
    return;
  }
  const outcome = [
    ctx.pursuit.broken ? 'TRAIN DOWN' : ctx.convoy.destroyed + ' / 3 GUNS',
    !ctx.rival.hull
      ? 'ROOK DOWN'
      : ctx.stage < 2
        ? 'ROOK AT LARGE'
        : ctx.rival.escaped
          ? 'ROOK ESCAPED'
          : 'ROOK ACTIVE',
  ];
  ctx.$('outcome').textContent = ctx.black
    ? [
        ctx.tide.sunk ? 'ESCORT SUNK' : 'ESCORT ACTIVE',
        ctx.tide.sabotage ? (ctx.tide.route ? 'RADAR DOWN' : 'PUMPS DOWN') : 'RIG INTACT',
        ctx.tide.skips + ' SKIPS',
      ].join(' / ')
    : outcome.join('    /    ');
  ctx.$('badges').textContent = ctx.mission.report;
  ctx.$('loadout').textContent = ctx.mission.kit.join('   /   ') || 'STANDARD LOADOUT';
  ctx.$('practiceList').replaceChildren(
    ...checks.map(([key, detail]) => {
      const row = document.createElement('div');
      const done = ctx.mission.skills.has(key);
      row.classList.toggle('done', done);
      const name = document.createElement('b');
      name.textContent = (done ? '◆ ' : '◇ ') + key;
      row.append(name, ctx.black && key === 'EVADE' ? 'Dodge a naval barrage' : detail);
      return row;
    }),
  );
}
export function updateHUDImpl(ctx: RuntimeDeps): void {
  ctx.flightPanel();
  if (ctx.chase) ctx.chasePanel();
  ctx.bonusTime -= 0.065;
  if (ctx.bonusTime <= 0) ctx.$('bonus').hidden = true;
  ctx.scoreDisplay =
    ctx.score - ctx.scoreDisplay < 5
      ? ctx.score
      : ctx.scoreDisplay + Math.ceil(0.48 * (ctx.score - ctx.scoreDisplay));
  ctx.$('score').textContent = String(ctx.scoreDisplay).padStart(6, '0');
  ctx.$('combo').textContent = '×' + ctx.combo;
  ctx.$('game').classList.toggle('boost-active', ctx.boosting);
  ctx.$('game').classList.toggle('critical', ctx.hp < 30);
  ctx.$('game').classList.toggle('reload-armed', ctx.economy.armed);
  ctx.$('warning').textContent = ctx.hp < 30 ? 'AIRFRAME CRITICAL' : '';
}
export function chasePanelImpl(ctx: RuntimeDeps): void {
  const c = ctx.chase!;
  const closed = c.closing >= 0;
  const urgent = c.gap > c.maxGap * 0.72 || c.remaining < 1700;
  ctx.$('sector').textContent = '2.5  /  ' + LEGS[c.leg].name;
  ctx.$('progress').style.width = 100 * (c.tagged ? 1 : Math.min(0.99, c.progress)) + '%';
  ctx.$('objective').textContent = c.tagged
    ? 'TRACKER ATTACHED'
    : c.ready
      ? 'ALIGN WITH BLUE TRACKING RING • HOLD SPEED'
      : LEGS[c.leg].goal;
  ctx.$('chaseGap').textContent = Math.round(c.gap * METRES).toLocaleString('en-GB');
  ctx.$('chaseSpeed').textContent = String(Math.round(c.speed * METRES * 3.6));
  ctx.$('chaseTime').textContent = timeString(c.time);
  ctx.$('chaseTrend').textContent = c.tagged
    ? 'INTERCEPTED'
    : c.ready
      ? 'TRACKING BAY OPEN'
      : c.surging
        ? '▲ ESCAPE BURN'
        : c.charging
          ? '▲ CHARGING THRUST'
          : closed
            ? '▼ CLOSING'
            : '▲ LOSING GROUND';
  ctx.$('chaseWindow').textContent = c.tagged
    ? 'TRACKER ATTACHED'
    : c.intercept
      ? 'INTERCEPT WINDOW OPEN'
      : 'INTERCEPT AT 75% • ' + Math.floor(c.progress * 100) + '%';
  ctx.$('chaseHUD').classList.toggle('critical', urgent);
  ctx.$('chaseHUD').classList.toggle('window-open', c.intercept);
  ctx.$('game').classList.toggle('carrier-surge', c.surging);
  ctx.$('game').classList.toggle('chase-terminal', c.intercept);
  ctx.$('chaseEscapeText').textContent =
    'ESCAPE RANGE ' + Math.round(c.remaining * METRES).toLocaleString('en-GB') + ' M';
  ctx.$('chaseHUD').classList.toggle('losing', !closed && !c.tagged);
  ctx.$('chaseHUD').classList.toggle('tagging', c.ready);
  ctx.$('chaseRange').style.width = 100 * Math.min(1, c.gap / c.maxGap) + '%';
  ctx.$('chaseEscape').style.width = (100 * c.remaining) / ESCAPE_DISTANCE + '%';
  ctx.$('chaseTag').style.width = Math.min(100, (c.tag / TAG_TIME) * 100) + '%';
  ctx.$('chaseReward').textContent = c.rewardTime > 0 ? c.lastReward : '';
  ctx.$('chaseReward').style.opacity = String(Math.min(1, c.rewardTime * 3));
  ctx.$('game').classList.toggle('mach', c.sonic);
}
export function chaseLabelsImpl(ctx: RuntimeDeps): void {
  const c = ctx.chase!,
    n = c.gateIndex < GATES.length ? GATES[c.gateIndex] - c.distance : 99999;
  const layout = gateLayout(c.gateIndex);
  for (const name of ['safe', 'hot'] as const) {
    const p = layout[name],
      el = ctx.$('chase-' + name),
      q = ctx.project(new T.Vector3(p.x, p.y + p.ry + 1, -n));
    el.hidden = c.tagged || n > 210 || n < 10 || !q.visible;
    el.style.left = q.x + 'px';
    el.style.top = q.y + 'px';
    el.classList.toggle(
      'aligned',
      Math.abs(ctx.player.position.x - p.x) < p.rx && Math.abs(ctx.player.position.y - p.y) < p.ry,
    );
  }
  const mark = ctx.$('carrierMark'),
    target = ctx.project(ctx.chaseArt.ship.g.position.clone().add(new T.Vector3(0, 10, 0)));
  mark.hidden = !target.visible || c.tagged || c.ready;
  mark.style.left = target.x + 'px';
  mark.style.top = target.y + 'px';
  mark.textContent = c.tailWarning
    ? '⚠ TAIL GUNS'
    : c.surging
      ? '▲ RESERVE BURN'
      : c.charging
        ? '◇ CHARGING'
        : c.intercept
          ? '◇ INTERCEPT'
          : '◇ CARRIER';
  mark.classList.toggle('urgent', c.surging || c.charging || c.tailWarning);
  const nBarrier = (BARRIERS[c.barrierIndex] ?? 99999) - c.distance,
    b = barrierLayout(c.barrierIndex, c.time, c.difficulty);
  const h = ctx.$('chaseHazard'),
    q = ctx.project(new T.Vector3(b.x, 16, -nBarrier));
  h.hidden = c.tagged || nBarrier > 205 || nBarrier < 10 || !q.visible;
  h.style.left = q.x + 'px';
  h.style.top = q.y + 'px';
  h.textContent =
    ctx.core.canRam(1) && ctx.roll <= 0 ? 'CLEAR SLOT / RAM READY' : 'CLEAR SLOT • DODGE';
  h.classList.toggle('armed', ctx.core.canRam(1) && ctx.roll <= 0);
}
export function transmitImpl(ctx: RuntimeDeps, line: string): void {
  ctx.$('rookLine').textContent = line;
  ctx.radioTime = 2.45;
  ctx.$('rookRadio').hidden = false;
  ctx.arcadeAudio.intercept();
}
