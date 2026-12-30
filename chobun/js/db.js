// 端末内の保存場所（IndexedDB）。項目を足すだけなら版は上げない。
const NAME = 'chobun-trainer';
let dbp;
export const STORES = ['kv', 'tracks', 'audio', 'progress', 'days', 'log', 'content'];
function open() {
  return dbp ||= new Promise((ok, ng) => {
    const r = indexedDB.open(NAME, 1);
    r.onupgradeneeded = () => {
      const d = r.result;
      d.createObjectStore('kv');                                  // 設定・パスワード
      d.createObjectStore('tracks', { keyPath: 'id' });           // 音声の見出し
      d.createObjectStore('audio');                               // 音声そのもの(ArrayBuffer)
      d.createObjectStore('progress', { keyPath: 'id' });         // 音声ごとの進み具合
      d.createObjectStore('days', { keyPath: 'day' });            // 日ごとの学習時間
      d.createObjectStore('log', { keyPath: 'n', autoIncrement: true }); // 学習の履歴
      d.createObjectStore('content', { keyPath: 'lesson' });      // 本文・単語（後から追加）
    };
    r.onsuccess = () => { const d = r.result; d.onversionchange = () => { d.close(); dbp = null; }; d.onclose = () => { dbp = null; }; ok(d); };
    r.onerror = () => { dbp = null; ng(r.error); };
  });
}
// fn(stores) の中で行った書き込みは、全部成功か全部取り消しになる。
export async function tx(names, mode, fn) {
  const d = await open(); names = [].concat(names);
  return new Promise((ok, ng) => {
    const t = d.transaction(names, mode); let out;
    t.oncomplete = () => ok(out && 'result' in out ? out.result : out);
    t.onabort = t.onerror = () => ng(t.error || new Error('保存できませんでした'));
    out = fn(...names.map(n => t.objectStore(n)));
  });
}
export const get = (s, k) => tx(s, 'readonly', o => o.get(k));
export const all = s => tx(s, 'readonly', o => o.getAll());
export const put = (s, v, k) => tx(s, 'readwrite', o => { k === undefined ? o.put(v) : o.put(v, k); });
export const del = (s, k) => tx(s, 'readwrite', o => { o.delete(k); });
export const clear = names => tx(names, 'readwrite', (...o) => { o.forEach(x => x.clear()); });
