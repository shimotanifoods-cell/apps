// MP3の一括取り込み。MP3を何本でも、または全部入りのZIPを1つ選べる。
import { tx, all } from './db.js';
import { LESSON_COUNT } from './config.js';

const ascii = (b, i, n) => String.fromCharCode(...b.subarray(i, i + n));
function id3(bytes) { // アルバム名(TALB)と曲番号(TRCK)だけを読む
  const out = {}; if (ascii(bytes, 0, 3) !== 'ID3') return out;
  const v = bytes[3]; let i = 10;
  while (i + 10 < bytes.length) {
    const id = ascii(bytes, i, 4); if (!/^[A-Z0-9]{4}$/.test(id)) break;
    const s = bytes.subarray(i + 4, i + 8);
    const n = v === 4 ? (s[0] << 21) | (s[1] << 14) | (s[2] << 7) | s[3] : (s[0] << 24 | s[1] << 16 | s[2] << 8 | s[3]) >>> 0;
    if (id === 'TALB' || id === 'TRCK') {
      const d = bytes.subarray(i + 11, i + 10 + n), e = bytes[i + 10];
      const enc = e === 1 ? 'utf-16' : e === 2 ? 'utf-16be' : e === 3 ? 'utf-8' : 'shift_jis';
      out[id] = new TextDecoder(enc).decode(d).replace(/\0+$/, '').trim();
    }
    i += 10 + n;
  }
  return out;
}
const inRange = n => (n >= 1 && n <= LESSON_COUNT ? n : null);
// レッスン番号: フォルダ名 → ファイル名の「L3_」→ MP3内のアルバム名の末尾「_03」の順で調べる。
export function identify(path, bytes, forced) {
  path = path.normalize('NFC').replace(/\\/g, '/');
  const name = path.split('/').pop(), tag = id3(bytes);
  const pick = (s, re) => { const m = re.exec(s || ''); return m ? inRange(+m[1]) : null; };
  const dir = path.slice(0, path.length - name.length);
  const lesson = forced || pick(dir, /LESSON[ _-]?0?(\d{1,2})(?!\d)/i) || pick(name, /(?:^|[._ -])L(\d{1,2})_/i) || pick(tag.TALB, /_(\d{2})$/);
  const no = +(/^(\d{1,3})[._ -]/.exec(name)?.[1] || /^(\d+)/.exec(tag.TRCK || '')?.[1] || 0);
  if (!lesson || !no) return null;
  let title = name.replace(/\.mp3$/i, '').replace(/^\d{1,3}[._ -]+/, '').replace(/ \(?\d+\)?$/, '');
  const m = /^L\d+_(QR|SW1|SW2|ST)_(MT|YT)(.*)$/i.exec(title);
  let kind = 'GUIDE', voice = '';
  if (m) { kind = m[1].toUpperCase(); voice = m[2].toUpperCase(); title = m[3].replace(/^_/, '') || '通し練習'; }
  else if (/^L\d+_/i.test(title)) kind = 'OTHER';
  return { id: `L${String(lesson).padStart(2, '0')}-${String(no).padStart(3, '0')}`, lesson, no, title, kind, voice };
}

