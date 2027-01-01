export const modes = [
  { name: 'Arcade', density: 1, speed: 1, warn: 1.8, score: 1 },
  { name: 'Veteran', density: 1.4, speed: 1.2, warn: 1.4, score: 1.5 },
  { name: 'Ace', density: 1.8, speed: 1.45, warn: 1.1, score: 2.5 },
];
export type Role = 'swarm' | 'lancer' | 'artillery' | 'hunter' | 'bulwark' | 'suppressor';
export function phase(fraction: number) {
  return fraction <= 0.15 ? 4 : fraction <= 0.4 ? 3 : fraction <= 0.7 ? 2 : 1;
}
export const health = { swarm: 1, lancer: 3, artillery: 5, hunter: 4, bulwark: 7, suppressor: 4 };
export type Readout = {
  x: number;
  y: number;
  hull: number;
  combo: number;
  drive: boolean;
  blocked: boolean;
  phase: number;
};
export class Director {
  sector = 0;
  next = 1;
  index = 0;
  low = 0;
  still = 0;
  rest = 0;
  lastX = 0;
  lastY = 0;
  lastHull = 100;
  rush = false;
  debt = 0;
  streak = 0;
  ramTime = 0;
  rating = 0;
  get mode() {
    return modes[this.rating];
  }
  ram() {
    this.ramTime = 9;
    if (++this.streak < 3) return false;
    this.streak = 0;
    return true;
  }
  decide(dt: number, stage: number, time: number, r: Readout): Role | undefined {
    if (stage !== this.sector) {
      this.sector = stage;
      this.next = stage === 3 ? 3 : 1;
      this.index = this.low = this.still = 0;
      this.lastHull = r.hull;
    }
    this.ramTime -= dt;
    if (this.ramTime <= 0) this.streak = 0;
    this.low = r.y < 3.2 ? this.low + dt : 0;
    if (Math.hypot(r.x - this.lastX, r.y - this.lastY) > 2) {
      this.still = 0;
      this.lastX = r.x;
      this.lastY = r.y;
    } else this.still += dt;
    if (this.lastHull - r.hull >= 10 || (r.hull < 30 && r.hull < this.lastHull)) this.rest = 4.5;
    this.lastHull = r.hull;
    this.rest -= dt;
    if (!r.drive) this.rush = false;
    if (r.blocked || this.rest > 0) return;
    if (r.drive && !this.rush) {
      this.rush = true;
      this.next = time + 3.6;
      return 'swarm';
    }
    if (time < this.next) return;
    const fast = r.combo >= 5 && r.hull > 60;
    this.next =
      time + (fast ? 4.3 : 6.1) / Math.sqrt(this.mode.density) / (1 + 0.1 * (r.phase - 1));
    const deck: Role[] =
      stage === 1
        ? ['swarm', 'lancer', 'artillery', 'bulwark', 'suppressor', 'hunter']
        : stage === 2
          ? ['lancer', 'suppressor', 'hunter', 'artillery', 'bulwark', 'swarm']
          : ['hunter', 'lancer', 'bulwark', 'artillery', 'swarm'];
    const card = deck[this.index++ % deck.length];
    if (this.index % 2 === 0) {
      if (this.low > 4) {
        this.low = 0;
        return 'artillery';
      }
      if (this.still > 4) {
        this.still = 0;
        return 'hunter';
      }
      if (fast) return 'lancer';
    }
    return card;
  }
  number(role: Role) {
    const base = role === 'swarm' ? 8 : role === 'suppressor' ? 3 : role === 'artillery' ? 1 : 2;
    this.debt += (base * (this.mode.density - 1)) / 2;
    const extra = Math.floor(this.debt);
    this.debt -= extra;
    return base + extra;
  }
}
