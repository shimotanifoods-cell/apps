// 再生の中心。画面のことは知らず、変化があれば 'change' / 'tick' / 'saved' を知らせる。
import { get, put } from './db.js';
import { DEFAULT_SETTINGS } from './config.js';
import { Session } from './progress.js';
import { analyze } from './segments.js';

class Player extends EventTarget {
  constructor() {
    super();
    const a = this.a = new Audio(); a.preload = 'auto'; a.preservesPitch = a.webkitPreservesPitch = true;
    Object.assign(this, { list: [], i: -1, set: { ...DEFAULT_SETTINGS }, A: null, B: null, phrase: null, url: null, ahead: null, lastCt: null, saveAt: 0, token: 0, error: '' });
    a.addEventListener('play', () => { this.lastCt = a.currentTime; this.emit(); });
    a.addEventListener('pause', () => { this.track1(); this.save(); this.emit(); });
    a.addEventListener('timeupdate', () => this.tick());
    a.addEventListener('seeking', () => { this.lastCt = null; });
    a.addEventListener('seeked', () => { this.lastCt = a.currentTime; });
    a.addEventListener('ended', () => this.ended());
    a.addEventListener('error', () => { if (a.getAttribute('src')) { this.error = 'この音声を再生できません。取り込み直してください'; this.emit(); } });
    addEventListener('pagehide', () => this.save());
    document.addEventListener('visibilitychange', () => { if (document.hidden) this.save(); else this.keepAwake(); });
    const ms = navigator.mediaSession, on = (k, f) => { try { ms?.setActionHandler(k, f); } catch {} };
    on('play', () => this.play()); on('pause', () => this.pause());
    on('previoustrack', () => this.step(-1)); on('nexttrack', () => this.step(1));
    on('seekto', e => this.seek(e.seekTime));
  }
  get t() { return this.list[this.i]; }
  get dur() { return Number.isFinite(this.a.duration) ? this.a.duration : 0; }
  // 「声に出す時間」の無音も、再生中として扱う
  get playing() { return !this.a.paused || !!this.phrase?.timer; }
  emit(type = 'change') { this.dispatchEvent(new Event(type)); }
  async init() { this.set = { ...DEFAULT_SETTINGS, ...(await get('kv', 'settings')) }; }
  async change(patch) { Object.assign(this.set, patch); this.applyRate(); this.emit(); await put('kv', { ...this.set }, 'settings'); }
  applyRate() { this.a.defaultPlaybackRate = this.a.playbackRate = this.set.rate; }

  async open(list, i, { play = true, pos = 0 } = {}) {
    const tk = ++this.token; this.stopPhrase(); this.track1(); this.save(); this.a.pause();
    this.list = list; this.i = i; this.A = this.B = null; this.error = ''; this.lastCt = null;
    const t = this.t; this.ses = null; this.emit();
    let url;
    if (this.ahead?.id === t.id) { url = this.ahead.url; this.ahead = null; }
    else { const buf = await get('audio', t.id); if (tk !== this.token) return; if (!buf) { this.error = '音声が見つかりません。取り込み直してください'; return this.emit(); } url = URL.createObjectURL(new Blob([buf], { type: 'audio/mpeg' })); }
    const old = this.url; this.url = url; this.ses = new Session(t, 'listen');
    this.a.src = url; this.applyRate(); if (old) URL.revokeObjectURL(old);
    if (pos > 0) this.a.addEventListener('loadedmetadata', () => { if (tk === this.token && pos < this.dur - 3) this.a.currentTime = pos; }, { once: true });
    if (navigator.mediaSession && globalThis.MediaMetadata) navigator.mediaSession.metadata = new MediaMetadata({ title: t.title, artist: `Lesson ${t.lesson}`, album: '英語長文トレーニング' });
    if (play) await this.play();
    this.prepareNext(tk);
  }
  // 画面を消していても途切れず次へ進めるよう、次の音声を先に読んでおく
  async prepareNext(tk) {
    const n = this.list[this.i + 1] || (this.set.loop === 'all' && this.list[0]);
    if (this.ahead) { URL.revokeObjectURL(this.ahead.url); this.ahead = null; }
    if (!n || n.id === this.t.id) return;
    const buf = await get('audio', n.id).catch(() => null);
    if (buf && tk === this.token) this.ahead = { id: n.id, url: URL.createObjectURL(new Blob([buf], { type: 'audio/mpeg' })) };
  }
  async play() {
    if (this.phrase) return this.phrasePlay();
    return this.start();
  }
  async start() {
    this.error = '';
    try { await this.a.play(); this.applyRate(); this.keepAwake(); }
    catch (e) { if (e.name === 'NotAllowedError') this.error = '再生ボタンをもう一度押してください'; else if (e.name !== 'AbortError') this.error = '再生できませんでした'; this.emit(); }
  }
  pause() { if (this.phrase) this.clearGap(); this.a.pause(); this.emit(); }
  toggle() { return this.playing ? this.pause() : this.play(); }
  seek(s) { this.a.currentTime = Math.max(0, Math.min(this.dur || 0, s)); if (this.phrase) this.phrase.k = this.phraseAt(this.a.currentTime); this.emit('tick'); }
  skip(d) { this.seek(this.a.currentTime + d); }
  step(d) {
    if (d < 0 && this.a.currentTime > 4) return this.seek(0);
    let j = this.i + d; if (this.set.loop === 'all') j = (j + this.list.length) % this.list.length;
    if (this.list[j]) return this.open(this.list, j);
  }
  // 実際に聞いた分だけを数える。飛ばした分は数えない。
  track1() {
    const c = this.a.currentTime;
    if (this.lastCt != null && this.ses) { const d = c - this.lastCt; if (d > 0 && d < 5 * this.set.rate) this.ses.heard(this.lastCt, c, d / this.set.rate); }
    this.lastCt = c;
  }
  tick() {
    if (!this.a.paused) {
      this.track1();
      if (!this.phrase && this.B != null && this.a.currentTime >= this.B) this.a.currentTime = this.A;
      if (Date.now() - this.saveAt > 10000) this.save();
    }
    this.emit('tick');
  }
  async save(ended = false) {
    const s = this.ses; if (!s) return; this.saveAt = Date.now();
    try { const became = await s.save(this.a.currentTime, this.dur, ended); if (became || ended) this.dispatchEvent(new CustomEvent('saved', { detail: { done: !!became } })); }
    catch { this.error = '学習記録を保存できませんでした。端末の空き容量を確認してください'; this.emit(); }
  }
  ended() {
    this.track1();
    if (this.phrase) return; // フレーズ練習は phraseLoop が進める
    if (this.B != null) { this.a.currentTime = this.A; return this.start(); }
    this.save(true);
    const { loop } = this.set;
    if (loop === 'one') { this.ses = new Session(this.t, 'listen'); this.a.currentTime = 0; return this.start(); }
    if (loop === 'stop') return this.emit();
    if (this.list[this.i + 1]) return this.open(this.list, this.i + 1);
    if (loop === 'all') return this.open(this.list, 0);
    this.emit();
  }
  markAB() {
    const c = this.a.currentTime;
    if (this.A == null) this.A = c; else if (this.B == null) { if (c - this.A < 0.5) return false; this.B = c; this.a.currentTime = this.A; } else this.A = this.B = null;
    this.emit(); return true;
  }

