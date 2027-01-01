import type { Reactor } from './reactor';
// Visual-only effects. Combat economy remains authoritative in main.ts.
type Point = { x: number; y: number };
type Kind = 'boost' | 'roll' | 'missile';
type Spark = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  age: number;
  life: number;
  color: string;
  size: number;
};
type Stream = {
  from: Point;
  to: Kind;
  age: number;
  life: number;
  bend: number;
  color: string;
  size: number;
};
type Wave = {
  x: number;
  y: number;
  age: number;
  life: number;
  radius: number;
  color: string;
  kill: boolean;
};
type Frame = {
  training: boolean;
  core: Reactor;
  rollCooldown: number;
  missileCd: number;
  boost: number;
  charge: number;
  missiles: number;
  capacity: number;
  health: number;
  boosting: boolean;
  rolling: boolean;
  armed: boolean;
  rollReady: boolean;
  plane: Point;
  aim: Point;
  clock: number;
  touch: boolean;
};
const CYAN = '#49e5ff',
  GOLD = '#ffac62',
  ICE = '#d8faff',
  WHITE = '#ffffff';
const clamp = (n: number, a = 0, b = 1) => Math.max(a, Math.min(b, n));
export class FlightFeedback {
  private ctx: CanvasRenderingContext2D;
  private w = 0;
  private h = 0;
  private dpr = 1;
  private sparks: Spark[] = [];
  private streams: Stream[] = [];
  private waves: Wave[] = [];
  private pulse: Record<Kind, number> = { boost: 0, roll: 0, missile: 0 };
  private hit = 0;
  private denied = 0;
  private timer = 0;
  private glowTick = 0;
  private lastFrame?: Frame;
  private reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  constructor(private canvas: HTMLCanvasElement) {
    this.ctx = canvas.getContext('2d')!;
    this.resize();
  }
  resize() {
    this.w = innerWidth;
    this.h = innerHeight;
    this.dpr = Math.min(devicePixelRatio, 1.5);
    this.canvas.width = this.w * this.dpr;
    this.canvas.height = this.h * this.dpr;
  }
  reset() {
    this.sparks = [];
    this.streams = [];
    this.waves = [];
    this.pulse = { boost: 0, roll: 0, missile: 0 };
    this.hit = this.denied = 0;
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
  }
  private pos(kind: Kind, frame = this.lastFrame): Point {
    const touch = frame?.touch ?? false;
    if (touch && this.h < 500 && this.w > this.h)
      return {
        x: this.w * (kind === 'boost' ? 0.36 : kind === 'roll' ? 0.5 : 0.64),
        y: this.h - 50,
      };
    const y = this.h - (touch ? 183 : 96);
    const edge = Math.max(65, Math.min(125, this.w * 0.145));
    return kind === 'boost'
      ? { x: edge, y }
      : kind === 'missile'
        ? { x: this.w - edge, y }
        : { x: this.w / 2, y };
  }
  private spark(p: Point, color: string, n: number, power = 140) {
    if (this.reduce) n = Math.ceil(n / 3);
    for (let i = 0; i < n && this.sparks.length < 240; i++) {
      const a = Math.random() * Math.PI * 2,
        m = power * (0.25 + Math.random() * 0.75);
      this.sparks.push({
        x: p.x,
        y: p.y,
        vx: Math.cos(a) * m,
        vy: Math.sin(a) * m,
        age: 0,
        life: 0.22 + Math.random() * 0.44,
        color,
        size: 0.7 + Math.random() * 2.4,
      });
    }
  }
  private wave(p: Point, color: string, radius: number, kill = false) {
    if (this.waves.length > 16) this.waves.shift();
    this.waves.push({ x: p.x, y: p.y, age: 0, life: kill ? 0.7 : 0.44, radius, color, kill });
  }
  transfer(from: Point, kind: Kind, n = 5) {
    const color = kind === 'boost' ? CYAN : kind === 'roll' ? GOLD : ICE;
    this.pulse[kind] = 1;
    for (let i = 0; i < n && this.streams.length < 70; i++)
      this.streams.push({
        from: { ...from },
        to: kind,
        age: -i * 0.018,
        life: 0.33 + Math.random() * 0.25,
        bend: (Math.random() - 0.5) * 150,
        color,
        size: 1.4 + Math.random() * 2,
      });
  }
  impact(p: Point, kill = false, big = false) {
    this.hit = kill ? 0.32 : 0.13;
    this.spark(p, kill ? GOLD : ICE, kill ? (big ? 65 : 25) : 5, kill ? 250 : 100);
    this.wave(p, kill ? GOLD : ICE, kill ? (big ? 180 : 80) : 21, kill);
    if (kill) {
      this.wave(p, '#bdedff', big ? 100 : 36, true);
    }
  }
  charge(p: Point) {
    this.pulse.roll = 1;
    this.wave(p, GOLD, 105);
    this.spark(p, GOLD, 22, 180);
  }
  activate(p: Point) {
    this.pulse.boost = 1;
    this.wave(p, GOLD, 125);
    this.spark(p, GOLD, 12, 210);
  }
  reload(p: Point, n: number) {
    this.pulse.roll = 1;
    this.pulse.missile = 1;
    this.wave(p, ICE, 170);
    this.wave(p, GOLD, 95);
    this.spark(p, ICE, 30, 260);
    this.transfer(p, 'missile', n * 8);
  }
  evade(p: Point) {
    this.pulse.roll = 1;
    this.wave(p, CYAN, 115);
    this.spark(p, CYAN, 18, 200);
  }
  routeReward(p: Point, color: string) {
    this.wave(p, color, Math.max(this.w, this.h) * 0.55, true);
    this.wave(p, '#ffffff', 190, true);
    this.wave(p, color, 95, true);
    this.spark(p, color, 70, 360);
    this.spark(p, '#ffffff', 28, 280);
    this.pulse.boost = this.pulse.roll = this.pulse.missile = 1;
  }
  launch(p: Point) {
    this.pulse.missile = 0.75;
    this.wave(p, ICE, 45);
    this.spark(p, ICE, 12, 150);
  }
  reject() {
    this.denied = 0.38;
    this.pulse.missile = 0.4;
  }
  private line(a: Point, b: Point, color: string, width = 1, alpha = 1) {
    const c = this.ctx;
    c.globalAlpha = alpha;
    c.strokeStyle = color;
    c.lineWidth = width;
    c.beginPath();
    c.moveTo(a.x, a.y);
    c.lineTo(b.x, b.y);
    c.stroke();
    c.globalAlpha = 1;
  }
  private arc(
    p: Point,
    r: number,
    a: number,
    b: number,
    color: string,
    width: number,
    alpha = 1,
    blur = 0,
  ) {
    const c = this.ctx;
    c.globalAlpha = alpha;
    c.strokeStyle = color;
    c.shadowColor = color;
    c.shadowBlur = blur;
    c.lineWidth = width;
    c.beginPath();
    c.arc(p.x, p.y, r, a, b);
    c.stroke();
    c.shadowBlur = 0;
    c.globalAlpha = 1;
  }
  private text(text: string, x: number, y: number, color: string, size = 11) {
    const c = this.ctx;
    c.font = 'italic 800 ' + size + 'px Arial, sans-serif';
    c.textAlign = 'center';
    c.fillStyle = color;
    c.shadowColor = '#071c21';
    c.shadowBlur = 5;
    c.fillText(text, x, y);
    c.shadowBlur = 0;
  }
  private flare(p: Point, color: string, r: number, alpha: number) {
    const c = this.ctx;
    c.globalAlpha = alpha;
    const g = c.createRadialGradient(p.x, p.y, 0, p.x, p.y, r);
    g.addColorStop(0, '#ffffff');
    g.addColorStop(0.12, color);
    g.addColorStop(1, '#00000000');
    c.fillStyle = g;
    c.beginPath();
    c.arc(p.x, p.y, r, 0, Math.PI * 2);
    c.fill();
    c.globalAlpha = 1;
  }
  draw(dt: number, f: Frame) {
    this.lastFrame = f;
    const c = this.ctx;
    this.timer += dt;
    this.glowTick += dt;
    this.hit = Math.max(0, this.hit - dt);
    this.denied = Math.max(0, this.denied - dt);
    for (const k of ['boost', 'roll', 'missile'] as Kind[])
      this.pulse[k] = Math.max(0, this.pulse[k] - dt * 2.2);
    c.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    c.clearRect(0, 0, this.w, this.h);
    c.lineCap = 'round';
    c.lineJoin = 'round';
    const compact = f.touch && this.h < 500 && this.w > this.h,
      narrow = this.w < 600 || compact,
      r = compact ? 27 : narrow ? 37 : 49,
      b = this.pos('boost'),
      q = this.pos('roll'),
      m = this.pos('missile');
    // Thin airframe bar, with no instrument panel backgrounds.
    const hx = 22,
      hy = narrow ? 104 : 89,
      hw = narrow ? 76 : 132;
    this.text(
      'HULL ' + Math.ceil(f.health) + '%',
      hx + hw / 2,
      hy - 10,
      f.health < 30 ? '#ff607d' : '#a6d9ee',
      9,
    );
    this.line({ x: hx, y: hy }, { x: hx + hw, y: hy }, '#171830', 7, 0.85);
    this.line(
      { x: hx, y: hy },
      { x: hx + hw * clamp(f.health / 100), y: hy },
      f.health < 30 ? '#ff3b69' : '#67ecff',
      4,
      f.health < 30 ? 0.7 + 0.25 * Math.sin(f.clock * 7) : 1,
    );
    const reactor = f.core,
      teal = '#45ffda',
      sun = '#ffdc79';
    const sy = hy + 14;
    for (let i = 0; i < 10; i++) {
      const x = hx + (i * hw) / 10;
      this.line({ x, y: sy }, { x: x + hw / 10 - 3, y: sy }, '#101d2d', 7, 0.85);
      const fill = clamp(reactor.shield / 10 - i);
      if (fill) this.line({ x, y: sy }, { x: x + (hw / 10 - 3) * fill, y: sy }, teal, 5, 0.98);
    }
    const ram =
      f.training || f.rolling
        ? 'SHIELD'
        : reactor.ramCD > 0
          ? 'RAM ' + reactor.ramCD.toFixed(1)
          : reactor.canRam(1)
            ? 'HEAVY RAM'
            : reactor.canRam(0)
              ? 'RAM READY'
              : 'SHIELD';
    this.text(Math.floor(reactor.shield) + '  ' + ram, hx + hw / 2, sy + 16, teal, narrow ? 8 : 10);
    const charge = reactor.active ? reactor.drive / reactor.duration : reactor.charge / 100;
    const length = Math.min(this.w * 0.44, 320),
      left = (this.w - length) / 2,
      barY = compact ? this.h - 6 : f.touch ? b.y + r + 42 : this.h - 9;
    for (let i = 0; i < 30; i++) {
      const x = left + (length * i) / 30,
        w = length / 30 - 2;
      this.line({ x, y: barY }, { x: x + w, y: barY }, '#11192d', 6, 0.86);
      if (i < charge * 30)
        this.line(
          { x, y: barY },
          { x: x + w, y: barY },
          reactor.active ? WHITE : sun,
          reactor.active ? 6 : 4,
          1,
        );
    }
    const label = reactor.active
      ? 'OVERDRIVE  ' + reactor.drive.toFixed(1) + 's'
      : reactor.power > 0
        ? 'CANNON  +  ' + reactor.power.toFixed(1) + 's'
        : reactor.charge >= 66
          ? 'SUPERCHARGED'
          : reactor.charge >= 33
            ? 'REDLINE'
            : 'DRIVE ' + Math.floor(reactor.charge) + '%';
    this.text(
      label,
      compact ? hx + hw / 2 : this.w / 2,
      compact ? sy + 34 : barY - 7,
      sun,
      compact ? 9 : 10,
    );
    for (const start of [-0.68, Math.PI - 0.68]) {
      const t = reactor.unleashed ? 1 : reactor.heat / 100;
      if (t > 0)
        this.arc(
          f.aim,
          32,
          start,
          start + t * 1.36,
          reactor.unleashed ? sun : reactor.hot ? '#ff3654' : '#ff9852',
          reactor.hot ? 5 : 3,
          0.98,
          5,
        );
    }
    // Boost is a segmented luminous circular gauge. Full charge spills light and sparks beyond its rim.
    const start = Math.PI * 0.75,
      range = Math.PI * 1.5,
      full = f.boost >= 98;
    const color = f.boosting ? GOLD : CYAN;
    this.arc(b, r + 9, start, start + range, '#092327', 3, 0.65);
    for (let i = 0; i < 20; i++) {
      const a = start + (i * range) / 20,
        d = (range / 20) * 0.76;
      this.arc(b, r, a, a + d, '#092b32', 7, 0.9);
      const lit = clamp((f.boost / 100) * 20 - i);
      if (lit > 0)
        this.arc(b, r, a, a + d * lit, color, 7, 0.9, full || this.pulse.boost > 0 ? 13 : 4);
    }
    const glow = full ? 0.75 + 0.18 * Math.sin(f.clock * 5) : this.pulse.boost * 0.8;
    if (glow > 0) this.arc(b, r + 6, start, start + range, color, 3, glow, 15);
    this.text(
      reactor.active ? '∞' : String(Math.floor(f.boost)),
      b.x,
      b.y + 7,
      full ? WHITE : color,
      narrow ? 24 : 30,
    );
    this.text('BOOST', b.x, b.y + 24, '#c3dfdb', 10);
    // Amber rotation dial follows actual charge; the second ring is physically tied to the plane.
    const qr = compact ? 24 : narrow ? 31 : 41,
      ready = f.armed;
    const rollColor = ready ? GOLD : '#e9ae70';
    this.arc(q, qr, start, start + range, '#293234', 6, 0.85);
    if (f.charge > 0)
      this.arc(q, qr, start, start + range * f.charge, rollColor, 6, 1, ready ? 16 : 6);
    const spin = f.clock * 2.2;
    if (ready) {
      this.arc(q, qr + 8, spin, spin + 1.65, GOLD, 3, 0.9, 13);
      this.arc(q, qr + 8, spin + Math.PI, spin + Math.PI + 1.65, GOLD, 3, 0.9, 13);
    }
    // Circular roll icon, always legible without text.
    this.arc(q, 13, -2.7, 1.7, ready ? WHITE : '#9fb7b6', 2, 1, ready ? 8 : 0);
    c.fillStyle = ready ? WHITE : '#9fb7b6';
    c.beginPath();
    c.moveTo(q.x + 1, q.y + 13);
    c.lineTo(q.x - 7, q.y + 8);
    c.lineTo(q.x - 6, q.y + 17);
    c.closePath();
    c.fill();
    this.text(
      f.rollCooldown > 0 ? f.rollCooldown.toFixed(1) : 'ROLL',
      q.x,
      q.y + qr + (compact ? 10 : 12),
      ready ? GOLD : '#bdcec0',
      10,
    );
    if (ready && !f.rollReady) this.arc(q, qr - 7, start, start + range * 0.35, '#c9b5a1', 2, 0.7);
    // Missile silhouettes illuminate independently, empty slots remain dark.
    const spacing = Math.min(16, (narrow ? 85 : 116) / Math.max(1, f.capacity)),
      height = narrow ? 30 : 37;
    this.text(
      reactor.active
        ? 'SALVO'
        : f.missiles === 0
          ? 'REARM ' + Math.ceil(12 - reactor.empty)
          : 'MSL ' + f.missiles + '/' + f.capacity,
      m.x,
      m.y - 30,
      '#c3dfdb',
      10,
    );
    for (let i = 0; i < f.capacity; i++) {
      const x = m.x + (i - (f.capacity - 1) / 2) * spacing,
        y = m.y + 3,
        lit = reactor.active || i < f.missiles;
      c.save();
      c.translate(x, y);
      c.shadowBlur = lit ? (this.pulse.missile > 0 ? 18 : 6) : 0;
      c.shadowColor = ICE;
      c.fillStyle = lit ? ICE : '#18383f';
      c.strokeStyle = lit ? '#9ae4f0' : '#547274';
      c.lineWidth = 1;
      c.beginPath();
      c.moveTo(0, -height / 2);
      c.lineTo(4, -height / 2 + 8);
      c.lineTo(4, height / 2 - 5);
      c.lineTo(6, height / 2);
      c.lineTo(-6, height / 2);
      c.lineTo(-4, height / 2 - 5);
      c.lineTo(-4, -height / 2 + 8);
      c.closePath();
      c.fill();
      c.stroke();
      c.restore();
    }
    if (f.missileCd > 0)
      this.arc(m, 26, -Math.PI / 2, -Math.PI / 2 + 6.28 * clamp(f.missileCd / 0.4), ICE, 2, 0.7);
    if (this.denied > 0) this.arc(m, 31, 0, Math.PI * 2, '#ff7867', 2, this.denied / 0.38);
    // Plane-local readiness cue gives the player a non-HUD signal.
    c.globalCompositeOperation = 'lighter';
    const p = f.plane,
      pr = narrow ? 36 : 51;
    if (f.boosting || f.charge > 0 || f.rolling) {
      const chargeAngle = start + range * f.charge;
      this.arc(p, pr, start, start + range, '#a46d39', 2, 0.16);
      if (f.charge > 0)
        this.arc(p, pr, start, chargeAngle, GOLD, 3, ready ? 0.85 : 0.6, ready ? 12 : 4);
    }
    if (ready) {
      this.arc(p, pr + 7, spin, spin + 0.55, GOLD, 4, 0.92, 14);
      this.arc(p, pr + 7, spin + Math.PI, spin + Math.PI + 0.55, GOLD, 4, 0.92, 14);
      if (this.glowTick > 0.085) {
        const a = Math.random() * Math.PI * 2;
        this.spark({ x: p.x + Math.cos(a) * pr, y: p.y + Math.sin(a) * pr }, GOLD, 3, 45);
      }
    }
    if (full && this.glowTick > 0.085) {
      this.spark(
        { x: b.x + Math.cos(start + range) * r, y: b.y + Math.sin(start + range) * r },
        CYAN,
        3,
        80,
      );
    }
    if (f.boosting && this.glowTick > 0.085) {
      this.spark({ x: b.x, y: b.y - 5 }, GOLD, 2, 80);
      this.transfer(b, 'roll', 1);
    }
    if (this.glowTick > 0.085) this.glowTick = 0;
    // Transient kinetic effects. Small streams have visible trails into their actual destination gauges.
    for (let i = this.streams.length - 1; i >= 0; i--) {
      const s = this.streams[i];
      s.age += dt;
      if (s.age < 0) continue;
      const t = clamp(s.age / s.life),
        end = this.pos(s.to),
        a = 1 - t;
      const x = s.from.x * a + end.x * t + Math.sin(t * Math.PI) * s.bend,
        y = s.from.y * a + end.y * t - Math.sin(t * Math.PI) * 55;
      const prev = Math.max(0, t - 0.075),
        px = s.from.x * (1 - prev) + end.x * prev + Math.sin(prev * Math.PI) * s.bend,
        py = s.from.y * (1 - prev) + end.y * prev - Math.sin(prev * Math.PI) * 55;
      this.line({ x: px, y: py }, { x, y }, s.color, s.size, Math.sin(t * Math.PI) * 0.9 + 0.1);
      this.flare({ x, y }, s.color, 8, s.size * 0.14);
      if (t >= 1) {
        this.pulse[s.to] = Math.max(this.pulse[s.to], 0.7);
        this.streams.splice(i, 1);
      }
    }
    for (let i = this.waves.length - 1; i >= 0; i--) {
      const w = this.waves[i];
      w.age += dt;
      const t = w.age / w.life;
      if (t >= 1) {
        this.waves.splice(i, 1);
        continue;
      }
      const rad = 5 + (1 - Math.pow(1 - t, 2)) * w.radius;
      this.arc(w, rad, 0, Math.PI * 2, w.color, w.kill ? 3 : 2, (1 - t) * 0.75, 9);
      if (t < 0.28) this.flare(w, w.color, rad * 0.6 + 12, (1 - t / 0.28) * 0.45);
    }
    for (let i = this.sparks.length - 1; i >= 0; i--) {
      const s = this.sparks[i];
      s.age += dt;
      if (s.age >= s.life) {
        this.sparks.splice(i, 1);
        continue;
      }
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.vy += 25 * dt;
      const alpha = 1 - s.age / s.life;
      this.line({ x: s.x - s.vx * 0.038, y: s.y - s.vy * 0.038 }, s, s.color, s.size, alpha);
      if (alpha > 0.6) this.flare(s, s.color, 5, alpha * 0.35);
    }
    if (this.hit > 0) {
      const a = f.aim,
        t = this.hit / 0.32;
      for (let i = 0; i < 4; i++) {
        const angle = Math.PI / 4 + (i * Math.PI) / 2,
          co = Math.cos(angle),
          si = Math.sin(angle);
        this.line(
          { x: a.x + co * 18, y: a.y + si * 18 },
          { x: a.x + co * 26, y: a.y + si * 26 },
          this.hit > 0.16 ? '#ff89bd' : WHITE,
          2,
          clamp(t * 1.8),
        );
      }
    }
    c.globalCompositeOperation = 'source-over';
  }
}
