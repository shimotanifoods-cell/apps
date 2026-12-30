import { tx, all, get } from './db.js';
import { BUCKET, DONE_RATIO, LESSON_COUNT, expectedTracks } from './config.js';
import { dayKey } from './util.js';
const LOG_MAX = 2000;
const blank = id => ({ id, plays: 0, sec: 0, cov: [], done: false, doneAt: 0, lastAt: 0, pos: 0 });

// 1回の再生のかたまり。聞いた場所と実際の時間をためて、まとめて保存する。
export class Session {
  constructor(track, mode) { this.t = track; this.mode = mode; this.sec = 0; this.pend = 0; this.cov = new Set(); this.start = Date.now(); this.n = null; this.finished = false; this.q = Promise.resolve(); }
  heard(from, to, realSec) {
    this.sec += realSec; this.pend += realSec;
    for (let b = Math.floor(from / BUCKET); b <= Math.floor(to / BUCKET); b++) this.cov.add(b);
  }
  // 続けて呼ばれても順番に保存する
  save(pos, dur, ended = false) { return this.q = this.q.catch(() => {}).then(() => this._save(pos, dur, ended)); }
  async _save(pos, dur, ended) {
    if (!this.pend && !ended) return null;
    const { t } = this, add = this.pend, day = dayKey(); this.pend = 0; let became = false;
    const p = (await get('progress', t.id)) || blank(t.id), d = (await get('days', day)) || { day, sec: 0, lessons: {} };
    const cov = new Set([...p.cov, ...this.cov]);
    p.sec += add; p.lastAt = Date.now(); p.pos = ended ? 0 : pos; p.dur = dur;
    if (ended && !this.finished) { p.plays++; this.finished = true; }
    if (!p.done && dur > 0 && cov.size >= Math.ceil(dur / BUCKET) * DONE_RATIO) { p.done = true; p.doneAt = Date.now(); became = true; }
    p.cov = p.done ? [] : [...cov];
    d.sec += add; d.lessons[t.lesson] = (d.lessons[t.lesson] || 0) + add;
    const rec = { at: this.start, id: t.id, lesson: t.lesson, mode: this.mode, sec: Math.round(this.sec), done: this.finished };
    if (this.n) rec.n = this.n;
    await tx(['progress', 'days', 'log'], 'readwrite', (a, b, c) => {
      a.put(p); b.put(d);
      if (this.sec >= 3) { const r = c.put(rec); r.onsuccess = () => { this.n = r.result; if (r.result > LOG_MAX) c.delete(IDBKeyRange.upperBound(r.result - LOG_MAX)); }; }
    });
    return became ? p : null;
  }
}
export async function setDone(id, done) {
  const p = (await get('progress', id)) || blank(id);
  Object.assign(p, { done, doneAt: done ? Date.now() : 0, cov: [] });
  await tx('progress', 'readwrite', s => { s.put(p); });
}
export async function snapshot() {
  const [tracks, prog, days, log] = await Promise.all(['tracks', 'progress', 'days', 'log'].map(all));
  tracks.sort((a, b) => a.lesson - b.lesson || a.no - b.no);
  const P = new Map(prog.map(p => [p.id, p])), byDay = new Map(days.map(d => [d.day, d]));
  const lessons = Array.from({ length: LESSON_COUNT }, (_, i) => {
    const n = i + 1, ts = tracks.filter(t => t.lesson === n), total = Math.max(expectedTracks(n), ts.length);
    return { n, tracks: ts, total, done: ts.filter(t => P.get(t.id)?.done).length, sec: ts.reduce((a, t) => a + (P.get(t.id)?.sec || 0), 0) };
  });
  const week = Array.from({ length: 7 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - 6 + i); const k = dayKey(d); return { day: k, d, sec: byDay.get(k)?.sec || 0 }; });
  const last = prog.filter(p => p.lastAt && tracks.some(t => t.id === p.id)).sort((a, b) => b.lastAt - a.lastAt)[0];
  return { tracks, P, lessons, week, days, log: log.reverse(), today: byDay.get(dayKey())?.sec || 0, last,
    totalSec: days.reduce((a, d) => a + d.sec, 0), doneCount: tracks.filter(t => P.get(t.id)?.done).length };
}
