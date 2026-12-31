// 本を読む・文と音声を合わせる・見直し の画面。
import { h, icon, $, clock, toast, isIOS } from './util.js';
import { KINDS, LESSON_COUNT } from './config.js';
import { player } from './player.js';
import * as B from './book.js';
import * as R from './review.js';
import * as C from './content.js';
import { get, put } from './db.js';
import { go, ask, refresh, reopen, snapNow, setBusy, working, showFull } from './ui.js';

export async function init() { await Promise.all([B.load(), R.load(), loadSync()]); }
const btn = (label, fn, cls = '', attrs = {}) => h('button', { type: 'button', class: ('btn ' + cls).trim(), onclick: fn, ...attrs }, label);
function sheet(title, ...body) {
  const d = h('dialog', { class: 'dlg pick' }, h('h2', {}, title), body, h('div', { class: 'row end' }, btn('閉じる', () => d.close())));
  d.addEventListener('close', () => d.remove()); d.addEventListener('click', e => { if (e.target === d) d.close(); }); document.body.append(d); d.showModal(); return d;
}
const tracksOf = n => snapNow().lessons[n - 1].tracks;
const trackName = t => `${KINDS[t.kind].label}　${t.voice ? t.voice + ' ' : ''}${t.title}`;
// 読んでいる部分に合う音声を上に出す
const FIT = { 単語: ['QR'], 本文: ['SW1', 'SW2', 'ST'], 日本語訳: ['ST'], 解説: ['GUIDE', 'ST'], 問題: ['SW2'], その他: [] };
export function pickTrack(n, part, done) {
  const ts = tracksOf(n); if (!ts.length) return toast(`Lesson ${n} の音声がまだ入っていません`);
  const fit = FIT[part] || [], a = ts.filter(t => fit.includes(t.kind)), b = ts.filter(t => !fit.includes(t.kind));
  const row = t => h('button', { type: 'button', class: 'pickrow', onclick: () => { d.close(); done ? done(t) : player.open(ts, ts.indexOf(t)); } }, icon('play'), trackName(t));
  const d = sheet(`Lesson ${n} の音声`, a.length ? [h('h4', {}, `${part}に合う音声`), a.map(row), h('h4', {}, 'ほかの音声')] : null, b.map(row));
}

