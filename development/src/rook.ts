// Rook spends his outer armour on the scouting pass. His airframe is
// vulnerable from the duel onwards. Every pass has a hard exit deadline.
export class Rival {
  replied = false;
  sector = 0;
  armour = 6;
  hull = 18;
  escaped = false;
  next = 0;
  aimX = 0;
  aimY = 0;
  armed = false;
  bursts = 0;
  get strength() {
    return this.sector === 1 ? this.armour : this.armour + this.hull;
  }
  get limit() {
    return this.sector === 1 ? 4.4 : this.sector === 2 ? 10 : 7;
  }
  due(stage: number, time: number) {
    return (
      stage > this.sector &&
      stage <= 3 &&
      this.hull > 0 &&
      time >= [Infinity, 1.45, 1.3, 3.5][stage]
    );
  }
  enter(stage: number) {
    this.sector = stage;
    this.escaped = false;
    this.next = 1;
    this.armed = false;
    this.bursts = 0;
  }
  damage(value: number) {
    const absorbed = Math.min(value, this.armour);
    this.armour -= absorbed;
    if (this.sector > 1) this.hull = Math.max(0, this.hull - (value - absorbed));
  }
  // Snapshot the pilot's line once. The shot never tracks after the warning.
  attack(age: number, x: number, y: number, boost: boolean) {
    if (!this.armed && age >= this.limit - 1.65) return '';
    if (age < this.next) return '';
    if (!this.armed) {
      this.aimX = x;
      this.aimY = y;
      this.armed = true;
      this.next = age + (boost ? 0.55 : 0.82);
      return 'mark';
    }
    this.armed = false;
    this.bursts++;
    this.next = age + 1.86;
    return 'fire';
  }
}
