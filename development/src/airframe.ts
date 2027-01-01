import * as T from 'three';
import { turbineDrive } from './turbine';

export class FlightLinkage {
  private arms;
  private brake = 0;
  private spin = 0;
  private recoil = 0;
  private ammo = -1;
  private next = 1;
  constructor(ship: T.Group) {
    this.arms = [-1, 1].map((s) => {
      const part = (n: string) => ship.getObjectByName(n + s)!;
      return {
        s,
        drive: turbineDrive(ship, s),
        brake: part('brake'),
        jack: part('jack'),
        rudder: part('rudder'),
        elevator: part('elevator'),
        wing: part('wing'),
        gun: part('gun'),
        rack: part('rack'),
        delay: 0,
      };
    });
  }
  reset() {
    this.ammo = -1;
    this.next = 1;
    this.recoil = this.spin = this.brake = 0;
    for (const a of this.arms) a.delay = 0;
  }
  release() {
    const side = this.next;
    this.next *= -1;
    for (const a of this.arms) if (a.s === side) a.delay = 0.18;
    return side;
  }
  update(
    dt: number,
    pitch: number,
    yaw: number,
    roll: number,
    power: number | boolean,
    braking: boolean,
    ammo: number,
    firing = false,
  ) {
    const damp = T.MathUtils.damp,
      load = Number(power);
    this.brake = damp(this.brake, braking ? 1 : 0, 12, dt);
    this.spin = damp(this.spin, firing ? 46 : 0, firing ? 35 : 5, dt);
    this.recoil = damp(this.recoil, firing ? 0.13 : 0, 50, dt);
    for (const a of this.arms) {
      const angle = 0.96 * this.brake;
      a.brake.rotation.x = -angle;
      const dy = 0.32 + 0.66 * Math.sin(angle),
        dz = 0.66 * Math.cos(angle) - 0.55;
      a.jack.rotation.x = Math.atan2(dz, dy);
      a.jack.scale.y = Math.hypot(dy, dz);
      a.rudder.rotation.y = damp(a.rudder.rotation.y, yaw * 3.8, 15, dt);
      a.elevator.rotation.x = damp(a.elevator.rotation.x, -pitch * 1.5 + 0.3 * a.s * roll, 14, dt);
      a.wing.rotation.z = damp(
        a.wing.rotation.z,
        a.s * (0.09 * Math.abs(roll) + pitch * 0.12 + 0.026 * load),
        11,
        dt,
      );
      a.gun.rotation.z = (a.gun.rotation.z + dt * this.spin) % (Math.PI * 2);
      a.gun.position.z = -1.5 + this.recoil;
      if (ammo < this.ammo && a.s !== this.next) a.delay = 0.23;
      if (ammo > this.ammo) {
        a.delay = 0;
        if (this.ammo >= 0 && !a.rack.visible) a.rack.position.z = 1.1;
      }
      a.delay = Math.max(0, a.delay - dt);
      a.rack.visible = a.delay === 0 && (ammo >= 2 || (ammo === 1 && a.s === this.next));
      if (a.delay > 0) a.rack.position.z = 1.1;
      else a.rack.position.z = damp(a.rack.position.z, 0, 12, dt);
      a.drive(dt, load, pitch, yaw, roll);
    }
    this.ammo = ammo;
  }
}
