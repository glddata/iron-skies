// BREAKNECK V28. A real distance race: the carrier spends reserve thrust until
// the ion storm, then has to throttle down. The player has one intercept window.
export const COURSE_SCALE = 1.55;
export const COURSE_LENGTH = Math.round(4850 * COURSE_SCALE),
  INTERCEPT_START = Math.ceil(COURSE_LENGTH * 0.75);
export const ESCAPE_DISTANCE = Math.round(6550 * COURSE_SCALE),
  METRES = 4;
export const TAG_TIME = 0.95;
export const LEGS = [
  { name: 'COASTAL PURSUIT', goal: 'KEEP THE CARRIER ON RADAR', at: 0 },
  { name: 'BLOCKADE', goal: 'BREAK ESCORTS • SUSTAIN BOOST', at: 850 * COURSE_SCALE },
  { name: 'RAVINE RUN', goal: 'THREAD THE BULKHEADS • RAM IF CHARGED', at: 1900 * COURSE_SCALE },
  {
    name: 'STORM ASCENT',
    goal: 'HOLD ON • THEIR ENGINES ARE OVERHEATING',
    at: 3400 * COURSE_SCALE,
  },
  {
    name: 'TERMINAL VELOCITY',
    goal: 'CLOSE THE GAP BEFORE THE CARRIER ESCAPES',
    at: INTERCEPT_START,
  },
];
export const GATES = [390, 840, 1340, 1890, 2380, 2940, 3490, 4050, 4580, 5100, 5640, 6120].map(
  (d) => Math.round(d * COURSE_SCALE),
);
export const WAVES = [
  120, 550, 800, 1050, 1500, 1800, 2130, 2630, 2900, 3200, 3800, 4100, 4390, 4930, 5500, 6000,
].map((d) => Math.round(d * COURSE_SCALE));
// Telegraphed carrier bulkheads. Separate from refuelling gates so both are readable.
export const BARRIERS = [1160, 1670, 2690, 3090, 3700, 4280, 4760, 5340].map((d) =>
  Math.round(d * COURSE_SCALE),
);
export function barrierLayout(index: number, time: number, difficulty: number) {
  const side = index % 2 ? -1 : 1;
  return { x: side * (8 + 4 * Math.sin(time * 1.1 + index * 0.72)), half: 6.6 - difficulty * 0.65 };
}
export type Route = 'safe' | 'hot';
export function gateLayout(index: number) {
  const side = index % 2 === 0 ? -1 : 1;
  return {
    safe: { x: side * 10, y: 11, rx: 8, ry: 4.2 },
    hot: { x: -side * 11, y: index >= 6 ? 8 : 4.8, rx: 6.5, ry: 3.4 },
  };
}
export function gateRoute(index: number, x: number, y: number): Route | undefined {
  const layout = gateLayout(index);
  for (const name of ['hot', 'safe'] as const) {
    const p = layout[name];
    if (Math.abs(x - p.x) <= p.rx && Math.abs(y - p.y) <= p.ry) return name;
  }
}
export function desiredSpeed(
  boost: boolean,
  overdrive: boolean,
  brake: boolean,
  kick: number,
  stall: number,
) {
  return Math.max(
    14,
    (brake ? 23 : boost ? (overdrive ? 105 : 86) : 40) +
      Math.min(19, Math.max(0, kick)) -
      Math.max(0, stall) * 13,
  );
}
export function bestKey(mode: number) {
  return 'iron-breakneck-v28-time-' + mode;
}
export const timeString = (t: number) => {
  const ticks = Math.round(t * 10);
  return Math.floor(ticks / 600) + ':' + ((ticks % 600) / 10).toFixed(1).padStart(4, '0');
};
export class Breakneck {
  distance = 0;
  carrier = 345;
  time = 0;
  speed = 40;
  closing = -58;
  kick = 0;
  stall = 0;
  carrierVelocity = 98;
  intercept = false;
  charging = false;
  surging = false;
  tailClock = 0;
  tailWarning = false;
  gates = 0;
  hot = 0;
  missed = 0;
  gateIndex = 0;
  guardIndex = -1;
  waveIndex = 0;
  peak = 40;
  tag = 0;
  leg = 0;
  barrierIndex = 0;
  barrierHits = 0;
  barrierRams = 0;
  barrierClears = 0;
  sonic = false;
  tagged = false;
  failed = false;
  destroyed = false;
  escapeAge = 0;
  lastReward = '';
  rewardTime = 0;
  difficulty: number;
  constructor(difficulty = 0) {
    this.difficulty = Math.max(0, Math.min(2, difficulty));
  }
  get gap() {
    return Math.max(22, this.carrier - this.distance);
  }
  get carrierSpeed() {
    return this.carrierVelocity;
  }
  get maxGap() {
    return [1750, 1580, 1450][this.difficulty];
  }
  get remaining() {
    return Math.max(0, ESCAPE_DISTANCE - this.carrier);
  }
  get ready() {
    return this.intercept && this.gap <= 64;
  }
  get result() {
    return this.destroyed
      ? 'destroyed'
      : this.failed
        ? 'escaped'
        : this.tagged
          ? 'intercepted'
          : 'racing';
  }
  get progress() {
    return Math.min(1, this.distance / COURSE_LENGTH);
  }
  get escapeProgress() {
    return Math.min(1, this.carrier / ESCAPE_DISTANCE);
  }
  reward(label: string, kick: number) {
    this.kick = Math.min(19, Math.max(this.kick, kick));
    this.lastReward = label;
    this.rewardTime = 1.25;
  }
  impact(major = false) {
    this.stall = Math.max(this.stall, major ? 2.6 : 1.55);
    this.kick = 0;
    this.tag = 0;
  }
  step(dt: number, speed: number, x: number, y: number) {
    const events: {
      gate?: Route | 'miss';
      wave?: number;
      leg?: number;
      sonic?: boolean;
      tagged?: boolean;
      failed?: boolean;
      intercept?: boolean;
      charge?: boolean;
      surge?: boolean;
      barrier?: 'clear' | 'contact';
      tailCue?: boolean;
      tailFire?: boolean;
    } = {};
    if (this.tagged || this.failed || this.destroyed) return events;
    dt = Math.max(0, Math.min(0.1, dt));
    if (!dt) return events;
    this.time += dt;
    this.rewardTime = Math.max(0, this.rewardTime - dt);
    this.kick = Math.max(0, this.kick - dt * 7);
    this.stall = Math.max(0, this.stall - dt);
    this.speed = speed;
    this.peak = Math.max(this.peak, speed);
    this.distance += speed * dt;
    const entering = !this.intercept && this.distance >= INTERCEPT_START;
    if (entering) {
      this.intercept = true;
      events.intercept = true;
      this.tailClock = 0;
    }
    const pulse = this.time % 12,
      charging = !this.intercept && pulse >= 7.6 && pulse < 9.4;
    const surging = !this.intercept && pulse >= 9.4;
    if (charging && !this.charging) events.charge = true;
    if (surging && !this.surging) events.surge = true;
    this.charging = charging;
    this.surging = surging;
    // Visible afterburner reserve. A very fast pilot can force an emergency burn,
    // but cannot reach the carrier while those reserves remain.
    const reserveSeparation = 270 + 180 * Math.min(1, this.distance / INTERCEPT_START);
    const base = this.intercept ? [47, 51, 55][this.difficulty] : [98, 100, 103][this.difficulty];
    const pulsePower = this.intercept ? (pulse >= 10 ? 15 : 0) : surging ? 22 : charging ? 5 : 0;
    const oldCarrier = this.carrier;
    const speedGoal =
      !this.intercept && this.carrier - this.distance < reserveSeparation + 70
        ? Math.max(base + pulsePower, speed + 7)
        : base + pulsePower;
    // Velocity is derived from actual travel, including the emergency reserve floor.
    this.carrier = Math.max(
      this.carrier + speedGoal * dt,
      this.distance + (this.intercept ? 22 : reserveSeparation),
    );
    this.carrierVelocity = (this.carrier - oldCarrier) / dt;
    this.closing = speed - this.carrierVelocity;
    if (this.gateIndex < GATES.length && this.distance >= GATES[this.gateIndex]) {
      const route = gateRoute(this.gateIndex, x, y);
      this.gateIndex++;
      if (route) {
        this.gates++;
        if (route === 'hot') this.hot++;
        events.gate = route;
      } else {
        this.missed++;
        events.gate = 'miss';
      }
    }
    if (this.barrierIndex < BARRIERS.length && this.distance >= BARRIERS[this.barrierIndex]) {
      const b = barrierLayout(this.barrierIndex++, this.time, this.difficulty);
      events.barrier = Math.abs(x - b.x) <= b.half - 0.6 ? 'clear' : 'contact';
    }
    if (this.waveIndex < WAVES.length && this.distance >= WAVES[this.waveIndex])
      events.wave = this.waveIndex++;
    let next = 0;
    for (let j = 1; j < LEGS.length; j++) if (this.distance >= LEGS[j].at) next = j;
    if (next !== this.leg) {
      this.leg = next;
      events.leg = next;
    }
    if (speed >= 86 && !this.sonic) {
      this.sonic = true;
      events.sonic = true;
    } else if (speed < 74) this.sonic = false;
    // Only fire the carrier's defensive guns when the player is close enough.
    if (this.intercept && this.gap <= 320) {
      this.tailClock += dt;
      const cycle = [5.1, 4.5, 3.9][this.difficulty];
      if (this.tailClock >= cycle - 1.1 && !this.tailWarning) {
        this.tailWarning = true;
        events.tailCue = true;
      }
      if (this.tailClock >= cycle) {
        this.tailClock = 0;
        this.tailWarning = false;
        events.tailFire = true;
      }
    } else {
      this.tailClock = 0;
      this.tailWarning = false;
    }
    if (this.ready && speed >= 65 && Math.abs(x) <= 6.5 && Math.abs(y - 7) <= 3.6) this.tag += dt;
    else this.tag = Math.max(0, this.tag - dt * 2.5);
    // An escape deadline takes priority over a simultaneous tag.
    if (this.carrier >= ESCAPE_DISTANCE || this.gap > this.maxGap) {
      this.failed = true;
      events.failed = true;
    } else if (this.tag >= TAG_TIME) {
      this.tagged = true;
      events.tagged = true;
    }
    return events;
  }
  grade(won: boolean) {
    if (!won) return 'D';
    return this.time < 93 && this.hot >= 4 && this.barrierHits === 0
      ? 'S'
      : this.time < 108 && this.gates >= 5
        ? 'A'
        : this.time < 135
          ? 'B'
          : 'C';
  }
}