function zipName(raw, flag) {
  if (flag & 0x800) return new TextDecoder().decode(raw);
  try { return new TextDecoder('utf-8', { fatal: true }).decode(raw); } catch { return new TextDecoder('shift_jis').decode(raw); }
}
// ZIP全体をメモリに載せず、必要な部分だけ切り出して読む（iPhoneで500MB超を扱うため）。
export async function* zipEntries(file) {
  const tail = new DataView(await file.slice(Math.max(0, file.size - 65557)).arrayBuffer());
  let e = tail.byteLength - 22; while (e >= 0 && tail.getUint32(e, true) !== 0x06054b50) e--;
  if (e < 0) throw new Error('ZIPとして読めません（転送が途中で切れた可能性があります）');
  const count = tail.getUint16(e + 10, true), size = tail.getUint32(e + 12, true), off = tail.getUint32(e + 16, true);
  if (off === 0xffffffff || count === 0xffff) throw new Error('4GBを超えるZIPには対応していません');
  const cd = new DataView(await file.slice(off, off + size).arrayBuffer());
  for (let i = 0, p = 0; i < count; i++) {
    if (p + 46 > cd.byteLength || cd.getUint32(p, true) !== 0x02014b50) throw new Error('ZIPの目次がこわれています');
    const flag = cd.getUint16(p + 8, true), method = cd.getUint16(p + 10, true), csize = cd.getUint32(p + 20, true), usize = cd.getUint32(p + 24, true);
    const nl = cd.getUint16(p + 28, true), xl = cd.getUint16(p + 30, true), cl = cd.getUint16(p + 32, true), lo = cd.getUint32(p + 42, true);
    const path = zipName(new Uint8Array(cd.buffer, p + 46, nl), flag); p += 46 + nl + xl + cl;
    yield { path, size: usize, async read() {
      if (flag & 1) throw new Error('パスワード付きZIPには対応していません');
      const lh = new DataView(await file.slice(lo, lo + 30).arrayBuffer());
      const at = lo + 30 + lh.getUint16(26, true) + lh.getUint16(28, true);
      const part = file.slice(at, at + csize); let buf;
      if (method === 0) buf = await part.arrayBuffer();
      else if (method === 8) buf = await new Response(part.stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer();
      else throw new Error('対応していない圧縮方式です');
      if (buf.byteLength !== usize) throw new Error('ファイルが途中で切れています');
      return buf;
    } };
  }
}
const isMp3 = p => /\.mp3$/i.test(p) && !/(^|\/)(__MACOSX\/|\._)/.test(p);
const looksMp3 = b => ascii(b, 0, 3) === 'ID3' || (b[0] === 0xff && (b[1] & 0xe0) === 0xe0);

export async function importFiles(files, { onProgress = () => {}, lesson = null, signal } = {}) {
  const jobs = [], failed = [];
  for (const f of files) {
    const path = f.webkitRelativePath || f.name;
    if (/\.zip$/i.test(f.name)) {
      try { for await (const z of zipEntries(f)) if (isMp3(z.path)) jobs.push(z); }
      catch (e) { failed.push({ path, why: e.message }); }
    } else if (isMp3(path)) jobs.push({ path, size: f.size, read: () => f.arrayBuffer() });
    else if (!/\.txt$/i.test(path)) failed.push({ path, why: 'MP3かZIPを選んでください' });
  }
  const old = new Map((await all('tracks')).map(t => [t.id, t]));
  const need = jobs.reduce((a, j) => a + j.size, 0), est = await navigator.storage?.estimate?.().catch(() => null);
  if (est?.quota && est.quota - est.usage < need * 0.5) throw new Error(`空き容量が足りない可能性があります（必要: 約${Math.ceil(need / 1048576)}MB）`);
  let added = 0, updated = 0, done = 0;
  for (const j of jobs) {
    if (signal?.aborted) break;
    onProgress({ done, total: jobs.length, name: j.path.split('/').pop() });
    try {
      const buf = await j.read(), b = new Uint8Array(buf);
      if (!looksMp3(b)) throw new Error('MP3として読めません');
      const t = identify(j.path, b.subarray(0, 65536), lesson);
      if (!t) throw new Error('レッスン番号が分かりません。レッスンの画面から追加してください');
      t.size = buf.byteLength; t.addedAt = Date.now();
      // 見出しと音声を同時に保存する。片方だけ残ることはない。
      await tx(['tracks', 'audio'], 'readwrite', (a, c) => { a.put(t); c.put(buf, t.id); });
      old.has(t.id) ? updated++ : added++; old.set(t.id, t);
    } catch (e) {
      if (e?.name === 'QuotaExceededError') throw new Error(`端末の空き容量が足りません。${added + updated}本まで保存しました。容量を空けて、もう一度選ぶと続きから入ります`);
      failed.push({ path: j.path, why: e?.message || '読み込めませんでした' });
    }
    done++;
  }
  onProgress({ done, total: jobs.length, name: '' });
  return { added, updated, failed, total: jobs.length, aborted: !!signal?.aborted };
}
