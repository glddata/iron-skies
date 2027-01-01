// A bank belongs to the sortie. Roll, missile reload and Forge own separate state.
export class Crossfire {
  count = 0;
  captures = 0;
  released = 0;
  hits = 0;
  private lockout = 0;
  private pending = 0;
  private gap = 0;
  reset() {
    this.count =
      this.captures =
      this.released =
      this.hits =
      this.lockout =
      this.pending =
      this.gap =
        0;
  }
  advance(dt: number) {
    this.lockout = Math.max(0, this.lockout - dt);
    this.gap -= dt;
  }
  catchRound(distance: number, rolling: boolean) {
    if (rolling || distance < 1.6 || distance >= 3.4 || this.count >= 3 || this.lockout > 1e-6)
      return false;
    this.count++;
    this.captures++;
    this.lockout = 0.15;
    return true;
  }
  roll(hasTarget: boolean) {
    this.pending = hasTarget ? this.count : 0;
    this.gap = 0;
  }
  get due() {
    return this.pending > 0 && this.gap <= 1e-6;
  }
  take(hasTarget: boolean) {
    if (!this.due) return -1;
    if (!hasTarget) {
      this.pending = 0;
      return -1;
    }
    this.pending--;
    this.gap += 0.065;
    this.released++;
    return --this.count;
  }
}

// Three firing solutions per wagon. A destroyed battery cancels its own shots.
export const passes = [
  { at: 5, side: 1, offset: 2.5 },
  { at: 9, side: -1, offset: 2.5 },
  { at: 13, side: 1, offset: 2.5 },
  { at: 18, side: -1, offset: 4.4 },
  { at: 22, side: 1, offset: 4.4 },
  { at: 26, side: -1, offset: 4.8 },
  { at: 31, side: 1, offset: 4.8 },
  { at: 35, side: -1, offset: 5 },
  { at: 39, side: 1, offset: 5 },
];
export function eligible(dx: number, dy: number, dz: number, cosine: number, locked: boolean) {
  return (
    dz < -7 && dx * dx + dy * dy + dz * dz <= 10000 && (locked || cosine >= Math.cos(Math.PI / 12))
  );
}
