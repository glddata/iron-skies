export class Tide {
  meltdown = false;
  crossed = false;
  sink = 0;
  skim = 0;
  grace = 0;
  skips = 0;
  sunk = false;
  route = 0;
  sabotage = false;
  escape = 0;
  entered = 0;
  opened = -1;
  next = 8;
  high = true;
  wave = 1;
  lastBeat = -1;
  disarmed = 0;
  resolved = -1;
  salvos = 0;
  get ready() {
    return this.grace > 0;
  }
  get window() {
    return this.sabotage && !this.route ? 8 : 6;
  }
  get silent() {
    return this.sabotage && !!this.route;
  }
  get open() {
    return this.meltdown || (this.opened >= 0 && this.opened < this.window);
  }
  fly(y: number, dt: number) {
    const before = this.ready;
    if (y < 2.8) {
      this.skim += dt;
      if (this.skim >= 0.45) this.grace = 0.25;
    } else {
      this.skim = 0;
      this.grace = Math.max(0, this.grace - dt);
    }
    return this.ready && !before;
  }
  advance(dt: number) {
    if (this.opened >= 0) this.opened = (this.opened + dt) % (this.window + 3);
  }
  safe(y: number) {
    return this.high ? y < 6 : y > 9;
  }
  enter(stage: number) {
    this.sink = 0;
    this.entered = stage;
    this.wave = stage === 3 && this.silent ? 19 : stage === 3 ? 8 : 1;
    this.next = stage === 3 ? 7 : stage === 2 ? (this.sunk ? 18 : 10) : 8;
    this.high = stage !== 2 || !this.route;
    this.lastBeat = -1;
    this.salvos = 0;
    this.resolved = -1;
  }
}
