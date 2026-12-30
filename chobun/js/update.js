// アプリの更新と、保存した記録の引き継ぎ。
// 新しい版は裏で用意し、利用者が「更新する」を押した時だけ切りかわる。音声・記録・本文・パスワードには触れない。
import { get, put, all, tx } from './db.js';
let reg = null, asked = false; const subs = new Set();
export const ready = () => !!(reg?.waiting && navigator.serviceWorker.controller);
export const onReady = f => { subs.add(f); if (ready()) f(); };
const tell = () => { if (ready()) subs.forEach(f => f()); };
export async function init() {
  if (!('serviceWorker' in navigator)) return;
  const had = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (had && asked) location.reload(); });
  reg = await navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' });
  reg.addEventListener('updatefound', () => { const w = reg.installing; w?.addEventListener('statechange', () => { if (w.state === 'installed') tell(); }); });
  tell();
  let last = Date.now();
  document.addEventListener('visibilitychange', () => { if (!document.hidden && Date.now() - last > 3600000) { last = Date.now(); reg.update().catch(() => {}); } });
}
// 'ready' 新しい版あり / 'latest' 最新 / 'offline' 確認できない
export async function check() {
  if (!reg) return 'offline'; if (ready()) return 'ready';
  try { await reg.update(); } catch { return 'offline'; }
  const w = reg.installing;
  if (w) await new Promise(ok => { w.addEventListener('statechange', () => { if (w.state !== 'installing') ok(); }); setTimeout(ok, 30000); });
  return ready() ? 'ready' : 'latest';
}
export function apply() { if (!ready()) return false; asked = true; reg.waiting.postMessage('apply'); return true; }

// 保存の形を変える時は、末尾に「前の形 → 次の形」の関数を1つ足す。既にあるものは変えない・消さない。
// 例: async () => { const p = await all('progress'); await tx('progress', 'readwrite', s => p.forEach(x => s.put({ ...x, level: 0 }))); }
export const MIGRATIONS = [];
const KEEP = ['progress', 'days', 'log', 'content'];
export async function migrate(steps = MIGRATIONS) {
  const now = await get('kv', 'schema');
  if (now === undefined) return put('kv', steps.length, 'schema'); // はじめて使う端末
  if (now >= steps.length) return;
  const safe = {}; for (const s of KEEP) safe[s] = await all(s);
  await put('kv', safe, 'before-update'); // 直す前の控え
  try { for (let i = now; i < steps.length; i++) { await steps[i](); await put('kv', i + 1, 'schema'); } }
  catch (e) { // 途中で失敗したら、直す前に戻す
    await tx(KEEP, 'readwrite', (...st) => st.forEach((s, i) => { s.clear(); safe[KEEP[i]].forEach(r => s.put(r)); })); await put('kv', now, 'schema'); throw e;
  }
}
