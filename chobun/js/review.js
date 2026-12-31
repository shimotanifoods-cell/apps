// 「あとで見直す」チェック。単語・文・本の場所・音声の区間を同じ形で持つ（kv の review）。
import { get, put } from './db.js';
let M = {};
export async function load() { M = (await get('kv', 'review')) || {}; return M; }
const save = () => put('kv', M, 'review');
export const has = id => !!M[id] && !M[id].ok;
export const item = id => M[id];
export const list = ok => Object.values(M).filter(x => !!x.ok === ok).sort((a, b) => a.lesson - b.lesson || a.at - b.at);
export const count = () => list(false).length;
// 新しく付ける。前に「できた」にしたものは、回数を足して戻す
export async function add(x) { const o = M[x.id]; M[x.id] = { ng: 0, note: '', ...o, ...x, at: o?.at || Date.now(), ok: 0 }; M[x.id].ng++; await save(); }
export async function remove(id) { delete M[id]; await save(); }
export async function toggle(x) { if (has(x.id)) { await remove(x.id); return false; } await add(x); return true; }
export async function answer(id, good) { const x = M[id]; if (!x) return; if (good) x.ok = Date.now(); else { x.ok = 0; x.ng++; } await save(); }
export async function note(id, t) { if (M[id]) { M[id].note = t.slice(0, 1000); await save(); } }
export const clean = o => Object.fromEntries(Object.entries(o && typeof o === 'object' ? o : {}).filter(([k, x]) => x?.id === k && ['word', 'sent', 'page', 'clip'].includes(x.type)).map(([k, x]) => [k, { ...x, lesson: +x.lesson || 0, label: String(x.label || ''), note: String(x.note || ''), ng: +x.ng || 1, at: +x.at || 0, ok: +x.ok || 0 }]));
