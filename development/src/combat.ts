export type Action =
  'return' | 'cannon' | 'boost' | 'roll' | 'missile' | 'near' | 'deflect' | 'formation' | 'ram';
export const LOOP = {
  cannonBoost: 4,
  missileBoost: 35,
  nearBoost: 12,
  formationBoost: 15,
  boostDrain: 24,
  passiveBoost: 5,
  armSeconds: 1,
  rollMissiles: 2,
} as const;
export class CombatEconomy {
  private charge = 0;
  get progress() {
    return Math.min(1, this.charge / LOOP.armSeconds);
  }
  get armed() {
    return this.progress >= 1;
  }
  // Only boost builds the reload charge; it stays armed until a successful conversion.
  tick(dt: number, boosting: boolean) {
    const was = this.armed;
    if (boosting) this.charge = Math.min(LOOP.armSeconds, this.charge + Math.max(0, dt));
    return !was && this.armed;
  }
  convert(room: number) {
    if (!this.armed || room <= 0) return 0;
    const amount = Math.min(Math.floor(room), LOOP.rollMissiles);
    if (amount > 0) this.charge = 0;
    return amount;
  }
}
export function limitAim(x: number, y: number, rx = 12, ry = 8) {
  const norm = Math.hypot(x / rx, y / ry),
    scale = Math.max(1, norm);
  return { x: x / scale, y: y / scale, limited: norm > 1.001 };
}

// Retain fractional trigger time only when the trigger is held.
export function cannonCooldown(remaining: number, dt: number, held: boolean) {
  return held && remaining > 0 ? remaining - dt : Math.max(0, remaining - dt);
}
