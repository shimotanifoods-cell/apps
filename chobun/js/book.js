// 本（PDF・ページの写真）。端末の中だけに保存し、大きなPDFも必要な所だけ読む。
// 保存先は kv: book={docs,marks,last}、bk:文書id:番号（4MBずつ）。IndexedDBの版は上げない。
import { get, put, tx } from './db.js';
import { LESSON_COUNT } from './config.js';
const CH = 4 * 1048576;
export const PARTS = ['本文', '日本語訳', '単語', '解説', '問題', 'その他'];
let B = null, lib = null, cur = null;
export async function load() { return B = { docs: [], marks: [], last: null, ...(await get('kv', 'book')) }; }
export const state = () => B;
const save = () => put('kv', B, 'book');
// ページの住所は「文書id:ページ番号」。文書idは中身から作るので、別の機械に同じ本を入れても一致する。
export const pages = () => B.docs.flatMap(d => Array.from({ length: d.pages }, (_, i) => `${d.id}:${i + 1}`));
async function idOf(kind, size, first) {
  const x = new Uint8Array(await crypto.subtle.digest('SHA-256', first)); return kind + size.toString(36) + '-' + [...x.slice(0, 5)].map(v => v.toString(16).padStart(2, '0')).join('');
}
async function pdfjs() {
  if (!lib) { lib = await import('../lib/pdf.min.mjs'); lib.GlobalWorkerOptions.workerSrc = new URL('../lib/pdf.worker.min.mjs', import.meta.url).href; }
  return lib;
}
async function openPdf(d) {
  const L = await pdfjs(), first = await get('kv', `bk:${d.id}:0`); if (!first) throw new Error('本のデータが見つかりません。入れ直してください');
  class Tr extends L.PDFDataRangeTransport {
    async requestDataRange(a, b) {
      try {
        const out = new Uint8Array(b - a);
        for (let i = Math.floor(a / CH); i * CH < b; i++) {
          const c = new Uint8Array(await get('kv', `bk:${d.id}:${i}`)), s = Math.max(a, i * CH), e = Math.min(b, i * CH + c.length); out.set(c.subarray(s - i * CH, e - i * CH), s - a);
        }
        this.onDataRange(a, out);
      } catch (e) { console.warn('book', e); this.onDataRange(a, null); }
    }
  }
  const head = new Uint8Array(first).slice(0, Math.min(d.size, 262144));
  return L.getDocument({ range: new Tr(d.size, head), rangeChunkSize: 262144, disableAutoFetch: true, disableStream: true, isEvalSupported: false, enableXfa: false }).promise;
}
async function doc(id) {
  if (cur?.id === id) return cur.p;
  closeDoc(); const d = B.docs.find(x => x.id === id); if (!d) throw new Error('このページの本は入っていません');
  cur = { id, p: openPdf(d) }; cur.p.catch(() => { if (cur?.id === id) cur = null; }); return cur.p;
}
export function closeDoc() { const c = cur; cur = null; c?.p.then(x => x.destroy()).catch(() => {}); }
const dropChunks = id => tx('kv', 'readwrite', s => { s.delete(IDBKeyRange.bound(`bk:${id}:`, `bk:${id}:\uffff`)); });
async function shrink(file) { // 写真は長い辺2400pxにして容量をおさえる
  const u = URL.createObjectURL(file);
  try {
    const im = new Image(); im.src = u; await im.decode(); const k = Math.min(1, 2400 / Math.max(im.naturalWidth, im.naturalHeight));
    const c = document.createElement('canvas'); c.width = Math.round(im.naturalWidth * k); c.height = Math.round(im.naturalHeight * k); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
    return await (await new Promise(ok => c.toBlob(ok, 'image/jpeg', .85))).arrayBuffer();
  } finally { URL.revokeObjectURL(u); }
}
export async function add(files, onProgress = () => {}) {
  await load(); const out = { pages: 0, failed: [], same: 0, blank: 0 };
  const list = [...files].sort((a, b) => a.name.localeCompare(b.name, 'ja', { numeric: true }));
  for (const [k, f] of list.entries()) {
    onProgress(`${list.length > 1 ? `${k + 1}/${list.length}　` : ''}${f.name}`, 0);
    const pdf = /\.pdf$/i.test(f.name) || f.type === 'application/pdf'; let id;
    try {
      let d;
      if (pdf) {
        const first = await f.slice(0, CH).arrayBuffer(); if (new TextDecoder('latin1').decode(first.slice(0, 1024)).indexOf('%PDF-') < 0) throw new Error('PDFとして読めません');
        id = await idOf('p', f.size, first); if (B.docs.some(x => x.id === id)) { out.same++; id = null; continue; }
        for (let i = 0; i * CH < f.size; i++) { await put('kv', await f.slice(i * CH, (i + 1) * CH).arrayBuffer(), `bk:${id}:${i}`); onProgress(f.name, Math.min(1, (i + 1) * CH / f.size)); }
        d = { id, name: f.name.normalize('NFC'), type: 'pdf', size: f.size, pages: 0 };
        const p = await openPdf(d); d.pages = p.numPages; await p.destroy();
      } else if (/^image\//.test(f.type) || /\.(jpe?g|png|heic|webp)$/i.test(f.name)) {
        const buf = await shrink(f); id = await idOf('i', buf.byteLength, buf); if (B.docs.some(x => x.id === id)) { out.same++; id = null; continue; }
        await put('kv', buf, `bk:${id}:0`); d = { id, name: f.name.normalize('NFC'), type: 'img', size: buf.byteLength, pages: 1 };
      } else throw new Error('PDFか写真を選んでください');
      B.docs.push(d); await save(); out.pages += d.pages; if (d.pages === 1 && await isBlank(`${d.id}:1`).catch(() => false)) out.blank++;
    } catch (e) {
      if (id) await dropChunks(id).catch(() => {});
      out.failed.push({ name: f.name, why: e?.name === 'QuotaExceededError' ? '端末の空き容量が足りません' : e?.name === 'PasswordException' ? 'パスワード付きのPDFは読めません' : e?.name === 'InvalidPDFException' ? 'PDFがこわれています' : e?.message || '読めませんでした' });
    }
  }
  return out;
}
export async function removeDoc(id) {
  closeDoc(); B.docs = B.docs.filter(d => d.id !== id); if (B.last?.startsWith(id + ':')) B.last = null;
  await save(); await dropChunks(id); // 区切りとチェックは残す。同じ本を入れ直せば元どおりになる
}
let job = 0, task = null;
// 途中で次のページへ移ったら、前の描画はやめる（false を返す）
export async function render(p, canvas, cssW, max = 2600) {
  const my = ++job; task?.cancel?.(); const [id, n] = split(p), d = B.docs.find(x => x.id === id), dpr = Math.min(2, devicePixelRatio || 1);
  if (d?.type === 'img') {
    const u = URL.createObjectURL(new Blob([await get('kv', `bk:${id}:0`)], { type: 'image/jpeg' }));
    try { const im = new Image(); im.src = u; await im.decode(); if (my !== job) return false; const w = Math.min(max, cssW * dpr, im.naturalWidth); canvas.width = w; canvas.height = Math.round(w * im.naturalHeight / im.naturalWidth); canvas.getContext('2d').drawImage(im, 0, 0, canvas.width, canvas.height); } finally { URL.revokeObjectURL(u); }
    return true;
  }
  const pg = await (await doc(id)).getPage(n); if (my !== job) return false;
  const v = pg.getViewport({ scale: 1 }), vp = pg.getViewport({ scale: Math.min(max, cssW * dpr) / v.width }), c = document.createElement('canvas'); c.width = Math.floor(vp.width); c.height = Math.floor(vp.height);
  task = pg.render({ canvasContext: c.getContext('2d'), viewport: vp });
  try { await task.promise; } catch (e) { if (e?.name === 'RenderingCancelledException') return false; throw e; } finally { pg.cleanup(); }
  if (my !== job) return false; canvas.width = c.width; canvas.height = c.height; canvas.getContext('2d').drawImage(c, 0, 0); c.width = c.height = 0; return true;
}
// 何も写っていないページかどうか（明るさの細かい変化がほとんど無い）
async function isBlank(p) {
  const c = document.createElement('canvas'); await render(p, c, 200); const w = c.width, a = c.getContext('2d').getImageData(0, 0, w, c.height).data; let e = 0, n = 0;
  for (let y = Math.floor(c.height * .12); y < c.height * .88; y += 2) for (let x = Math.floor(w * .15); x < w * .8; x += 1) { const i = (y * w + x) * 4; if (Math.abs(a[i + 1] - a[i + 5]) > 24) e++; n++; }
  return e / n < .002;
}
export const split = p => { const i = p.lastIndexOf(':'); return [p.slice(0, i), +p.slice(i + 1)]; };
export async function setLast(p) { B.last = p; await save(); }
// ---- 区切り: 「このページから Lesson 3 の 本文」。次の区切りの前までがその部分 ----
export function sections() {
  const all = pages(), at = new Map(all.map((p, i) => [p, i]));
  const m = B.marks.filter(x => at.has(x.p)).map(x => ({ ...x, i: at.get(x.p) })).sort((a, b) => a.i - b.i);
  return m.map((x, k) => ({ ...x, end: (m[k + 1]?.i ?? all.length) - 1 }));
}
export const sectionAt = p => { const i = pages().indexOf(p); return sections().filter(s => s.i <= i).pop() || null; };
export async function mark(p, lesson, part) { B.marks = B.marks.filter(x => x.p !== p); if (lesson) B.marks.push({ p, lesson, part }); await save(); }
export const cleanMarks = a => (Array.isArray(a) ? a : []).filter(x => typeof x?.p === 'string' && Number.isInteger(x.lesson) && x.lesson >= 1 && x.lesson <= LESSON_COUNT && PARTS.includes(x.part)).map(({ p, lesson, part }) => ({ p, lesson, part }));
export async function mergeMarks(a) { await load(); const n = cleanMarks(a), s = new Set(n.map(x => x.p)); B.marks = [...B.marks.filter(x => !s.has(x.p)), ...n]; await save(); return n.length; }