// ---------- 本 ----------
export function bookImporter() {
  const out = h('div', { class: 'imp', 'aria-live': 'polite' });
  const run = async input => {
    const files = [...input.files]; input.value = ''; if (!files.length || working()) return; setBusy(true); let wl;
    const t = h('p', {}, '準備しています…'), b = h('i'); out.replaceChildren(t, h('div', { class: 'bar' }, b), h('p', { class: 'sub' }, '終わるまで、この画面を開いたままにしてください。'));
    try { wl = await navigator.wakeLock?.request('screen'); await navigator.storage?.persist?.(); } catch {}
    try {
      const r = await B.add(files, (n, k) => { t.textContent = n; b.style.width = `${k * 100}%`; });
      out.replaceChildren(h('section', { class: 'card result' }, h('h2', {}, r.pages ? `${r.pages}ページ入れました` : r.same ? 'この本はもう入っています' : '入れられませんでした'),
        r.blank ? h('p', { class: 'err' }, `白紙に見えるページが${r.blank}枚あります。全部のページが入ったPDFか、確かめてください。`) : null,
        r.failed.length ? h('ul', {}, r.failed.map(f => h('li', {}, `${f.name}：${f.why}`))) : null, r.pages ? btn('本を開く', () => openReader(B.pages()[Math.max(0, B.pages().length - r.pages)]), 'main') : null));
    } catch (e) { out.replaceChildren(h('p', { class: 'err' }, e.message)); }
    setBusy(false); wl?.release?.();
  };
  const wait = () => { if (!working()) out.replaceChildren(h('p', {}, h('b', {}, 'ファイルを待っています…')), h('p', { class: 'sub' }, '選んだ後、始まるまで少し時間がかかることがあります。')); };
  const pick = (l, accept, main) => h('label', { class: main ? 'btn main' : 'btn' }, l, h('input', { type: 'file', class: 'vh', multiple: true, accept, onclick: wait, oncancel: () => { if (!working()) out.replaceChildren(); }, onchange: e => run(e.target) }));
  return h('div', { class: 'bookimp' }, h('div', { class: 'row' }, pick('本のPDFを選ぶ', '.pdf,application/pdf', true), pick('ページの写真を選ぶ', 'image/*')), out);
}
const secRow = s => h('li', {}, h('button', { type: 'button', class: 'secrow', onclick: () => openReader(s.p) }, h('b', {}, s.part), h('span', { class: 'cnt' }, `${s.i + 1}${s.end > s.i ? `〜${s.end + 1}` : ''}ページ`)));
export function bookView() {
  const st = B.state(), n = B.pages().length, main = h('main', {}, h('header', { class: 'top' }, h('h1', {}, '本を読む'), n ? h('p', { class: 'sub' }, `${n}ページ`) : null));
  if (!n) { main.append(h('section', { class: 'card' }, h('h2', {}, '本を入れましょう'), h('p', {}, '本を全部スキャンしたPDFか、ページの写真を選びます。何回かに分けて入れても大丈夫です。'), h('p', { class: 'sub' }, '本はこの機械の中だけに保存され、外へは送られません。'), bookImporter())); return main; }
  const last = st.last && B.pages().includes(st.last) ? st.last : B.pages()[0], S = B.sections(), here = B.sectionAt(last);
  main.append(h('button', { type: 'button', class: 'resume', onclick: () => openReader(last) }, h('span', { class: 'resume-ic' }, icon('book')), h('span', {}, h('small', {}, st.last ? '続きを読む' : 'はじめから読む'), h('b', {}, here ? `Lesson ${here.lesson}　${here.part}` : `${B.pages().indexOf(last) + 1}ページ`), here ? h('small', {}, `${B.pages().indexOf(last) + 1}ページ`) : null)));
  if (!S.length) main.append(h('section', { class: 'card' }, h('h2', {}, '部分に分けると探しやすくなります'), h('p', {}, '本を開き、レッスンの始まりなどのページで「区切り」を押して、レッスンと部分を選びます。次の区切りまでが、ひとまとまりになります。')));
  for (let l = 1; l <= LESSON_COUNT; l++) { const x = S.filter(s => s.lesson === l); if (x.length) main.append(h('section', { class: 'grp' }, h('h2', {}, `Lesson ${l}`), h('ul', { class: 'secs' }, x.map(secRow)))); }
  main.append(h('section', { class: 'card' }, h('h2', {}, '入っている本'), h('ul', { class: 'docs' }, st.docs.map(d => h('li', {}, h('span', { class: 'grow' }, d.name, h('small', {}, `${d.pages}ページ・${(d.size / 1048576).toFixed(1)}MB`)), h('button', { type: 'button', class: 'link danger', onclick: async () => { if (await ask('この本を消しますか？', `${d.name}。付けた区切りとチェックは残り、同じ本を入れ直すと元に戻ります。`, '消す', true)) { await B.removeDoc(d.id); go({ name: 'book' }); } } }, '消す')))), h('h4', {}, 'ページを足す'), bookImporter()));
  return main;
}
export function bookTab(n) {
  if (!B.pages().length) return h('section', { class: 'card' }, h('p', {}, '本はまだ入っていません。'), bookImporter());
  const x = B.sections().filter(s => s.lesson === n);
  return h('div', {}, x.length ? h('ul', { class: 'secs' }, x.map(secRow)) : h('section', { class: 'card' }, h('p', {}, `Lesson ${n} の始まりのページがまだ決まっていません。本を開き、そのページで「区切り」を押してください。`), btn('本を開く', () => openReader(B.state().last || B.pages()[0]), 'main')));
}

