export const coreWindow = 7,
  departure = coreWindow + 1.35;
// The rail clock controls only scenery and encounter cues. Bullets, flight and
// cooldowns always use simulation time. A disarmed carriage shortens its own act.
export const gunsAt = [5, 18, 31];
export const escapeAt = 44;
export const finishAt = 49;
export class Pursuit {
  time = 0;
  nextEscort = 0.25;
  strike = false;
  broken = false;
  exitAge = 0;
  rally = false;
  surged = false;
  blasts = 0;
  step(dt: number, down: boolean[], clear: boolean) {
    if (this.strike || this.time >= escapeAt) {
      this.exitAge += dt;
      this.time =
        escapeAt +
        Math.min(5, this.exitAge * (this.broken ? 1.25 : this.strike ? 5 / departure : 1));
      return;
    }
    const i = this.time < 5 ? -1 : this.time < 18 ? 0 : this.time < 31 ? 1 : 2;
    const accelerate = i < 0 ? clear && this.time > 1.5 : down[i] && this.time > gunsAt[i] + 2;
    this.time += dt * (accelerate ? (clear ? 4 : 2.2) : 1);
    if (down.every(Boolean)) {
      this.strike = true;
      this.time = escapeAt;
    } else if (this.time >= escapeAt) this.time = escapeAt;
  }
  wreck() {
    this.broken = true;
    this.exitAge = 0;
  }
  // Separate cadence from rail motion so rushing a wagon never stacks waves.
  escort(now: number, live: number, combo: number, hp: number, drive: boolean) {
    if (!drive) this.surged = false;
    if (
      this.time >= 41 ||
      live >= 4 ||
      (now < this.nextEscort && !(drive && !this.surged && live < 2))
    )
      return 0;
    if (hp < 30 && live > 0) return 0;
    const surge = drive && !this.surged;
    if (surge) this.surged = true;
    const elite = !surge && combo >= 8 && !this.rally && hp >= 30;
    if (elite) this.rally = true;
    this.nextEscort = now + (hp < 30 ? 6.2 : drive ? 3.2 : 4.4);
    return surge ? 5 : elite ? 4 : 3;
  }
}
