export const armour = { guns: [9, 12, 15], engine: 21, warden: 225 } as const;
export const chargeTime = 1.8,
  sweepTime = 1.35,
  period = 5;
export class Sweep {
  warning = chargeTime;
  next = period;
  direction = 1;
  height = 0;
  x = 0;
  hit = false;
  charging = false;
  firing = false;
  intensity = 0;
  reset() {
    this.next = period;
    this.direction = 1;
    this.height = this.x = this.intensity = 0;
    this.hit = this.charging = this.firing = false;
  }
  // Freeze the altitude when the warning starts. Test the swept segment at
  // the pilot's flight plane so a slow frame cannot skip the hit.
  advance(age: number, x: number, y: number) {
    if (age >= this.next + sweepTime) {
      this.next += period;
      this.direction *= -1;
      this.charging = this.firing = this.hit = false;
    }
    if (age < this.next - this.warning - 1e-8) return false;
    if (!this.charging && !this.firing) {
      this.height = y;
      this.x = -27 * this.direction;
    }
    this.charging = age < this.next - 1e-8;
    this.firing = !this.charging;
    this.intensity = Math.min(1, Math.max(0, 1 + (age - this.next) / this.warning));
    if (!this.firing) return false;
    const prev = this.x;
    this.x = this.direction * 54 * ((age - this.next) / sweepTime - 0.5);
    if (this.hit || Math.abs(y - this.height) > 2.25) return false;
    if (x < Math.min(prev, this.x) - 2 || x > Math.max(prev, this.x) + 2) return false;
    this.hit = true;
    return true;
  }
}