  // ---- フレーズ練習: 1文聞く → 同じ長さの間に声に出す → 次へ ----
  phraseAt(c) { const s = this.phrase.segs, k = s.findIndex(x => c < x[1] - 0.05); return k < 0 ? s.length - 1 : k; }
  async startPhrase() {
    const t = this.t, tk = this.token, mode = this.set.split, key = `seg:${t.id}:${t.size}:${mode}:1`;
    this.pause(); this.track1(); await this.save(); this.phrase = { segs: null, k: 0, r: 0, phase: 'wait' }; this.emit();
    try {
      let segs = await get('kv', key);
      if (!segs) { segs = await analyze(await get('audio', t.id), mode); await put('kv', segs, key); }
      if (tk !== this.token || !this.phrase) return;
      if (!segs.length) throw new Error('empty');
      this.A = this.B = null; this.ses = new Session(t, 'phrase'); this.phrase.segs = segs; this.phrase.k = this.phraseAt(this.a.currentTime); this.phrase.phase = 'idle'; this.emit();
    } catch { if (tk === this.token) { this.phrase = null; this.error = 'この音声はフレーズに分けられませんでした'; this.emit(); } }
  }
  clearGap() { const p = this.phrase; clearTimeout(p.timer); clearInterval(p.watch); p.timer = p.watch = null; p.phase = 'idle'; p.run = (p.run || 0) + 1; }
  stopPhrase() { if (!this.phrase) return; this.clearGap(); this.phrase = null; if (this.ses) { this.track1(); this.a.pause(); this.save(); this.ses = this.t ? new Session(this.t, 'listen') : null; } this.emit(); }
  async phrasePlay() {
    const p = this.phrase; if (!p?.segs) return; this.clearGap(); const run = p.run;
    const [s] = p.segs[p.k]; this.a.currentTime = s; p.phase = 'listen'; await this.start();
    if (this.phrase !== p || p.run !== run) return;
    if (this.a.paused && !this.a.ended) { p.phase = 'idle'; return this.emit(); }
    p.watch = setInterval(() => { if (this.a.currentTime >= p.segs[p.k][1] || this.a.ended) this.phraseGap(); }, 25);
    this.emit();
  }
  phraseGap() {
    const p = this.phrase, [s, e] = p.segs[p.k]; clearInterval(p.watch); p.watch = null; this.a.pause();
    const ms = this.set.gap ? Math.max(700, (e - s) / this.set.rate * this.set.gap * 1000) : 60;
    p.phase = 'speak'; p.gapMs = ms;
    p.timer = setTimeout(() => {
      p.timer = null;
      if (++p.r < this.set.times) return this.phrasePlay();
      p.r = 0;
      if (p.k + 1 < p.segs.length) { p.k++; return this.phrasePlay(); }
      p.k = 0; p.phase = 'idle'; this.save(true).then(() => { if (this.phrase === p) this.ses = new Session(this.t, 'phrase'); }); this.a.currentTime = p.segs[0][0]; this.emit();
    }, ms);
    if (this.ses) { this.ses.sec += ms / 1000; this.ses.pend += ms / 1000; } // 声に出す時間も学習時間
    this.emit();
  }
  phraseStep(d) { const p = this.phrase; if (!p?.segs) return; const go = this.playing; p.r = 0; p.k = Math.max(0, Math.min(p.segs.length - 1, p.k + d)); this.clearGap(); this.a.pause(); this.a.currentTime = p.segs[p.k][0]; if (go) this.phrasePlay(); else this.emit(); }
  async keepAwake() { if (!this.playing || document.hidden || !navigator.wakeLock || (this.wl && !this.wl.released)) return; try { this.wl = await navigator.wakeLock.request('screen'); } catch {} }
  close() { this.token++; this.stopPhrase(); this.a.pause(); this.track1(); this.save(); this.ses = null; this.a.removeAttribute('src'); this.a.load(); for (const u of [this.url, this.ahead?.url]) if (u) URL.revokeObjectURL(u); this.url = this.ahead = null; this.list = []; this.i = -1; this.emit(); }
}
export const player = new Player();
