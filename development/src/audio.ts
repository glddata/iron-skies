import { cannonSample } from './cannon';
/** Runtime flight audio. Oscillators/noise provide responsive SFX; soundtrack is a separate original audio asset. */
export class ArcadeAudio {
  private ctx?: AudioContext;
  private master?: GainNode;
  private effects?: GainNode;
  private music?: GainNode;
  private musicFilter?: BiquadFilterNode;
  private engineGain?: GainNode;
  private engineFilter?: BiquadFilterNode;
  private engine?: OscillatorNode;
  private engineB?: OscillatorNode;
  private windGain?: GainNode;
  private windFilter?: BiquadFilterNode;
  private noise?: AudioBuffer;
  overdrive = false;
  private piston = 0;
  private beat = 0;
  chargeLaser(power: number) {
    const f = 210 + power * 690;
    this.tone(f, f * 1.6, 0.35, 0.145, 'triangle');
    this.tone(f * 2.02, f * 2.6, 0.15, 0.045, 'square');
    this.noiseBurst(0.32, 0.14, 'bandpass', f, 4 * f, 2);
  }
  fireLaser() {
    this.tone(167, 31, 0.9, 0.33, 'sine');
    this.tone(1230, 76, 1.35, 0.14, 'sawtooth');
    this.noiseBurst(1.35, 0.54, 'lowpass', 5600, 340);
  }
  intercept() {
    this.noiseBurst(0.22, 0.13, 'highpass', 3100, 920);
    this.tone(1120, 820, 0.085, 0.058, 'square');
    this.tone(600, 420, 0.12, 0.051, 'triangle', 0.092);
  }
  escapePulse(urgent: boolean) {
    const hz = urgent ? 1060 : 745;
    this.tone(hz, hz * 0.86, 0.105, 0.068, 'triangle');
    if (urgent) this.tone(hz, hz * 0.86, 0.08, 0.06, 'triangle', 0.16);
  }
  freight() {
    for (const f of [82, 123, 166]) this.tone(f * 1.12, f, 0.91, 0.09, 'sawtooth');
    this.noiseBurst(1.18, 0.49, 'lowpass', 870, 113);
  }
  prime() {
    this.tone(260, 890, 0.48, 0.092, 'triangle');
    this.pawl(0.19, 720, 0.6);
  }
  battery() {
    this.noiseBurst(0.21, 0.33, 'lowpass', 2200, 170);
    this.tone(149, 43, 0.23, 0.29, 'sine');
  }
  catchRound(n: number) {
    this.tone(1900, 540 + n * 180, 0.105, 0.073, 'triangle');
    this.pawl(0.085, 830 + n * 310, 0.76);
    this.tone(260 + n * 145, 260 + n * 145, n === 3 ? 0.36 : 0.18, 0.11, 'sine', 0.09);
    if (n === 3) this.tone(1110, 1430, 0.33, 0.055, 'triangle', 0.16);
  }
  returnFire(i: number) {
    this.pawl(0, 540 + i * 300, 0.84);
    this.tone(680 + i * 230, 100, 0.17, 0.15, 'triangle');
    this.noiseBurst(0.105, 0.23, 'bandpass', 4800, 640);
  }
  shieldHit() {
    this.tone(1470, 235, 0.17, 0.13, 'triangle');
    this.noiseBurst(0.14, 0.24, 'bandpass', 5600, 710);
  }
  ram() {
    this.noiseBurst(0.34, 0.75, 'lowpass', 6500, 80);
    this.tone(195, 32, 0.45, 0.48, 'sine');
    this.tone(835, 90, 0.23, 0.22, 'sawtooth', 0.035);
  }
  surge(on: boolean) {
    this.tone(on ? 75 : 560, on ? 610 : 62, 0.56, 0.14, 'sawtooth');
    this.noiseBurst(0.5, 0.42, 'bandpass', on ? 235 : 3700, on ? 3700 : 235);
  }
  private strainUntil = 0;
  private drums: AudioBuffer[] = [];
  private barrel = 0;
  private lastShot = -1;
  private theme?: AudioBufferSourceNode;
  private themeLoading = false;
  private mute = false;
  private active = 0;
  private lastAlarm = 0;
  private lastImpact = 0;
  private duck = 0;
  get blocked() {
    return !!this.ctx && this.ctx.state !== 'running';
  }
  resumeIfSuspended() {
    const c = this.ctx;
    if (c && !this.mute && c.state !== 'running' && c.state !== 'closed')
      void c.resume().catch(() => {});
  }
  result(won: boolean) {
    this.tone(won ? 360 : 190, won ? 1180 : 42, 0.48, 0.13, 'triangle');
    this.noiseBurst(0.2, 0.18, 'lowpass', won ? 3200 : 1200, 140);
  }
  start() {
    if (!this.ctx) {
      try {
        const c = new AudioContext();
        this.ctx = c;
        const compressor = c.createDynamicsCompressor();
        compressor.threshold.value = -16;
        compressor.ratio.value = 4;
        compressor.attack.value = 0.004;
        compressor.release.value = 0.14;
        compressor.connect(c.destination);
        this.master = c.createGain();
        this.master.gain.value = this.mute ? 0 : 0.8;
        this.master.connect(compressor);
        this.effects = c.createGain();
        this.effects.gain.value = 0.8;
        this.effects.connect(this.master);
        this.music = c.createGain();
        this.music.gain.value = 0.62;
        this.musicFilter = c.createBiquadFilter();
        this.musicFilter.type = 'lowpass';
        this.musicFilter.frequency.value = 18000;
        this.musicFilter.connect(this.music);
        this.music.connect(this.master);
        const n = c.createBuffer(1, c.sampleRate * 2, c.sampleRate),
          a = n.getChannelData(0);
        let sm = 0;
        for (let i = 0; i < a.length; i++) {
          sm = sm * 0.94 + (Math.random() * 2 - 1) * 0.06;
          a[i] = sm * 3;
        }
        this.noise = n;
        for (let i = 0; i < 4; i++) {
          const data = cannonSample(c.sampleRate, i),
            buffer = c.createBuffer(1, data.length, c.sampleRate);
          buffer.getChannelData(0).set(data);
          this.drums.push(buffer);
        }
        this.engineGain = c.createGain();
        this.engineGain.gain.value = 0;
        this.engineFilter = c.createBiquadFilter();
        this.engineFilter.type = 'lowpass';
        this.engineFilter.frequency.value = 210;
        this.engineFilter.Q.value = 0.7;
        this.engineFilter.connect(this.engineGain);
        this.engineGain.connect(this.effects);
        this.engine = c.createOscillator();
        this.engine.type = 'sawtooth';
        this.engine.frequency.value = 72;
        this.engine.connect(this.engineFilter);
        this.engine.start();
        this.engineB = c.createOscillator();
        this.engineB.type = 'triangle';
        this.engineB.frequency.value = 36;
        this.engineB.connect(this.engineFilter);
        this.engineB.start();
        this.windGain = c.createGain();
        this.windGain.gain.value = 0;
        this.windFilter = c.createBiquadFilter();
        this.windFilter.type = 'bandpass';
        this.windFilter.frequency.value = 700;
        this.windFilter.Q.value = 0.55;
        this.windFilter.connect(this.windGain);
        this.windGain.connect(this.effects);
        const wind = c.createBufferSource();
        wind.buffer = n;
        wind.loop = true;
        wind.connect(this.windFilter);
        wind.start();
      } catch {
        return;
      }
    }
    this.resumeIfSuspended();
    void this.loadTheme();
  }
  private async loadTheme() {
    if (this.themeLoading || this.theme || !this.ctx || !this.musicFilter) return;
    this.themeLoading = true;
    try {
      const response = await fetch(import.meta.env.BASE_URL + 'audio/flight-theme.ogg');
      if (!response.ok) return;
      const buffer = await this.ctx.decodeAudioData(await response.arrayBuffer());
      const source = this.ctx.createBufferSource();
      source.buffer = buffer;
      source.loop = true;
      source.connect(this.musicFilter);
      source.start();
      this.theme = source;
    } catch {
      /* A missing asset must never stop gameplay. */
    } finally {
      this.themeLoading = false;
    }
  }
  setMuted(muted: boolean) {
    this.mute = muted;
    const c = this.ctx;
    if (c && this.master) this.master.gain.setTargetAtTime(muted ? 0 : 0.8, c.currentTime, 0.04);
  }
  update(
    dt: number,
    playing: boolean,
    boost: boolean,
    bank: number,
    health: number,
    slow: boolean,
    throttle = boost ? 55 : 30,
    ground = 0,
  ) {
    if (playing && this.overdrive) {
      this.piston -= dt;
      if (this.piston <= 0) {
        this.piston += 0.125;
        const b = this.beat++ % 8;
        if (b % 4 === 0) this.tone(142, 38, 0.18, 0.22, 'sine');
        if (b === 2 || b === 6) this.noiseBurst(0.14, 0.13, 'bandpass', 2600, 540);
        this.noiseBurst(0.042, b % 2 ? 0.05 : 0.025, 'highpass', 7100, 4500);
      }
    } else this.beat = this.piston = 0;

    const c = this.ctx;
    if (!c || c.state !== 'running') return;
    const now = c.currentTime;
    this.duck = Math.max(0, this.duck - dt);
    const speed = Math.min(1.75, Math.max(-0.35, (throttle - 30) / 25)),
      tilt = Math.min(1, Math.abs(bank));
    if (!playing) this.strainUntil = 0;
    const strain = Math.min(1, Math.max(0, (this.strainUntil - now) * 2));
    const eng = playing ? 0.065 + strain * 0.044 + speed * 0.05 + tilt * 0.018 : 0;
    this.engineGain?.gain.setTargetAtTime(eng, now, 0.08);
    this.engine?.frequency.setTargetAtTime(
      70 + (this.overdrive ? 57 : 0) + strain * 40 + speed * 78 + tilt * 19,
      now,
      0.12,
    );
    this.engineB?.frequency.setTargetAtTime(35 + strain * 13 + speed * 39 + tilt * 9, now, 0.12);
    this.engineFilter?.frequency.setTargetAtTime(
      185 + strain * 540 + speed * 1080 + tilt * 260,
      now,
      0.1,
    );
    this.windGain?.gain.setTargetAtTime(
      playing ? 0.042 + speed * 0.085 + tilt * 0.035 + ground * 0.081 : 0,
      now,
      0.09,
    );
    this.windFilter?.frequency.setTargetAtTime(
      720 + speed * 1320 + tilt * 500 - ground * 480,
      now,
      0.1,
    );
    this.musicFilter?.frequency.setTargetAtTime(
      slow || this.duck > 0 ? 750 : 16000,
      now,
      slow || this.duck > 0 ? 0.035 : 0.28,
    );
    this.music?.gain.setTargetAtTime(
      playing ? (now - this.lastShot < 0.19 ? 0.29 : 0.54) : 0.34,
      now,
      0.15,
    );
    if (playing && health < 30 && now - this.lastAlarm > 1.8) {
      this.lastAlarm = now;
      this.tone(660, 480, 0.12, 0.075, 'square');
      this.tone(660, 480, 0.12, 0.07, 'square', 0.19);
    }
  }
  horn() {
    for (const f of [57, 85, 114]) this.tone(f * 1.09, f, 2.6, 0.135, 'sawtooth');
    this.noiseBurst(1.7, 0.2, 'lowpass', 380, 65);
  }
  bulkhead(open: boolean) {
    this.noiseBurst(0.44, 0.27, 'bandpass', open ? 350 : 1500, open ? 1800 : 260);
    this.tone(open ? 50 : 200, open ? 225 : 38, 0.45, 0.15, 'sawtooth');
    this.tone(145, 36, 0.23, 0.24, 'sine', 0.13);
  }
  skim() {
    for (const t of [0, 0.095]) this.tone(1960, 740, 0.064, 0.13, 'square', t);
    this.tone(85, 175, 0.45, 0.16, 'triangle');
  }
  skipCrack() {
    this.noiseBurst(0.23, 0.38, 'bandpass', 6200, 380, 1.2);
    this.tone(450, 58, 0.14, 0.35, 'sawtooth');
    this.tone(105, 44, 0.31, 0.3, 'sine');
  }
  private tone(
    from: number,
    to: number,
    duration: number,
    volume: number,
    type: OscillatorType = 'triangle',
    delay = 0,
  ) {
    const c = this.ctx;
    if (!c || c.state !== 'running' || !this.effects || this.mute || this.active >= 48) return;
    const start = c.currentTime + delay;
    const o = c.createOscillator(),
      g = c.createGain();
    o.type = type;
    o.frequency.setValueAtTime(Math.max(20, from), start);
    o.frequency.exponentialRampToValueAtTime(Math.max(20, to), start + duration);
    g.gain.setValueAtTime(0.001, start);
    g.gain.linearRampToValueAtTime(volume, start + 0.006);
    g.gain.exponentialRampToValueAtTime(0.001, start + duration);
    o.connect(g);
    g.connect(this.effects);
    this.active++;
    o.start(start);
    o.stop(start + duration + 0.01);
    o.onended = () => {
      o.disconnect();
      g.disconnect();
      this.active--;
    };
  }
  private noiseBurst(
    duration: number,
    volume: number,
    filterType: BiquadFilterType,
    from: number,
    to: number,
    q = 0.7,
    delay = 0,
  ) {
    const c = this.ctx;
    if (
      !c ||
      c.state !== 'running' ||
      !this.effects ||
      !this.noise ||
      this.mute ||
      this.active >= 48
    )
      return;
    const t = c.currentTime + delay,
      n = c.createBufferSource(),
      g = c.createGain(),
      f = c.createBiquadFilter();
    n.buffer = this.noise;
    f.type = filterType;
    f.Q.value = q;
    f.frequency.setValueAtTime(from, t);
    f.frequency.exponentialRampToValueAtTime(Math.max(25, to), t + duration);
    g.gain.setValueAtTime(volume, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + duration);
    n.connect(f);
    f.connect(g);
    g.connect(this.effects);
    this.active++;
    n.start(t, Math.random() * 0.5);
    n.stop(t + duration);
    n.onended = () => {
      n.disconnect();
      f.disconnect();
      g.disconnect();
      this.active--;
    };
  }
  beep(f: number, t = 0.12, type: OscillatorType = 'square', vol = 0.055, finish = f * 0.75) {
    this.tone(f, finish, t, vol, type);
  }
  fire(boost: boolean) {
    const c = this.ctx;
    if (!c || c.state !== 'running' || !this.effects || this.mute || !this.drums.length) return;
    const now = c.currentTime,
      first = now - this.lastShot > 0.18;
    this.lastShot = now;
    const src = c.createBufferSource();
    src.buffer = this.drums[this.barrel++ % 4];
    src.playbackRate.value = this.overdrive ? 0.86 : boost ? 1.09 : 1;
    src.connect(this.effects);
    src.onended = () => src.disconnect();
    src.start();
    if (first) this.tone(155, 48, 0.13, 0.22, 'sine');
  }
  hit(armor: boolean) {
    const now = this.ctx?.currentTime ?? 0;
    if (now - this.lastImpact < 0.045) return;
    this.lastImpact = now;
    this.noiseBurst(0.075, 0.16, 'bandpass', armor ? 3800 : 1500, 750, 2.7);
    this.tone(armor ? 1650 : 980, 360, 0.075, 0.035, 'triangle');
    if (armor) this.tone(2710, 1340, 0.08, 0.082, 'triangle');
  }
  explosion(heavy: boolean) {
    this.noiseBurst(
      heavy ? 0.85 : 0.32,
      heavy ? 0.52 : 0.27,
      'lowpass',
      heavy ? 2500 : 3600,
      90,
      0.65,
    );
    this.tone(heavy ? 91 : 130, 29, heavy ? 0.65 : 0.24, heavy ? 0.32 : 0.2, 'sine');
    this.noiseBurst(heavy ? 0.48 : 0.18, 0.12, 'highpass', 1800, 600, 0.5);
  }
  secondary(boss: boolean) {
    this.noiseBurst(boss ? 0.47 : 0.19, boss ? 0.36 : 0.14, 'lowpass', 1750, 84, 0.72);
    this.tone(boss ? 77 : 146, 33, boss ? 0.38 : 0.12, boss ? 0.31 : 0.12, 'sine');
  }
  missile() {
    this.pawl(0, 1140, 0.86);
    this.pawl(0.048, 570, 0.76);
    const c = this.ctx;
    if (c) this.lastShot = c.currentTime;
    this.tone(210, 39, 0.19, 0.43, 'sine');
    this.noiseBurst(0.13, 0.85, 'lowpass', 5400, 420);
    this.noiseBurst(0.52, 0.75, 'bandpass', 650, 3800, 0.9);
    this.tone(320, 1300, 0.23, 0.095, 'triangle', 0.025);
  }
  // Short mechanical accents use the audio clock, independent of frame timing.
  private pawl(delay: number, hz: number, weight: number) {
    this.noiseBurst(0.045, 0.52 * weight, 'bandpass', hz * 2, hz * 0.62, 1.6, delay);
    this.tone(hz, hz * 0.39, 0.052, 0.105 * weight, 'triangle', delay);
  }
  capture(kind: number) {
    if (!kind) return;
    this.strainUntil = (this.ctx?.currentTime ?? 0) + 0.78;
    this.pawl(0, 910, 1);
    this.pawl(0.052, 1370, 0.92);
    if (kind === 1) this.pawl(0.104, 2100, 1);
    else this.tone(86, 345, 0.31, 0.12, 'sawtooth', 0.074);
  }
  forge(kind: number) {
    if (!kind) return;
    this.strainUntil = 0;
    this.pawl(0, 1550, 1);
    this.pawl(0.104, 610, 1.55);
    this.tone(194, 48, 0.18, 0.36, 'sine', 0.104);
    if (kind === 1) this.pawl(0.166, 1790, 1.2);
    else this.tone(310, 77, 0.24, 0.14, 'sawtooth', 0.132);
  }
  // Layer on top of missile() at launch.
  release(kind: number) {
    if (!kind) return;
    this.strainUntil = 0;
    this.pawl(0, 750, 1.35);
    if (kind === 1) {
      this.pawl(0.066, 2350, 1.45);
      this.pawl(0.131, 1820, 1.3);
    } else {
      this.tone(76, 510, 0.4, 0.16, 'sawtooth');
      this.tone(81, 535, 0.4, 0.11, 'triangle');
    }
  }
  missileImpact() {
    this.explosion(true);
    this.tone(145, 38, 0.36, 0.33, 'triangle');
    this.noiseBurst(0.21, 0.62, 'bandpass', 3300, 280, 1.1);
  }
  lock() {
    this.tone(880, 880, 0.045, 0.06, 'triangle');
    this.tone(1320, 1320, 0.08, 0.065, 'triangle', 0.065);
  }
  flyby() {
    this.noiseBurst(0.32, 0.38, 'bandpass', 1800, 115, 0.8);
    this.tone(114, 38, 0.21, 0.2, 'sine');
  }
  boost() {
    this.noiseBurst(0.4, 0.17, 'bandpass', 450, 2200, 0.6);
    this.tone(80, 260, 0.3, 0.09, 'sawtooth');
  }
  damage() {
    this.duck = 0.85;
    this.noiseBurst(0.26, 0.32, 'lowpass', 2500, 100, 0.5);
    this.tone(130, 32, 0.4, 0.21, 'sine');
  }
  freeze() {
    this.duck = 0.32;
  }
}
