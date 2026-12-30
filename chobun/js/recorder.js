// 自分の声の録音。最新の1本だけをメモリに置き、保存も送信もしない。
let stream, rec, url = null;
export const supported = () => !!(navigator.mediaDevices?.getUserMedia && globalThis.MediaRecorder);
export const lastUrl = () => url;
export const recording = () => rec?.state === 'recording';
export function discard() { if (url) URL.revokeObjectURL(url); url = null; }
export async function start() {
  stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: true } });
  discard(); const parts = [];
  const type = ['audio/mp4', 'audio/webm'].find(t => MediaRecorder.isTypeSupported(t));
  rec = new MediaRecorder(stream, type ? { mimeType: type } : undefined);
  rec.ondataavailable = e => { if (e.data.size) parts.push(e.data); };
  rec.done = new Promise(ok => { rec.onstop = () => { stream.getTracks().forEach(t => t.stop()); if (parts.length) url = URL.createObjectURL(new Blob(parts, { type: rec.mimeType })); ok(url); }; });
  rec.start();
}
export async function stop() { if (!rec) return null; if (rec.state !== 'inactive') rec.stop(); return rec.done; }
