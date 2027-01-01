// Render the breech, pressure pulse and returning bolt once per barrel.
export function cannonSample(rate: number, barrel: number) {
  const out = new Float32Array(Math.ceil(rate * 0.16));
  let seed = 12345 + barrel,
    body = 0,
    air = 0;
  const tau = 2 * Math.PI,
    pitch = [1, 0.96, 1.04, 0.985][barrel % 4];
  for (let i = 0; i < out.length; i++) {
    const t = i / rate,
      noise = (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 2147483648 - 1;
    body += (noise - body) * (1 - Math.exp((-tau * 740) / rate));
    air += (noise - air) * (1 - Math.exp((-tau * 4100) / rate));
    const phase = tau * pitch * (82 * t + 1.65 * (1 - Math.exp(-112 * t)));
    const thud = (0.62 * Math.sin(phase) + 0.35 * Math.sin(phase * 2.12)) * Math.exp(-39 * t);
    const crack = (1.85 * body + 0.68 * (air - body)) * Math.exp(-63 * t);
    const u = t - 0.032,
      bolt =
        u < 0
          ? 0
          : (0.24 * Math.sin(tau * 730 * u) + 0.17 * Math.sin(tau * 1273 * u) + 0.6 * air) *
            Math.exp(-132 * u);
    out[i] =
      0.78 *
      Math.tanh((thud + crack + bolt) * 1.6) *
      Math.min(1, t * 1800) *
      Math.min(1, (0.16 - t) * 200);
  }
  return out;
}
