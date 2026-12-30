// 無音を手がかりに、音声をフレーズに分ける。端末の中だけで計算する。
const MIN_GAP = { short: 0.22, mid: 0.38, long: 0.7 };
const FRAME = 0.02;
export function split(samples, rate, mode = 'mid') {
  const n = Math.max(1, Math.round(rate * FRAME)), frames = Math.floor(samples.length / n), rms = new Float32Array(frames);
  for (let i = 0; i < frames; i++) { let s = 0; for (let j = i * n; j < (i + 1) * n; j++) s += samples[j] * samples[j]; rms[i] = Math.sqrt(s / n); }
  if (!frames) return [];
  const sorted = Float32Array.from(rms).sort(), q = x => sorted[Math.min(frames - 1, Math.floor(frames * x))];
  const loud = q(0.95), th = Math.max(0.0015, Math.min(loud * 0.08, Math.max(q(0.05) * 3, loud * 0.03)));
  const gap = Math.round(MIN_GAP[mode] / FRAME), raw = []; let start = -1, quiet = 0;
  for (let i = 0; i < frames; i++) {
    if (rms[i] > th) { if (start < 0) start = i; quiet = 0; }
    else if (start >= 0 && ++quiet >= gap) { raw.push([start, i - quiet + 1]); start = -1; quiet = 0; }
  }
  if (start >= 0) raw.push([start, frames - quiet]);
  const total = samples.length / rate, out = [];
  for (const [a, b] of raw) {
    if ((b - a) * FRAME < 0.12) continue; // 雑音
    const s = Math.max(0, a * FRAME - 0.08), e = Math.min(total, b * FRAME + 0.15), last = out[out.length - 1];
    if (last && last[1] - last[0] < 0.5 && s - last[1] < 0.5) last[1] = e; else out.push([s, Math.max(e, s + 0.2)]);
  }
  for (let i = 1; i < out.length; i++) if (out[i][0] < out[i - 1][1]) out[i][0] = out[i - 1][1] = (out[i][0] + out[i - 1][1]) / 2;
  return out;
}
export async function analyze(buf, mode) {
  const C = globalThis.OfflineAudioContext || globalThis.webkitOfflineAudioContext; let au, err;
  for (const r of [8000, 22050, 44100]) { // 低い周波数で読み、メモリを節約する
    try { au = await new C(1, 1, r).decodeAudioData(buf.slice(0)); break; } catch (e) { err = e; }
  }
  if (!au) throw err;
  return split(au.getChannelData(0), au.sampleRate, mode);
}
