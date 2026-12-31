// 書籍の内容（本文・訳・単語・メモ）。後から追加でき、端末内だけに保存する。形式は docs/content-format.md。
import { get, put, all, tx, clear } from './db.js';
import { LESSON_COUNT } from './config.js';
const str = (v, max = 200000) => (typeof v === 'string' ? v.slice(0, max) : '');
export function clean(x) {
  const n = Number(x?.lesson); if (!Number.isInteger(n) || n < 1 || n > LESSON_COUNT) throw new Error(`レッスン番号が正しくありません: ${x?.lesson}`);
  const arr = v => (Array.isArray(v) ? v : []);
  // 知らない項目も消さずに残す（将来の版で使えるように）
  return { ...x, lesson: n, title: str(x.title, 300), notes: str(x.notes),
    passages: arr(x.passages).map(p => ({ ...p, title: str(p?.title, 300), paragraphs: arr(p?.paragraphs).map(q => ({ ...q, en: str(q?.en), ja: str(q?.ja) })) })),
    vocab: arr(x.vocab).map(v => ({ ...v, en: str(v?.en, 500), ja: str(v?.ja, 1000), note: str(v?.note, 2000) })).filter(v => v.en || v.ja) };
}
export const getContent = n => get('content', n);
export const saveContent = c => put('content', { ...clean(c), updatedAt: Date.now() });
export const hasBody = c => !!c?.passages?.some(p => p.paragraphs.some(q => q.en || q.ja));
const paras = s => s.replace(/\r/g, '').split(/\n\s*\n/).map(x => x.trim().replace(/\n/g, ' ')).filter(Boolean);
export function fromForm({ lesson, title, en, ja, vocab, notes }, prev) {
  const E = paras(en), J = paras(ja), n = Math.max(E.length, J.length);
  const words = vocab.split('\n').map(l => l.trim()).filter(Boolean).map(l => { const [a, b = '', c = ''] = l.split(/\s*(?:\||｜|\t|＝|=)\s*/); return { en: a, ja: b, note: c }; });
  return { ...(prev || {}), lesson, title, notes, vocab: words,
    passages: [{ ...(prev?.passages?.[0] || {}), title: '', paragraphs: Array.from({ length: n }, (_, i) => ({ en: E[i] || '', ja: J[i] || '' })) }, ...(prev?.passages?.slice(1) || [])] };
}
export function toForm(c) {
  const p = c?.passages?.[0]?.paragraphs || [];
  return { title: c?.title || '', en: p.map(x => x.en).join('\n\n'), ja: p.map(x => x.ja).join('\n\n'), notes: c?.notes || '',
    vocab: (c?.vocab || []).map(v => [v.en, v.ja, v.note].filter((x, i) => x || i < 2).join(' | ')).join('\n') };
}
import { mergeMarks, cleanMarks } from './book.js';
import * as RV from './review.js';
import { cleanSync } from './study.js';
export async function importContent(text) {
  let j; try { j = JSON.parse(text); } catch { throw new Error('教材ファイル（JSON）として読めません'); }
  if (j?.format !== 'chobun-content' || !Array.isArray(j.lessons)) throw new Error('教材ファイルの形式が違います');
  const list = j.lessons.map(clean); if (!list.length) throw new Error('レッスンが入っていません');
  await tx('content', 'readwrite', s => list.forEach(c => s.put({ ...c, updatedAt: Date.now() })));
  if (j.book?.marks) await mergeMarks(j.book.marks); // 本の区切り・文と音声の時刻も一緒に入れられる
  if (j.sync) await put('kv', { ...(await get('kv', 'sync')), ...cleanSync(j.sync) }, 'sync');
  return list.length;
}
// 控え: 記録・教材・設定。音声とパスワードは入れない。
const PARTS = ['progress', 'days', 'log', 'content'];
export async function makeBackup() {
  const o = { format: 'chobun-backup', version: 1, at: new Date().toISOString(), settings: await get('kv', 'settings') };
  for (const s of PARTS) o[s] = await all(s);
  o.review = (await get('kv', 'review')) || {}; o.marks = (await get('kv', 'book'))?.marks || []; o.sync = (await get('kv', 'sync')) || {};
  return JSON.stringify(o);
}
export async function restoreBackup(text) {
  let j; try { j = JSON.parse(text); } catch { throw new Error('控えのファイルとして読めません'); }
  if (j?.format !== 'chobun-backup' || j.version !== 1) throw new Error('控えの形式が違います');
  const key = { progress: 'id', days: 'day', log: 'n', content: 'lesson' };
  for (const s of PARTS) if (!Array.isArray(j[s]) || j[s].some(r => r?.[key[s]] == null)) throw new Error('控えの中身がこわれています');
  j.content = j.content.map(clean);
  j.progress.forEach(p => { if (!Array.isArray(p.cov)) p.cov = []; });
  j.days.forEach(d => { d.sec = Number(d.sec) || 0; d.lessons ||= {}; });
  await tx(PARTS, 'readwrite', (...st) => st.forEach((s, i) => { s.clear(); j[PARTS[i]].forEach(r => s.put(r)); }));
  if (j.review) await put('kv', RV.clean(j.review), 'review'); // 1.2までの控えには無い
  if (j.marks) await put('kv', { docs: [], last: null, ...(await get('kv', 'book')), marks: cleanMarks(j.marks) }, 'book');
  if (j.sync) await put('kv', cleanSync(j.sync), 'sync');
  if (j.settings) await put('kv', j.settings, 'settings');
}