let rd = null; // { p, zoom, check, el }
export async function openReader(p, focus) {
  if (!B.pages().includes(p)) return toast('この本はまだ入っていません。「本」から入れてください', 5000);
  closeReader(true); const wide = innerWidth > 800; rd = { p, zoom: 1, check: false, wide };
  rd.cv = h('canvas', { role: 'img' }); rd.pins = h('div', { class: 'pins' }); rd.paper = h('div', { class: 'paper', onclick: tapPage }, rd.cv, rd.pins); rd.box = h('div', { class: 'rd-box' }, rd.paper);
  rd.top = h('div', { class: 'rd-top' }); rd.bot = h('div', { class: 'rd-bot' }); rd.el = h('div', { id: 'reader', role: 'dialog', 'aria-label': '本' }, rd.top, rd.box, rd.bot);
  let sx = 0, sy = 0; rd.box.addEventListener('touchstart', e => { sx = e.touches.length === 1 ? e.touches[0].clientX : NaN; sy = e.touches[0].clientY; }, { passive: true });
  rd.box.addEventListener('touchend', e => { const t = e.changedTouches[0], dx = t.clientX - sx; if (rd && rd.zoom === 1 && Math.abs(dx) > 70 && Math.abs(dx) > 2 * Math.abs(t.clientY - sy)) { rd.swiped = Date.now(); turn(dx < 0 ? 1 : -1); } }, { passive: true });
  $('#app').append(rd.el); document.body.classList.add('reading'); await show(focus);
}
export function closeReader(quiet) { if (!rd) return; rd.el.remove(); rd = null; document.body.classList.remove('reading'); B.closeDoc(); if (!quiet) refresh(); }
export const reading = () => !!rd;
function turn(d) { const a = B.pages(), q = a[a.indexOf(rd.p) + d]; if (!q) return toast(d > 0 ? '最後のページです' : '最初のページです'); rd.p = q; show(); }
async function show(focus) {
  const me = rd, a = B.pages(), i = a.indexOf(rd.p), s = B.sectionAt(rd.p); bars(i, a.length, s); drawPins(); rd.cv.setAttribute('aria-label', `本の${i + 1}ページ`);
  const w = Math.min(rd.box.clientWidth, rd.wide ? 860 : 9999) * rd.zoom; rd.paper.style.width = `${w}px`; rd.paper.classList.add('loading');
  try { if (await B.render(rd.p, rd.cv, w) && rd === me) { rd.paper.classList.remove('loading'); if (focus) rd.box.scrollTo({ top: focus.y * rd.paper.clientHeight - rd.box.clientHeight / 2 }); else if (rd.shown !== rd.p) rd.box.scrollTo(0, 0); rd.shown = rd.p; B.setLast(rd.p); } }
  catch (e) { if (rd === me) { rd.paper.classList.remove('loading'); toast(e.message || 'このページを表示できませんでした', 5000); } }
}
function bars(i, n, s) {
  rd.top.replaceChildren(h('button', { type: 'button', class: 'back', 'aria-label': '本を閉じる', onclick: () => closeReader() }, icon('back'), '閉じる'),
    h('button', { type: 'button', class: 'rd-ttl', onclick: () => jump(i, n) }, h('b', {}, s ? `Lesson ${s.lesson}・${s.part}` : '部分は未設定'), h('small', {}, `${i + 1} / ${n}ページ`)),
    h('button', { type: 'button', class: 'back', 'aria-label': '音声を選ぶ', onclick: () => s ? pickTrack(s.lesson, s.part) : pickLesson(l => pickTrack(l)) }, icon('play'), '音声'));
  const z = d => { rd.zoom = Math.max(1, Math.min(3, rd.zoom + d)); show(); };
  rd.bot.replaceChildren(btn('前', () => turn(-1), '', { disabled: i === 0 }), btn('−', () => z(-.5), '', { 'aria-label': '小さく', disabled: rd.zoom <= 1 }), btn('＋', () => z(.5), '', { 'aria-label': '大きく', disabled: rd.zoom >= 3 }),
    btn(['✓ チェック'], () => { rd.check = !rd.check; bars(i, n, s); rd.el.classList.toggle('checking', rd.check); if (rd.check) toast('間違えた所や気になる所を押してください'); }, rd.check ? 'on' : '', { 'aria-pressed': String(rd.check) }), btn('区切り', () => markSheet(i)), btn('次', () => turn(1), '', { disabled: i === n - 1 }));
}
function pickLesson(done) { const d = sheet('どのレッスン？', h('div', { class: 'grid4' }, Array.from({ length: LESSON_COUNT }, (_, k) => btn(k + 1, () => { d.close(); done(k + 1); })))); }
function jump(i, n) {
  const S = B.sections(), inp = h('input', { type: 'number', inputmode: 'numeric', min: '1', max: String(n), value: String(i + 1), 'aria-label': 'ページ' });
  const d = sheet('ページを選ぶ', h('form', { class: 'row', onsubmit: e => { e.preventDefault(); const k = Math.max(1, Math.min(n, +inp.value || 1)); d.close(); rd.p = B.pages()[k - 1]; show(); } }, inp, h('button', { class: 'btn main' }, '開く')), S.map(s => h('button', { type: 'button', class: 'pickrow', onclick: () => { d.close(); rd.p = s.p; show(); } }, `Lesson ${s.lesson}・${s.part}`, h('span', { class: 'cnt' }, `${s.i + 1}`))));
}
function markSheet(i) {
  const now = B.state().marks.find(x => x.p === rd.p), g = B.sectionAt(rd.p); let l = now?.lesson || g?.lesson || 1, part = now?.part || '本文';
  const body = h('div'), draw = () => body.replaceChildren(h('h4', {}, 'レッスン'), h('div', { class: 'grid4' }, Array.from({ length: LESSON_COUNT }, (_, k) => btn(k + 1, () => { l = k + 1; draw(); }, l === k + 1 ? 'on' : '', { 'aria-pressed': String(l === k + 1) }))), h('h4', {}, '部分'), h('div', { class: 'grid3' }, B.PARTS.map(p => btn(p, () => { part = p; draw(); }, p === part ? 'on' : '', { 'aria-pressed': String(p === part) }))),
    btn('ここから始める', async () => { await B.mark(rd.p, l, part); d.close(); show(); toast(`${i + 1}ページから Lesson ${l} の${part}にしました`); }, 'main wide'), now ? btn('この区切りをやめる', async () => { await B.mark(rd.p); d.close(); show(); }, 'wide') : null);
  draw(); const d = sheet(`${i + 1}ページから始まる部分`, body);
}
function drawPins() { rd.pins.replaceChildren(...[...R.list(false), ...R.list(true)].filter(x => x.type === 'page' && x.p === rd.p).map(x => h('button', { type: 'button', class: x.ok ? 'pin ok' : 'pin', style: `left:${x.x * 100}%;top:${x.y * 100}%`, 'aria-label': x.ok ? '見直し済みのチェック' : 'チェックした所', onclick: e => { e.stopPropagation(); pinSheet(x); } }, icon('check')))); }
function pinSheet(x) {
  const t = h('textarea', { rows: 3, 'aria-label': 'メモ', placeholder: 'メモ（なぜ間違えたか、など）' }, x.note);
  const d = sheet('チェックした所', t, h('div', { class: 'row' }, btn('メモを保存', async () => { await R.note(x.id, t.value); d.close(); toast('保存しました'); }, 'main'), btn(x.ok ? 'もう一度見直す' : 'できた', async () => { await R.answer(x.id, !x.ok); d.close(); drawPins(); }), btn('チェックを外す', async () => { await R.remove(x.id); d.close(); drawPins(); })));
}
async function tapPage(e) {
  if (!rd?.check || Date.now() - (rd.swiped || 0) < 400) return; const b = rd.paper.getBoundingClientRect(), x = (e.clientX - b.left) / b.width, y = (e.clientY - b.top) / b.height, s = B.sectionAt(rd.p), i = B.pages().indexOf(rd.p) + 1;
  await R.add({ id: `p:${rd.p}:${x.toFixed(3)}:${y.toFixed(3)}`, type: 'page', p: rd.p, x, y, lesson: s?.lesson || 0, label: `${s ? s.part + '　' : ''}${i}ページ` }); drawPins(); toast('チェックしました');
}

