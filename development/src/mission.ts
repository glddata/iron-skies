// Optional flight checks award a single bonus each. None block a route.
export const checks = [
  ['RETURN', 'Roll collected fire into an enemy'],
  ['FORGE', 'Boost through a wreck trail, roll, then launch'],
  ['RAM', 'Hit a fighter with a charged shield'],
  ['DRIVE', 'Mix attacks and near misses for Overdrive'],
  ['EVADE', 'Clear a full laser sweep'],
] as const;
export type Skill = (typeof checks)[number][0];
export class Mission {
  skills = new Set<Skill>();
  kit: string[] = [];
  practice = false;
  claim(skill: Skill) {
    if (this.skills.has(skill)) return false;
    this.skills.add(skill);
    return true;
  }
  get report() {
    return checks.map(([key]) => (this.skills.has(key) ? '◆ ' : '◇ ') + key).join('   ');
  }
  grade(won: boolean, train: boolean, rook: boolean) {
    const total = this.skills.size + Number(train) + Number(rook);
    return won ? (total >= 6 ? 'S' : total >= 4 ? 'A' : 'B') : total >= 3 ? 'C' : 'D';
  }
}
export function canOffer(name: string, health: number, chain: boolean) {
  return !((name === 'Field repairs' && health >= 100) || (name === 'Chain reaction' && chain));
}

// Only launch when the relay can pass the pilot before the next laser warning.
export function relayWindow(age: number, nextLaser: number, charging: boolean, firing: boolean) {
  return !charging && !firing && nextLaser - age >= 3.52;
}
