// A babbling stream (Dipesh, 19 Dec 2026): brown noise through a very resonant high-pass filter
// whose cutoff wanders slowly, so it gurgles like water over stones. Two voices, low and high.
// Written into a looping buffer. It is rendered 80 ms past the end and that natural continuation
// is faded into the start, so the last sample flows into the first and the loop has no click.

const VOICES = [
  { wander: 14, centre: 500, swing: 650, level: 1 },
  { wander: 20, centre: 1000, swing: 1300, level: 0.75 },
];
const RESONANCE = 1 / 0.03;
export const STREAM_RMS = 0.05;

export function fillStream(out: Float32Array, sampleRate: number, random: () => number = Math.random): void {
  const n = out.length;
  const seam = Math.min(n >> 1, Math.floor(sampleRate * 0.08));
  const full = new Float32Array(n + seam);
  for (const voice of VOICES) {
    let brown = 0, pole = 0, drift = 0, slow1 = 0, slow2 = 0;
    let x1 = 0, x2 = 0, y1 = 0, y2 = 0, b0 = 0, b1 = 0, b2 = 0, a1 = 0, a2 = 0;
    const smooth = Math.exp((-2 * Math.PI * voice.wander) / sampleRate);
    const voiceOut = new Float32Array(full.length);
    let energy = 0;
    for (let i = 0; i < full.length; i++) {
      brown += (random() * 2 - 1) / 8;
      if (brown > 1) brown = 2 - brown; else if (brown < -1) brown = -2 - brown;
      pole = 0.01 * brown + 0.99 * pole;
      drift += (random() * 2 - 1) / 8;
      if (drift > 1) drift = 2 - drift; else if (drift < -1) drift = -2 - drift;
      slow1 = (1 - smooth) * drift + smooth * slow1;
      slow2 = (1 - smooth) * slow1 + smooth * slow2;
      if (i % 16 === 0) {
        const f = Math.min(sampleRate * 0.45, Math.max(80, voice.centre + voice.swing * slow2 * 4));
        const w = (2 * Math.PI * f) / sampleRate, alpha = Math.sin(w) / (2 * RESONANCE), cos = Math.cos(w), a0 = 1 + alpha;
        b0 = (1 + cos) / 2 / a0; b1 = -(1 + cos) / a0; b2 = (1 + cos) / 2 / a0; a1 = (-2 * cos) / a0; a2 = (1 - alpha) / a0;
      }
      const y = b0 * pole + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2;
      x2 = x1; x1 = pole; y2 = y1; y1 = y;
      voiceOut[i] = y; energy += y * y;
    }
    const scale = voice.level / Math.sqrt(energy / full.length || 1);
    for (let i = 0; i < full.length; i++) full[i] += voiceOut[i] * scale;
  }
  // The start fades from the sound that follows the end into its own sound.
  for (let i = 0; i < n; i++) {
    if (i < seam) { const blend = i / seam; out[i] = full[i] * blend + full[n + i] * (1 - blend); }
    else out[i] = full[i];
  }
  let energy = 0;
  for (let i = 0; i < n; i++) energy += out[i] * out[i];
  const scale = STREAM_RMS / Math.sqrt(energy / n || 1);
  for (let i = 0; i < n; i++) out[i] *= scale;
}
