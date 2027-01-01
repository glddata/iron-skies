// A single physical socket. Ordinary ammunition and the reload charge are independent.
export class Forge {
  stored = 0;
  loaded = 0;
  wakes = Array.from({ length: 12 }, () => ({ x: 0, y: 0, z: 999, kind: 0 }));
  drop(x: number, y: number, z: number, kind: number) {
    if (z >= 0 || this.stored || this.loaded) return;
    const w = this.wakes.find((w) => !w.kind);
    if (w) Object.assign(w, { x, y, z, kind });
  }
  tick(dt: number, speed: number, x: number, y: number, boosting: boolean) {
    let nearest = Infinity,
      pick = 0;
    for (const w of this.wakes) {
      if (!w.kind) continue;
      w.z += speed * dt;
      if (w.z < 0) continue;
      const kind = w.kind;
      w.kind = 0;
      w.z = 999;
      const distance = Math.hypot(x - w.x, y - w.y);
      if (boosting && distance <= 4 && distance < nearest && !this.stored && !this.loaded) {
        pick = kind;
        nearest = distance;
      }
    }
    if (pick) {
      this.stored = pick;
      this.clearWakes();
    }
    return pick;
  }
  clearWakes() {
    for (const w of this.wakes) {
      w.kind = 0;
      w.z = 999;
    }
  }
  roll() {
    if (!this.stored || this.loaded) return 0;
    this.loaded = this.stored;
    this.stored = 0;
    return this.loaded;
  }
  fire() {
    const kind = this.loaded;
    this.loaded = 0;
    return kind;
  }
  reset() {
    this.stored = this.loaded = 0;
    this.clearWakes();
  }
}
