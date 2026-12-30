// 4桁のパスワード。数字そのものは保存せず、計算した値だけを端末に置く。
// これは「家の中の人だけが開ける」ための鍵。データの暗号化ではない（CLAUDE.md参照）。
import { get, put, clear, STORES } from './db.js';
const ITER = 200000;
async function derive(pin, salt, iter) {
  const k = await crypto.subtle.importKey('raw', new TextEncoder().encode(pin), 'PBKDF2', false, ['deriveBits']);
  return new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: iter }, k, 256));
}
export const valid = pin => /^\d{4}$/.test(pin);
export const hasPin = async () => !!(await get('kv', 'pin'));
export async function setPin(pin) {
  if (!valid(pin)) throw new Error('4桁の数字にしてください');
  const salt = crypto.getRandomValues(new Uint8Array(16));
  await put('kv', { salt, iter: ITER, hash: await derive(pin, salt, ITER) }, 'pin');
  await put('kv', { n: 0, until: 0 }, 'fails');
}
export async function waitSec() {
  const f = await get('kv', 'fails'); return Math.max(0, Math.ceil(((f?.until || 0) - Date.now()) / 1000));
}
// 5回まちがえると30秒、その後は1回ごとに倍（最長1時間）待つ。
export async function check(pin) {
  if (await waitSec()) return false;
  const p = await get('kv', 'pin'); if (!p) return false;
  const a = await derive(pin, p.salt, p.iter); let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a[i] ^ p.hash[i];
  if (!diff) { await put('kv', { n: 0, until: 0 }, 'fails'); return true; }
  const n = ((await get('kv', 'fails'))?.n || 0) + 1;
  await put('kv', { n, until: n >= 5 ? Date.now() + Math.min(3600, 30 * 2 ** (n - 5)) * 1000 : 0 }, 'fails');
  return false;
}
export const eraseAll = () => clear(STORES);