// ---------- 本文を1文ずつ。音声と合わせる ----------
let sync = {}, mode = null; // mode: 'check' | { t, k, times }
async function loadSync() { sync = (await get('kv', 'sync')) || {}; }
const ABBR = /(?:\b(?:Mr|Mrs|Ms|Dr|Prof|St|vs|etc|e\.g|i\.e|U\.S|No|Jr|Sr)|\b[A-Z])\.$/;
export function sentences(s) {
  const out = []; let b = ''; // 古いiPhoneでも動くよう、後読みの正規表現は使わない
  for (const p of s.replace(/([.!?]["”’')\]]*)\s+(?=["“‘'([]?[A-Z0-9])/g, '$1\n').split('\n')) { b = b ? `${b} ${p}` : p; if (!ABBR.test(b)) { out.push(b); b = ''; } }
  if (b) out.push(b); return out;
}
const flat = c => c.passages.flatMap((p, i) => p.paragraphs.flatMap((q, j) => sentences(q.en).map((en, k) => ({ id: `s:${c.lesson}:${i}:${j}:${k}`, en }))));
const synced = n => Object.entries(sync).filter(([id, v]) => v.lesson === n && tracksOf(n).some(t => t.id === id));
export function passages(c, ja) {
  let k = 0;
  return c.passages.map((p, i) => h('article', { class: 'text' }, p.title && h('h2', {}, p.title), p.paragraphs.map((q, j) => h('div', { class: 'para' },
    q.en && h('p', { lang: 'en' }, sentences(q.en).map((en, m) => { const n = k++, id = `s:${c.lesson}:${i}:${j}:${m}`; return [h('span', { class: 'sen' + (R.has(id) ? ' ck' : ''), 'data-k': n, 'data-l': c.lesson, onclick: e => tapSen(c, n, id, en, e.currentTarget) }, en), ' ']; })), ja && q.ja && h('p', { class: 'ja' }, q.ja)))));
}
async function tapSen(c, k, id, en, el) {
  if (mode === 'check') { const on = await R.toggle({ id, type: 'sent', lesson: c.lesson, k, label: en }); document.querySelectorAll(`.sen[data-l="${c.lesson}"][data-k="${k}"]`).forEach(x => x.classList.toggle('ck', on)); return; }
  if (mode) return; playSen(c.lesson, k, el);
}
function playSen(n, k) {
  const s = synced(n); if (!s.length) return toast('「音声に合わせる」をすると、文を押した所から聞けます');
  const [id, v] = s.find(([x]) => x === player.t?.id) || s[0], t = v.t[k]; if (t == null) return; const ts = tracksOf(n), i = ts.findIndex(x => x.id === id);
  if (player.t?.id === id) { player.seek(t); player.play(); } else player.open(ts, i, { pos: t || .01 });
}
export function textTools(c, redraw) {
  if (mode?.t && mode.lesson !== c.lesson) mode = null; const all = flat(c); if (!all.length) return null;
  if (mode?.t) {
    const m = mode, next = all[m.times.length];
    return h('section', { class: 'card syncing' }, h('h2', {}, '音声に合わせる'), h('p', {}, next ? '次の文が聞こえ始めたら、すぐに押してください。' : '全部の文がそろいました。'), next ? h('p', { lang: 'en', class: 'nextsen' }, next.en) : null, h('p', { class: 'sub' }, `${m.times.length} / ${all.length}文`),
      h('div', { class: 'row' }, next ? btn('ここから', () => { m.times.push(Math.max(0, player.a.currentTime - .25)); redraw(); }, 'main big') : btn('保存', async () => { sync[m.t.id] = { lesson: c.lesson, t: m.times }; await put('kv', sync, 'sync'); mode = null; toast('音声と合わせました'); redraw(); }, 'main'),
        btn('1つ戻る', () => { m.times.pop(); player.seek(m.times.at(-1) ?? 0); player.play(); redraw(); }, '', { disabled: !m.times.length }), btn('やめる', () => { mode = null; player.pause(); redraw(); })));
  }
  const s = synced(c.lesson);
  return h('div', { class: 'row tools' }, btn('✓ チェックを付ける', () => { mode = mode === 'check' ? null : 'check'; if (mode) toast('見直したい文を押してください'); redraw(); }, mode === 'check' ? 'on' : '', { 'aria-pressed': String(mode === 'check') }),
    btn(s.length ? '音声に合わせ直す' : '音声に合わせる', () => pickTrack(c.lesson, '本文', async t => { mode = { t, lesson: c.lesson, times: [] }; const ts = tracksOf(c.lesson); await player.change({ loop: 'stop' }); await player.open(ts, ts.indexOf(t)); redraw(); })));
}
export const leaveText = () => { mode = null; };
let curKey = '';
player.addEventListener('tick', () => {
  const v = sync[player.t?.id]; let k = -1; if (v) { const c = player.a.currentTime; for (let i = 0; i < v.t.length && v.t[i] <= c + .05; i++) k = i; }
  const key = `${v?.lesson}:${k}`; if (key === curKey && document.querySelector('.sen.cur')) return; curKey = key;
  document.querySelectorAll('.sen.cur').forEach(x => x.classList.remove('cur')); if (k >= 0) document.querySelectorAll(`.sen[data-l="${v.lesson}"][data-k="${k}"]`).forEach(x => x.classList.add('cur'));
});
export const syncData = () => sync;
export const cleanSync = o => Object.fromEntries(Object.entries(o && typeof o === 'object' ? o : {}).filter(([k, v]) => /^L\d\d-\d{3}$/.test(k) && Array.isArray(v?.t) && v.t.every(Number.isFinite)).map(([k, v]) => [k, { lesson: +k.slice(1, 3), t: v.t }]));

// ---------- 単語テスト ----------
export const wordId = (n, v) => `w:${n}:${v.en.toLowerCase()}`;
export const wordCheck = (n, v) => { const id = wordId(n, v); return h('button', { type: 'button', class: 'chk wck' + (R.has(id) ? ' on' : ''), 'aria-pressed': String(R.has(id)), 'aria-label': `${v.en}をあとで見直す`, onclick: async e => { const b = e.currentTarget, on = await R.toggle({ id, type: 'word', lesson: n, label: v.en, ja: v.ja }); b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); } }, icon('check')); };
export function wordTest(words, title) { // words: [{lesson,en,ja,note}]
  const q = words.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]); let i = 0, good = 0, open = false; const ng = [], page = $('#page');
  const draw = () => {
    if (i >= q.length) return page.replaceChildren(h('main', { class: 'test' }, h('h1', {}, `${q.length}問中 ${good}問`), h('section', { class: 'card' }, ng.length ? [h('p', {}, '間違えた単語は「見直し」に入れました。'), h('ul', {}, ng.map(v => h('li', {}, h('b', { lang: 'en' }, v.en), `　${v.ja}`)))] : h('p', {}, '全部できました。すばらしい。'), h('div', { class: 'row' }, ng.length ? btn('間違えた単語だけもう一度', () => wordTest(ng, title), 'main') : null, btn('終わる', reopen)))));
    const v = q[i], ans = async ok => { const id = wordId(v.lesson, v); if (ok) { good++; if (R.has(id)) await R.answer(id, true); } else { ng.push(v); await R.add({ id, type: 'word', lesson: v.lesson, label: v.en, ja: v.ja }); } i++; open = false; draw(); };
    page.replaceChildren(h('main', { class: 'test' }, h('p', { class: 'lead' }, `${title}　${i + 1} / ${q.length}`), h('section', { class: 'card qcard' }, h('p', { lang: 'en', class: 'qword' }, v.en), open ? h('p', { class: 'qans' }, v.ja, v.note ? h('small', {}, v.note) : null) : btn('意味を見る', () => { open = true; draw(); }, 'main')), open ? h('div', { class: 'row two' }, btn('× まちがえた', () => ans(false), 'danger'), btn('○ できた', () => ans(true), 'main')) : null, h('button', { type: 'button', class: 'link', onclick: reopen }, 'やめる')));
  }; draw(); scrollTo(0, 0);
}

// ---------- 音声の区間のチェック ----------
export const clip = (t, s, e) => ({ id: `c:${t.id}:${s.toFixed(1)}`, type: 'clip', lesson: t.lesson, track: t.id, s, e, label: `${trackName(t)}　${clock(s)}〜${clock(e)}` });
export function clipBtn(t, s, e) { const c = clip(t, s, e), on = R.has(c.id); return btn(on ? '✓ 見直しに入れました' : '✓ あとで見直す', async () => { await R.toggle(c); player.emit(); }, on ? 'wide on' : 'wide', { 'data-f': 'clip', 'aria-pressed': String(on) }); }
async function playClip(x) {
  const ts = tracksOf(x.lesson), i = ts.findIndex(t => t.id === x.track); if (i < 0) return toast('この音声はこの機械に入っていません');
  if (player.t?.id !== x.track) await player.open(ts, i, { play: false }); player.stopPhrase(); player.A = x.s; player.B = x.e;
  const start = () => { player.seek(x.s); player.play(); showFull(); }; if (player.dur) start(); else player.a.addEventListener('loadedmetadata', start, { once: true });
}

// ---------- 見直し ----------
let rTab = false; const TYPE = { word: '単語', sent: '文', page: '本', clip: '音声' };
export function reviewView() {
  const L = R.list(rTab), n = R.count(), words = R.list(false).filter(x => x.type === 'word').map(x => ({ lesson: x.lesson, en: x.label, ja: x.ja || '' })), re = () => go({ name: 'review' }, true);
  const open = x => ({ page: () => openReader(x.p, x), clip: () => playClip(x), sent: () => playSen(x.lesson, x.k), word: null })[x.type];
  return h('main', {}, h('header', { class: 'top' }, h('h1', {}, '見直し'), h('p', { class: 'sub' }, `あと${n}件`)), h('div', { class: 'seg', role: 'tablist' }, [[false, `まだ（${n}）`], [true, `できた（${R.list(true).length}）`]].map(([v, l]) => h('button', { type: 'button', role: 'tab', 'aria-selected': String(rTab === v), onclick: () => { rTab = v; re(); } }, l))),
    !rTab && words.length > 1 ? btn(`間違えた単語をテストする（${words.length}語）`, () => wordTest(words, '見直しテスト'), 'main wide rt') : null,
    L.length ? h('ul', { class: 'rev' }, L.map(x => { const f = open(x), m = x.type === 'word' ? h('button', { type: 'button', class: 'mean hid', onclick: e => e.currentTarget.classList.remove('hid') }, x.ja || '意味は未登録') : null;
      return h('li', { class: 'card' }, h('p', { class: 'sub' }, h('span', { class: 'badge' }, TYPE[x.type]), x.lesson ? `Lesson ${x.lesson}` : '', x.ng > 1 ? `・${x.ng}回` : ''), h('p', { class: 'rl', lang: x.type === 'word' || x.type === 'sent' ? 'en' : null }, x.label), m, x.note ? h('p', { class: 'pre sub' }, x.note) : null,
        h('div', { class: 'row' }, f ? btn({ page: 'その場所を開く', clip: '聞く', sent: '聞く' }[x.type], f) : null, rTab ? btn('まだに戻す', async () => { await R.answer(x.id, false); re(); }) : [btn('できた', async () => { await R.answer(x.id, true); re(); }, 'main'), x.type === 'word' ? btn('まだ', async () => { await R.answer(x.id, false); re(); }) : null], h('button', { type: 'button', class: 'link', onclick: async () => { await R.remove(x.id); re(); } }, '外す'))); }))
      : h('section', { class: 'card' }, h('p', {}, rTab ? '「できた」にしたものが、ここに残ります。' : '見直すものはありません。間違えた単語や文、本の場所、聞き取れなかった所に ✓ を付けると、ここに集まります。')));
}
