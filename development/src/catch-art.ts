import * as T from 'three';
import type { Crossfire } from './crossfire';

type Point = { x: number; y: number };
type Shot = { hostile: boolean; returned?: boolean; obj: T.Mesh; v: T.Vector3 };
const mint = '#59ffde';
const red = '#ff354e';
const dark = '#08182a';
const white = '#efffff';
const clamp = T.MathUtils.clamp;
export class CatchArt {
  private cells: T.Mesh<T.CylinderGeometry, T.MeshBasicMaterial>[] = [];
  private arcs = Array.from({ length: 3 }, () => ({ start: new T.Vector3(), age: 1 }));
  private p = new T.Vector3();
  private v = new T.Vector3();
  private canvas: CanvasRenderingContext2D;
  private signal = 0;
  private flash = 0;
  constructor(
    private ship: T.Group,
    canvas: HTMLCanvasElement,
  ) {
    this.canvas = canvas.getContext('2d')!;
    const block = new T.CylinderGeometry(0.23, 0.28, 0.54, 6);
    const steel = new T.MeshStandardMaterial({ color: 0x1c2b40, metalness: 0.7, roughness: 0.34 });
    const chamber = new T.CylinderGeometry(0.16, 0.17, 0.52, 6);
    for (let i = 0; i < 3; i++) {
      const frame = new T.Mesh(block, steel);
      frame.position.set((i - 1) * 0.54, 0.74, 1.54);
      frame.rotation.x = 0.51;
      ship.add(frame);
      const rod = new T.Mesh(chamber, new T.MeshBasicMaterial({ color: 0x42717c }));
      rod.position.y = 0.15;
      frame.add(rod);
      this.cells.push(rod);
    }
  }
  reset() {
    this.signal = this.flash = 0;
    for (const a of this.arcs) a.age = 1;
  }
  collect(p: T.Vector3, i: number) {
    const arc = this.arcs[i];
    arc.start.copy(p);
    arc.age = 0;
    this.signal = 1.7;
  }
  muzzle(i: number) {
    this.arcs[i].age = 1;
    this.flash = 0.48;
    return this.cells[i].getWorldPosition(new T.Vector3());
  }
  update(dt: number, count: number, time: number) {
    this.signal -= dt;
    this.flash -= dt;
    for (let i = 0; i < 3; i++) {
      const rod = this.cells[i],
        arc = this.arcs[i];
      arc.age += dt;
      const up = i < count && arc.age > 0.085;
      rod.position.y = T.MathUtils.damp(rod.position.y, up ? 0.56 : 0.12, 32, dt);
      rod.material.color.setHex(up ? 0x34ffdb : 0x28495d);
      if (up) rod.material.color.multiplyScalar(count === 3 ? 2 + 0.7 * Math.sin(time * 14) : 1.55);
    }
  }
  draw(
    bank: Crossfire,
    shots: Shot[],
    target: T.Vector3 | undefined,
    ready: boolean,
    camera: T.Camera,
    time: number,
    input: string,
    first: boolean,
    busy: boolean,
  ) {
    const ctx = this.canvas,
      w = innerWidth,
      h = innerHeight,
      small = w < 600 || h < 500;
    const screen = (v: T.Vector3): Point => {
      this.p.copy(v).project(camera);
      return { x: (1 + this.p.x) * w * 0.5, y: (1 - this.p.y) * h * 0.5 };
    };
    const plane = screen(this.ship.position);
    ctx.save();
    ctx.globalAlpha = 1;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    const stroke = (colour: string, width: number, blur = 0) => {
      ctx.strokeStyle = colour;
      ctx.shadowColor = colour;
      ctx.shadowBlur = blur;
      ctx.lineWidth = width;
      ctx.stroke();
      ctx.shadowBlur = 0;
    };
    const line = (a: Point, b: Point) => {
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
    };
    const light = (p: Point, r: number, colour: string) => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
      ctx.fillStyle = white;
      ctx.shadowBlur = 10;
      ctx.shadowColor = colour;
      ctx.fill();
      ctx.shadowBlur = 0;
      stroke(colour, 1.8);
    };
    let danger = false,
      graze = false,
      approach = false,
      steer = 0;
    for (const s of shots) {
      const p = s.obj.position;
      if (s.returned) {
        const a = screen(p),
          b = screen(this.v.copy(p).addScaledVector(s.v, -0.046));
        line(a, b);
        stroke(mint, small ? 4 : 6, 9);
        stroke(white, 1.6);
        light(a, 3, mint);
        continue;
      }
      if (!s.hostile || p.z > 0 || p.z < -61 || s.v.z <= 0) continue;
      const t = -p.z / s.v.z;
      const end = this.v.copy(p).addScaledVector(s.v, t);
      const d = end.distanceTo(this.ship.position);
      if (d > 7) continue;
      approach = true;
      const good = d >= 1.6 && d < 3.4;
      if (d < 1.6) danger = true;
      else if (good) graze = true;
      const a = screen(p),
        b = screen(end);
      const colour = good ? mint : red;
      if (!steer && d >= 3.4 && Math.abs(end.x - this.ship.position.x) > 3.35) {
        steer = Math.sign(b.x - plane.x);
        if (!bank.count) {
          const x = b.x + steer * 13;
          ctx.beginPath();
          ctx.moveTo(x - steer * 6, b.y - 5);
          ctx.lineTo(x, b.y);
          ctx.lineTo(x - steer * 6, b.y + 5);
          stroke(dark, 6);
          stroke(mint, 2.7);
        }
      }
      ctx.globalAlpha = 0.88;
      ctx.setLineDash([3, 7]);
      ctx.lineDashOffset = -time * 54;
      line(a, b);
      stroke(colour, 1.8);
      ctx.setLineDash([]);
      ctx.globalAlpha = 1;
      if (!good && d < 1.6) {
        // The projected centre hit is a cross, never a collectable circle.
        for (const sign of [-1, 1]) {
          line({ x: b.x - 6, y: b.y - sign * 6 }, { x: b.x + 6, y: b.y + sign * 6 });
          stroke(dark, 4);
          stroke(red, 2);
        }
      }
      ctx.beginPath();
      ctx.arc(a.x, a.y, small ? 6 : 8, 0, Math.PI * 2);
      stroke(dark, 4);
      stroke(red, 2, 5);
      light(a, small ? 2 : 3, red);
    }
    if (approach && bank.count < 3 && this.flash <= 0) {
      // Flight-plane guides are at the actual capture radii, independent of bank.
      for (const side of [-1, 1]) {
        const edge = screen(
          this.v.copy(this.ship.position).setX(this.ship.position.x + side * 2.5),
        );
        const radius = Math.hypot(edge.x - plane.x, edge.y - plane.y);
        const angle = Math.atan2(edge.y - plane.y, edge.x - plane.x);
        ctx.beginPath();
        ctx.arc(plane.x, plane.y, radius, angle - 0.48, angle + 0.48);
        ctx.globalAlpha = 0.32;
        stroke(mint, radius * 0.69);
        ctx.globalAlpha = 1;
        for (const factor of [0.64, 1.36]) {
          ctx.beginPath();
          ctx.arc(plane.x, plane.y, radius * factor, angle - 0.48, angle + 0.48);
          stroke(dark, 3.6);
          stroke(mint, 1.6);
        }
      }
    }
    for (let i = 0; i < 3; i++) {
      const arc = this.arcs[i],
        end = screen(this.cells[i].getWorldPosition(this.v));
      const u = clamp(arc.age / 0.24, 0, 1);
      if (u < 1) {
        const a = screen(arc.start),
          bend = (a.x < plane.x ? -1 : 1) * (small ? 36 : 68);
        const path = (t: number) => ({
          x: a.x + (end.x - a.x) * t + bend * Math.sin(Math.PI * t),
          y: a.y + (end.y - a.y) * t - (small ? 44 : 86) * Math.sin(Math.PI * t),
        });
        ctx.beginPath();
        for (let j = 0; j <= 14; j++) {
          const point = path(Math.max(0, u - 0.57 * (1 - j / 14)));
          if (j) ctx.lineTo(point.x, point.y);
          else ctx.moveTo(point.x, point.y);
        }
        stroke(u < 0.32 ? red : mint, 5, 9);
        stroke(white, 1.8);
        light(path(u), 5, mint);
      }
      if (i < bank.count && u >= 0.55) {
        const r = small ? 3.5 : 5;
        ctx.beginPath();
        ctx.moveTo(end.x, end.y - r * 1.45);
        ctx.lineTo(end.x + r, end.y);
        ctx.lineTo(end.x, end.y + r * 1.45);
        ctx.lineTo(end.x - r, end.y);
        ctx.closePath();
        stroke(dark, 3);
        ctx.fillStyle = mint;
        ctx.fill();
        stroke(white, 1, 5);
      }
    }
    if (bank.count && target && ready) {
      const q = screen(target),
        r = (small ? 20 : 31) + 2 * Math.sin(time * 9);
      for (const s of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(q.x + s * (r + 8), q.y - 8);
        ctx.lineTo(q.x + s * r, q.y);
        ctx.lineTo(q.x + s * (r + 8), q.y + 8);
        stroke(dark, 6);
        stroke(ready ? mint : white, 3, 4);
      }
    }
    const helping = first && bank.released < 3;
    let cue = '';
    if (this.flash > 0) cue = 'RETURN FIRE';
    else if (helping && this.signal > 1.32 && bank.count) cue = bank.count + ' / 3   CAUGHT';
    else if (bank.count && target && ready) cue = input + '   ›   FIRE BACK';
    else if (bank.count && this.signal > 0 && !target) cue = 'STORED  /  AIM AHEAD';
    else if (approach && !bank.count && !danger && steer && !graze && first)
      cue = steer < 0 ? '‹  SLIDE LEFT TO CATCH' : 'SLIDE RIGHT TO CATCH  ›';
    else if (helping && approach && !bank.count)
      cue = danger ? 'MOVE OFF CENTRE' : graze ? 'HOLD COURSE TO CATCH' : 'LINE UP A WING';
    if (cue && !busy) {
      const x = w * 0.5,
        y = h * (small ? 0.258 : 0.23);
      const size = small ? 12 : 18;
      ctx.font = 'italic 900 ' + size + 'px Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.lineWidth = 4;
      ctx.strokeStyle = dark;
      ctx.strokeText(cue, x, y);
      ctx.fillStyle = cue === 'MOVE OFF CENTRE' ? '#ffad95' : white;
      ctx.fillText(cue, x, y);
      if (bank.count) {
        for (let j = 0; j < 3; j++) {
          const px = x + (j - 1) * 17;
          line({ x: px - 4, y: y + 12 }, { x: px + 4, y: y + 7 });
          stroke(dark, 8);
          stroke(j < bank.count ? mint : '#55677e', 4);
        }
      }
    }
    ctx.restore();
  }
}
