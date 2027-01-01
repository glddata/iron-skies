export const gains = {
  cannon: 2,
  boost: 0,
  reload: 0,
  missile: 5,
  near: 4,
  perfect: 10,
  ram: 15,
  formation: 8,
  heist: 10,
} as const;
type Event = keyof typeof gains;
const cap = (n: number) => Math.max(0, Math.min(100, n));
const cycle: Event[] = ['cannon', 'boost', 'reload', 'missile', 'ram'];
export class Reactor {
  shield = 50;
  heat = 0;
  hot = false;
  charge = 0;
  drive = 0;
  duration = 0;
  power = 0;
  ramCD = 0;
  guard = 0;
  time = 0;
  idle = 0;
  empty = 0;
  starts = 0;
  cycles = 0;
  ramCount = 0;
  private recent = new Map<Event, number>();
  private rotation = new Set<Event>();
  private last?: Event;
  private repeat = 0;
  get active() {
    return this.drive > 0;
  }
  get unleashed() {
    return this.active || this.power > 0;
  }
  get multiplier() {
    return this.active ? 2 : 1;
  }
  get variety() {
    return [1, 1, 1.25, 1.5, 2, 2.5, 3][Math.min(6, this.recent.size)];
  }
  get rollDelay() {
    return this.active ? 0.5 : this.charge >= 66 ? 1.15 : 1.5;
  }
  get rate() {
    return this.active ? 0.53 : this.power > 0 ? 0.68 : this.hot ? 2.6 : 1;
  }
  get boostRecovery() {
    return this.charge >= 33 ? 7 : 5;
  }
  gain(n: number) {
    this.shield = cap(this.shield + n * (this.charge >= 66 ? 1.25 : 1));
  }
  event(key: Event) {
    this.idle = 0;
    this.recent.set(key, this.time);
    this.repeat = key === this.last ? this.repeat + 1 : 0;
    this.last = key;
    if (cycle.includes(key)) this.rotation.add(key);
    let bonus = 0;
    if (this.rotation.size === cycle.length) {
      bonus = 20;
      this.cycles++;
      this.rotation.clear();
    }
    const points = (gains[key] * Math.max(0.25, 1 - this.repeat * 0.25) + bonus) * this.variety;
    if (this.active) return;
    this.charge = cap(this.charge + points);
    if (this.charge >= 100) {
      this.drive = this.duration = 8;
      this.starts++;
      this.heat = 0;
      this.hot = false;
      this.ramCD = 0;
    }
  }
  tick(dt: number, firing: boolean, low: boolean, empty: boolean) {
    this.time += dt;
    this.idle += dt;
    for (const [key, t] of this.recent) if (this.time - t > 6) this.recent.delete(key);
    this.power = Math.max(0, this.power - dt);
    this.guard = Math.max(0, this.guard - dt);
    this.ramCD = Math.max(0, this.ramCD - dt);
    if (this.active) {
      this.gain(dt * 6);
      this.drive = Math.max(0, this.drive - dt);
      if (!this.active) this.discharge();
    }
    if (this.idle > 6) {
      if (this.shield > 20) this.shield = Math.max(20, this.shield - dt * 3);
      if (!this.active) this.charge = cap(this.charge - dt * 3);
    }
    if (this.unleashed) this.heat = 0;
    else if (!firing || this.hot)
      this.heat = cap(
        this.heat - dt * (this.hot ? 26 : 43) * (low ? 1.45 : 1) * (this.charge >= 33 ? 1.3 : 1),
      );
    if (this.heat <= 35) this.hot = false;
    this.empty = empty ? this.empty + dt : 0;
    if (this.empty >= 12) {
      this.empty = 0;
      return true;
    }
    return false;
  }
  private discharge() {
    this.drive = this.charge = 0;
    this.rotation.clear();
    this.recent.clear();
    this.last = undefined;
  }
  volley() {
    if (!this.unleashed && !this.hot) {
      this.heat = cap(this.heat + 3.25);
      if (this.heat >= 100) this.hot = true;
    }
  }
  cost(kind: number) {
    return [15, 40, 50][kind] * (this.active ? 0.5 : 1);
  }
  canRam(kind: number) {
    return this.ramCD <= 0 && this.shield >= (kind === 0 ? 25 : 50) * (this.active ? 0.5 : 1);
  }
  ram(kind: number) {
    if (!this.canRam(kind)) return false;
    this.shield -= this.cost(kind);
    this.guard = 0.38;
    this.ramCD = 1.2;
    this.power = 3;
    this.heat = 0;
    this.hot = false;
    this.ramCount++;
    this.event('ram');
    return true;
  }
  absorb(n: number) {
    if (this.guard > 0) return 0;
    const hull = Math.max(0, n - this.shield);
    this.shield = cap(this.shield - n);
    if (hull > 0) {
      if (this.active) {
        this.drive = Math.max(0, this.drive - 1.5);
        if (!this.drive) this.discharge();
      } else this.charge = cap(this.charge - 15);
    }
    return hull;
  }
}

// The outer rim is forgiving horizontally, while rolls reserve the dodge action.
export function ramContact(
  core: Reactor,
  kind: number,
  dx: number,
  dy: number,
  bank: number,
  rolling: boolean,
) {
  if (rolling || !core.canRam(kind)) return false;
  const u = dx * Math.cos(bank) + dy * Math.sin(bank),
    v = dy * Math.cos(bank) - dx * Math.sin(bank);
  return (u / (core.active ? 5.9 : 4.9)) ** 2 + (v / 2.6) ** 2 <= 1;
}
