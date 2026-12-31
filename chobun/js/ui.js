// 画面。教材に関わるものは、ロックを開けるまで一切作らない。
import { h, icon, $, clock, mins, toast, isIOS, isStandalone, dayKey, pad } from './util.js';
import { APP_VERSION, KINDS, RATES, TOTAL_TRACKS, LESSON_COUNT } from './config.js';
import { player } from './player.js';
import { snapshot, setDone } from './progress.js';
import { importFiles } from './importer.js';
import * as C from './content.js';
import * as rec from './recorder.js';
import * as auth from './auth.js';
import { clear } from './db.js';
import * as Study from './study.js';
import * as R from './review.js';
import * as update from './update.js';
import { CHANGES } from './changelog.js';
import { relayout, celebrate, setStill } from './decor.js';

const app = () => $('#app');
let view = { name: 'home' }, full = false, dragging = false, tab = 'audio', busy = false, snap, showJa = true, hideJa = false;
const shortTitle = t => t.title;
const badge = t => t.voice && h('span', { class: 'badge' }, t.voice);

// ---------- 鍵 ----------
export function keypad({ title, note, onDone, onForgot, onCancel }) {
  let v = '';
  const dots = h('div', { class: 'dots', 'aria-hidden': 'true' }), msg = h('p', { class: 'lock-msg', role: 'alert' }, note || '');
  const draw = () => { dots.replaceChildren(...[0, 1, 2, 3].map(i => h('i', { class: i < v.length ? 'on' : '' }))); };
  const root = h('main', { class: 'lock' }, h('h1', {}, title), dots, msg);
  const press = async d => {
    if (busy) return;
    if (d === 'del') v = v.slice(0, -1); else if (v.length < 4) v += d;
    draw();
    if (v.length === 4) { busy = true; const r = await onDone(v).catch(e => e.message); busy = false; v = ''; if (root.isConnected) { draw(); if (r) { msg.textContent = r; root.classList.remove('shake'); void root.offsetWidth; root.classList.add('shake'); } } }
  };
  const key = (d, label) => h('button', { type: 'button', class: 'key', 'aria-label': label || d, onclick: () => press(d) }, d === 'del' ? icon('del') : d);
  root.append(h('div', { class: 'keys' }, '123456789'.split('').map(d => key(d)), onCancel ? h('button', { type: 'button', class: 'key small', onclick: onCancel }, 'やめる') : h('span'), key('0'), key('del', '1文字消す')));
  if (onForgot) root.append(h('button', { type: 'button', class: 'link', onclick: onForgot }, 'パスワードを忘れた'));
  root.onkey = e => { if (/^\d$/.test(e.key)) press(e.key); else if (e.key === 'Backspace') press('del'); };
  draw(); return root;
}
addEventListener('keydown', e => { $('.lock')?.onkey?.(e); if (e.key === 'Escape' && full && !$('dialog[open]')) { full = false; drawPlayer(); } });

export function ask(title, text, yes, danger) {
  return new Promise(ok => {
    const d = h('dialog', { class: 'dlg' }, h('h2', {}, title), h('p', {}, text), h('div', { class: 'row end' },
      h('button', { type: 'button', class: 'btn', onclick: () => d.close('') }, 'やめる'),
      h('button', { type: 'button', class: danger ? 'btn danger' : 'btn main', onclick: () => d.close('y') }, yes)));
    d.addEventListener('close', () => { ok(d.returnValue === 'y'); d.remove(); }); document.body.append(d); d.showModal();
  });
}

const applyStill = () => { document.body.classList.toggle('still', !!player.set.still); setStill(player.set.still); };
// ---------- 骨組み ----------
export function start() {
  applyStill();
  app().replaceChildren(h('div', { id: 'page' }), h('div', { id: 'player' }), h('nav', { id: 'nav', 'aria-label': 'メニュー' }));
  go({ name: 'home' }); drawPlayer();
}
export const working = () => busy, setBusy = v => { busy = v; }, snapNow = () => snap;
export const showFull = () => { full = true; drawPlayer(); };
export function stopUI() { full = false; app().replaceChildren(); document.body.classList.remove('full'); document.querySelectorAll('dialog').forEach(d => d.remove()); }
export async function go(v, keep) {
  if (v.name !== 'lesson' || tab !== 'text') Study.leaveText(); view = v; snap = await snapshot(); const p = $('#page'); if (!p) return;
  const y = scrollY, page = { home, lesson, record, settings, book: Study.bookView, review: Study.reviewView }[v.name];
  p.replaceChildren(await page(v)); if (!keep) scrollTo(0, 0); else scrollTo(0, y);
  if (document.body.dataset.view !== v.name) { document.body.dataset.view = v.name; relayout(); }
  const T = [['home', 'play', 'レッスン'], ['book', 'book', '本'], ['review', 'check', '見直し'], ['record', 'chart', '記録'], ['settings', 'gear', '設定']], cur = v.name === 'lesson' ? 'home' : v.name;
  $('#nav').replaceChildren(...T.map(([n, i, l]) => h('button', { type: 'button', 'aria-current': n === cur ? 'page' : null, onclick: () => go({ name: n }) }, icon(i), l, n === 'review' && R.count() ? h('span', { class: 'dot', 'aria-label': `${R.count()}件` }, R.count()) : null)));
}
export const reopen = () => go(view);
export const refresh = () => $('#page') && !busy && !$('.test') && view.name !== 'settings' && !$('.editor') && go(view, true);
const bar = (a, b, label) => h('div', { class: 'bar', role: 'img', 'aria-label': label || `${b}のうち${a}` }, h('i', { style: `width:${b ? Math.min(100, a / b * 100) : 0}%` }));

// ---------- レッスン一覧 ----------
const greet = () => { const x = new Date().getHours(); return x < 4 || x >= 18 ? 'こんばんは' : x < 11 ? 'おはようございます' : 'ごきげんよう'; };
function home() {
  const s = snap, has = s.tracks.length;
  const box = h('main', {}, h('header', { class: 'top' }, h('h1', {}, greet()), h('p', { class: 'sub' }, `今日 ${mins(s.today)}`)));
  if (update.ready()) box.append(updateCard());
  if (!has) { box.append(setupCard()); return box; }
  if (s.last) {
    const t = s.tracks.find(x => x.id === s.last.id), L = s.lessons[t.lesson - 1];
    box.append(h('button', { type: 'button', class: 'resume', onclick: () => { player.open(L.tracks, L.tracks.indexOf(t), { pos: s.last.pos }); full = true; drawPlayer(); } },
      h('span', { class: 'resume-ic' }, icon('play')), h('span', {}, h('small', {}, '続きから'), h('b', {}, `Lesson ${t.lesson}　${shortTitle(t)}`), h('small', {}, `${KINDS[t.kind].label}${s.last.pos ? `・${clock(s.last.pos)}から` : ''}`))));
  }
  box.append(h('div', { class: 'overall' }, h('span', {}, '全体の進み'), h('b', {}, `${s.doneCount} / ${Math.max(TOTAL_TRACKS, has)}本`), bar(s.doneCount, Math.max(TOTAL_TRACKS, has))));
  box.append(h('ol', { class: 'lessons' }, s.lessons.map(L => h('li', {}, h('button', { type: 'button', onclick: () => { tab = 'audio'; go({ name: 'lesson', n: L.n }); } },
    h('span', { class: 'num' + (L.done >= L.total ? ' full' : '') }, L.n),
    h('span', { class: 'grow' }, h('b', {}, `Lesson ${L.n}`), bar(L.done, L.total)),
    h('span', { class: 'cnt' }, L.tracks.length < L.total ? (L.tracks.length ? `音声 ${L.tracks.length}/${L.total}本` : '音声なし') : L.done >= L.total ? '完了' : `${L.done}/${L.total}`))))));
  if (has < TOTAL_TRACKS) box.append(h('p', { class: 'hint' }, `音声があと${TOTAL_TRACKS - has}本足りません。「設定」から追加できます。`));
  return box;
}
async function applyUpdate() { player.pause(); await player.save(); if (!update.apply()) toast('もう一度お試しください'); }
const updateCard = () => h('section', { class: 'card upd' }, h('h2', {}, '新しい版があります'), h('p', {}, '音声・記録・本文・パスワードはそのまま残ります。'), h('button', { type: 'button', class: 'btn main', onclick: applyUpdate }, '更新する'));
update.onReady(() => { if (view.name === 'home') refresh(); });
function setupCard() {
  if (isIOS() && !isStandalone()) return h('section', { class: 'card' }, h('h2', {}, '先にホーム画面へ追加してください'),
    h('p', {}, 'Safariのまま音声を入れると、しばらく使わない時にiPhoneが自動で消すことがあります。ホーム画面のアプリから入れれば、選び直しは要りません。'),
    h('ol', { class: 'steps' }, h('li', {}, 'Safariの共有ボタンを押す'), h('li', {}, '「ホーム画面に追加」を選ぶ'), h('li', {}, 'ホーム画面の「長文トレ」を開き、パスワードを決めて音声を入れる')),
    h('details', {}, h('summary', {}, 'このまま試しに使う'), importer()));
  return h('section', { class: 'card' }, h('h2', {}, '音声を入れましょう'), h('p', {}, '16レッスンの音声をまとめたZIPを1つ選ぶか、MP3をまとめて選びます。レッスンには自動で分かれます。最初の1回だけで済みます。'), h('p', { class: 'sub' }, isIOS() ? 'パソコンで入れた音声は、このiPhoneには移りません。「ファイル」からZIPを選んでください。' : '音声はこの機械の中だけに入ります。iPhoneでも使う時は、iPhoneでも1回入れてください。'), importer());
}

// ---------- 取り込み ----------
function importer(lesson) {
  const out = h('div', { class: 'imp', 'aria-live': 'polite' });
  const run = async input => {
    const files = [...input.files]; input.value = ''; if (!files.length || busy) return;
    busy = true; const ctl = new AbortController(), b = h('i'), txt = h('p', {}, '準備しています…'); let wl;
    out.replaceChildren(txt, h('div', { class: 'bar' }, b), h('p', { class: 'sub' }, '終わるまで、この画面を開いたままにしてください。'), h('button', { type: 'button', class: 'btn', onclick: () => ctl.abort() }, '中止'));
    try { wl = await navigator.wakeLock?.request('screen'); } catch {}
    try { await navigator.storage?.persist?.(); } catch {}
    try {
      const r = await importFiles(files, { lesson, signal: ctl.signal, onProgress: p => { txt.textContent = `${p.total}本中 ${p.done}本`; b.style.width = `${p.total ? p.done / p.total * 100 : 0}%`; } });
      busy = false; const n = (await snapshot()).tracks.length;
      const res = h('section', { class: 'card result' }, h('h2', {}, r.aborted ? '中止しました' : r.added + r.updated ? '音声を入れました' : '入れられる音声がありませんでした'),
        h('p', {}, `新しく${r.added}本、入れ直し${r.updated}本。今は全部で${n}本です。`),
        r.failed.length ? h('details', { open: true }, h('summary', {}, `入らなかったもの ${r.failed.length}件`), h('ul', {}, r.failed.slice(0, 50).map(f => h('li', {}, `${f.path.split('/').pop()}：${f.why}`)))) : null,
        h('button', { type: 'button', class: 'btn main', onclick: () => go(lesson ? view : { name: 'home' }) }, 'レッスンを見る'));
      out.replaceChildren(res);
    } catch (e) { out.replaceChildren(h('p', { class: 'err' }, e.message || '取り込めませんでした')); }
    busy = false; wl?.release?.();
  };
  // 選んだ後、iPhoneがファイルを取り寄せる間は何も起きないように見えるので、押した時点で案内を出す
  const wait = () => { if (!busy) out.replaceChildren(h('p', { class: 'waiting' }, h('b', {}, 'ファイルを待っています…')), h('p', { class: 'sub' }, '選んだ後、始まるまで数分かかることがあります。Wi-Fiにつなぎ、この画面を開いたままお待ちください。')); };
  const pick = (label, attrs, main) => { const i = h('input', { type: 'file', class: 'vh', onclick: wait, oncancel: () => { if (!busy) out.replaceChildren(h('p', { class: 'sub' }, 'ファイルは選ばれませんでした。')); }, onchange: e => run(e.target), ...attrs }); if (attrs.dir) i.webkitdirectory = true; return h('label', { class: main ? 'btn main' : 'btn' }, label, i); };
  const canDir = !isIOS() && 'webkitdirectory' in document.createElement('input');
  return h('div', {}, h('div', { class: 'row' }, pick('ZIP・MP3を選ぶ', { multiple: true, accept: '.zip,.mp3,audio/mpeg,application/zip' }, true), canDir && !lesson && pick('フォルダを選ぶ', { dir: 1 })), out);
}

// ---------- レッスン ----------
async function lesson({ n }) {
  const L = snap.lessons[n - 1], c = await C.getContent(n);
  const tabs = [['audio', '音声'], ['book', '本'], ['text', '本文'], ['words', '単語']];
  const body = tab === 'audio' ? audioTab(L) : tab === 'book' ? Study.bookTab(n) : tab === 'text' ? textTab(n, c) : wordsTab(n, c);
  return h('main', {}, h('header', { class: 'top' }, h('button', { type: 'button', class: 'back', onclick: () => go({ name: 'home' }) }, icon('back'), '一覧'), h('h1', {}, `Lesson ${n}`), c?.title && h('p', { class: 'sub' }, c.title)),
    h('div', { class: 'seg', role: 'tablist' }, tabs.map(([k, l]) => h('button', { type: 'button', role: 'tab', 'aria-selected': String(k === tab), onclick: () => { tab = k; go(view, true); } }, l))), body);
}
function audioTab(L) {
  if (!L.tracks.length) return h('section', { class: 'card' }, h('p', {}, 'このレッスンの音声はまだありません。'), importer(L.n));
  const g = Object.keys(KINDS).map(k => [k, L.tracks.filter(t => t.kind === k)]).filter(x => x[1].length);
  return h('div', {}, h('p', { class: 'sub lead' }, `${L.total}本中 ${L.done}本完了・学習 ${mins(L.sec)}`), g.map(([k, ts]) => h('section', { class: 'grp' }, h('h2', {}, KINDS[k].label), h('ul', {}, ts.map(t => {
    const p = snap.P.get(t.id), now = player.t?.id === t.id;
    return h('li', { class: now ? 'now' : '' },
      h('button', { type: 'button', class: 'chk' + (p?.done ? ' on' : ''), 'aria-pressed': String(!!p?.done), 'aria-label': `${shortTitle(t)}を完了にする`, onclick: async () => { await setDone(t.id, !p?.done); refresh(); } }, icon('check')),
      h('button', { type: 'button', class: 'trk', onclick: () => { if (now) { full = true; drawPlayer(); } else { player.open(L.tracks, L.tracks.indexOf(t), { pos: p?.pos || 0 }); full = true; drawPlayer(); } refresh(); } },
        h('span', { class: 'grow' }, badge(t), shortTitle(t)), h('span', { class: 'cnt' }, p?.pos > 5 ? `${clock(p.pos)}〜` : p?.plays ? `${p.plays}回` : '')));
  })))), L.tracks.length < L.total && h('section', { class: 'card' }, h('p', {}, `あと${L.total - L.tracks.length}本足りません。`), importer(L.n)));
}
const editBtn = (n, c, label) => h('button', { type: 'button', class: 'btn', onclick: () => editor(n, c) }, label);
function textTab(n, c) {
  if (!C.hasBody(c) && !c?.notes) return h('section', { class: 'card' }, h('p', {}, '本文はまだ登録されていません。お手元の本を見ながら追加できます。登録した内容はこの端末の中だけに保存されます。'), editBtn(n, c, '本文を追加'));
  return h('div', {}, h('div', { class: 'row tools' }, h('button', { type: 'button', class: 'btn', 'aria-pressed': String(showJa), onclick: () => { showJa = !showJa; go(view, true); } }, showJa ? '訳をかくす' : '訳を出す'), editBtn(n, c, '編集')), Study.textTools(c, () => go(view, true)), Study.passages(c, showJa), c.notes && h('section', { class: 'card' }, h('h2', {}, 'メモ'), h('p', { class: 'pre' }, c.notes)));
}
function wordsTab(n, c) {
  if (!c?.vocab?.length) return h('section', { class: 'card' }, h('p', {}, '単語はまだ登録されていません。'), editBtn(n, c, '単語を追加'));
  return h('div', {}, h('div', { class: 'row tools' }, h('button', { type: 'button', class: 'btn', 'aria-pressed': String(hideJa), onclick: () => { hideJa = !hideJa; go(view, true); } }, hideJa ? '意味を全部出す' : '意味をかくす'), h('button', { type: 'button', class: 'btn main', onclick: () => Study.wordTest(c.vocab.map(v => ({ ...v, lesson: n })), `Lesson ${n}`) }, 'テスト'), editBtn(n, c, '編集')), hideJa && h('p', { class: 'hint' }, 'かくれている所を押すと意味が出ます。'),
    h('ul', { class: 'words' }, c.vocab.map(v => h('li', {}, Study.wordCheck(n, v), h('b', { lang: 'en' }, v.en), h('button', { type: 'button', class: hideJa ? 'mean hid' : 'mean', onclick: e => e.currentTarget.classList.remove('hid') }, v.ja, v.note && h('small', {}, v.note))))));
}
function editor(n, c) {
  const f = C.toForm(c), area = (l, k, rows, help, lang) => h('label', {}, l, h('small', {}, help), h('textarea', { name: k, rows, lang }, f[k]));
  const form = h('form', { class: 'editor', onsubmit: async e => { e.preventDefault(); const v = Object.fromEntries(new FormData(form)); try { await C.saveContent(C.fromForm({ ...v, lesson: n }, c)); form.remove(); toast('保存しました'); go(view); } catch (x) { toast(x.message); } } },
    h('h2', {}, `Lesson ${n} の内容`), h('label', {}, '題名', h('input', { name: 'title', value: f.title })),
    area('英文', 'en', 8, '段落の間は1行あける', 'en'), area('日本語訳', 'ja', 8, '英文と同じ順番で、段落の間は1行あける'), area('単語', 'vocab', 6, '1行に1つ。「word | 意味 | 補足」'), area('メモ', 'notes', 3, '構文や気づいたこと'),
    h('div', { class: 'row end' }, h('button', { type: 'button', class: 'btn', onclick: () => go(view) }, 'やめる'), h('button', { class: 'btn main' }, '保存')));
  $('#page').replaceChildren(h('main', {}, form)); scrollTo(0, 0);
}

// ---------- 記録 ----------
function record() {
  const s = snap, max = Math.max(600, ...s.week.map(d => d.sec)), name = new Map(s.tracks.map(t => [t.id, t]));
  const days = s.days.filter(d => d.sec > 0).length;
  return h('main', {}, h('header', { class: 'top' }, h('h1', {}, '学習の記録')),
    h('dl', { class: 'stats' }, [['今日', mins(s.today)], ['合計', mins(s.totalSec)], ['学習した日', `${days}日`], ['完了', `${s.doneCount}本`]].map(([a, b]) => h('div', {}, h('dt', {}, a), h('dd', {}, b)))),
    h('section', { class: 'card' }, h('h2', {}, 'この7日間'), h('div', { class: 'week' }, s.week.map(d => h('div', { class: d.day === dayKey() ? 'today' : '', 'aria-label': `${d.d.getMonth() + 1}月${d.d.getDate()}日 ${mins(d.sec)}`, role: 'img' }, h('small', {}, d.sec ? (d.sec < 60 ? '1分未満' : `${Math.floor(d.sec / 60)}分`) : ''), h('i', { style: `height:${d.sec ? Math.max(4, d.sec / max * 90) : 2}px` }), h('span', {}, '日月火水木金土'[d.d.getDay()]))))),
    h('section', { class: 'card' }, h('h2', {}, 'レッスンごと'), h('table', {}, h('thead', {}, h('tr', {}, h('th', {}, 'レッスン'), h('th', {}, '進み'), h('th', {}, '時間'))), h('tbody', {}, s.lessons.map(L => h('tr', {}, h('td', {}, L.n), h('td', {}, bar(L.done, L.total), h('small', {}, `${L.done}/${L.total}`)), h('td', {}, L.sec ? mins(L.sec) : '—')))))),
    h('section', { class: 'card' }, h('h2', {}, '最近の学習'), s.log.length ? h('ul', { class: 'log' }, s.log.slice(0, 50).map(l => { const d = new Date(l.at), t = name.get(l.id); return h('li', {}, h('time', {}, `${d.getMonth() + 1}/${d.getDate()} ${d.getHours()}:${pad(d.getMinutes())}`), h('span', { class: 'grow' }, `Lesson ${l.lesson}　${t ? `${t.voice ? t.voice + ' ' : ''}${t.title}` : '（音声なし）'}${l.mode === 'phrase' ? '・フレーズ練習' : ''}`), h('span', { class: 'cnt' }, mins(l.sec))); })) : h('p', {}, '音声を聞くと、ここに残ります。')));
}

// ---------- 設定 ----------
async function saveFile(name, text) {
  const f = new File([text], name, { type: 'application/json' });
  if (isIOS() && navigator.canShare?.({ files: [f] })) { try { await navigator.share({ files: [f] }); return true; } catch (e) { if (e.name === 'AbortError') return false; } }
  const u = URL.createObjectURL(f); h('a', { href: u, download: name }).click(); setTimeout(() => URL.revokeObjectURL(u), 60000); return true;
}
async function settings() {
  const e = await navigator.storage?.estimate?.().catch(() => null), per = await navigator.storage?.persisted?.().catch(() => false);
  const size = snap.tracks.reduce((a, t) => a + t.size, 0);
  const file = (label, fn) => h('label', { class: 'btn' }, label, h('input', { type: 'file', class: 'vh', accept: '.json,application/json', onchange: async ev => { const f = ev.target.files[0]; ev.target.value = ''; if (f) try { await fn(await f.text()); } catch (x) { toast(x.message, 5000); } } }));
  return h('main', {}, h('header', { class: 'top' }, h('h1', {}, '設定')),
    h('section', { class: 'card' }, h('h2', {}, '音声'), h('p', {}, `${snap.tracks.length} / ${TOTAL_TRACKS}本（${Math.round(size / 1048576)}MB）`), e?.quota && h('p', { class: 'sub' }, `このアプリに使える残り: 約${((e.quota - e.usage) / 1073741824).toFixed(1)}GB${per ? '・自動で消えない設定になっています' : ''}`), importer(),
      snap.tracks.length ? h('button', { type: 'button', class: 'link danger', onclick: async () => { if (await ask('音声を全部消しますか？', '学習の記録と本文は残ります。もう一度使うには、音声の入れ直しが必要です。', '音声を消す', true)) { player.close(); await clear(['tracks', 'audio']); go(view); } } }, '音声を全部消す') : null),
    h('section', { class: 'card' }, h('h2', {}, '本の内容をまとめて追加'), h('p', {}, '教材ファイル（JSON）から、本文・訳・単語を一度に入れられます。1レッスンずつなら、レッスンの「本文」から追加できます。'), file('教材ファイルを選ぶ', async t => { const n = await C.importContent(t); await Study.init(); toast(`${n}レッスン分を入れました`); go(view); })),
    h('section', { class: 'card' }, h('h2', {}, '控え'), h('p', {}, '学習の記録・本文・本の区切り・見直しのチェック・設定をファイルに残します。音声・本のPDF・パスワードは入りません。機種変更の前に取ってください。'), h('div', { class: 'row' }, h('button', { type: 'button', class: 'btn', onclick: async () => { if (await saveFile(`長文トレ控え_${dayKey()}.json`, await C.makeBackup())) toast('控えを作りました'); } }, '控えを作る'), file('控えから戻す', async t => { if (!await ask('控えから戻しますか？', '今の学習の記録と本文は、控えの内容に置きかわります。', '戻す', true)) return; player.close(); await C.restoreBackup(t); await player.init(); await Study.init(); toast('戻しました'); go(view); }))),
    h('section', { class: 'card' }, h('h2', {}, 'シャンデリアのきらめき'), h('div', { class: 'seg' }, [[false, '動かす'], [true, '静かに灯す']].map(([v, l]) => h('button', { type: 'button', 'aria-pressed': String(!!player.set.still === v), onclick: async () => { await player.change({ still: v }); applyStill(); go(view, true); } }, l)))),
    h('section', { class: 'card' }, h('h2', {}, 'パスワード'), h('div', { class: 'row' }, h('button', { type: 'button', class: 'btn', onclick: changePin }, 'パスワードを変える'), h('button', { type: 'button', class: 'btn', onclick: () => dispatchEvent(new Event('app-lock')) }, '今すぐロック'))),
    h('section', { class: 'card' }, h('h2', {}, 'アプリの更新'), h('p', {}, `今の版は ${APP_VERSION} です。更新しても、音声・記録・本文・パスワードは残ります。`),
      update.ready() ? h('button', { type: 'button', class: 'btn main', onclick: applyUpdate }, '更新する') : h('button', { type: 'button', class: 'btn', onclick: async e => { const b = e.currentTarget; b.disabled = true; b.textContent = '確認しています…'; const r = await update.check(); toast({ ready: '新しい版があります', latest: '最新の版です', offline: '確認できませんでした。通信を確かめてください' }[r]); go(view, true); } }, '更新を確認する'),
      h('details', {}, h('summary', {}, 'これまでの更新'), h('ul', { class: 'log' }, CHANGES.map(c => h('li', {}, h('time', {}, c.v), h('span', {}, c.t.join('。'))))))),
    h('p', { class: 'hint' }, `音声・本文・記録はこの端末の中だけに保存され、外へは送られません。`));
}
function changePin() {
  const back = () => { document.body.classList.remove('locked'); k.remove(); }; let k, first;
  const show = o => { const n = keypad({ ...o, onCancel: back }); k?.isConnected ? k.replaceWith(n) : document.body.append(n); k = n; };
  document.body.classList.add('locked');
  show({ title: '今のパスワード', onDone: async p => {
    if (!await auth.check(p)) { const w = await auth.waitSec(); return w ? `${w}秒待ってください` : 'ちがいます'; }
    const again = note => show({ title: '新しいパスワード', note, onDone: async a => { first = a; show({ title: 'もう一度入力', onDone: async b => { if (a !== b) { again('一致しませんでした。もう一度決めてください'); return; } await auth.setPin(b); back(); toast('パスワードを変えました'); } }); } }); again('');
  } });
}

// ---------- プレーヤー ----------
const ui = {};
export function drawPlayer() {
  const box = $('#player'); if (!box) return; const t = player.t; const was = document.body.classList.contains('full'); document.body.classList.toggle('full', full && !!t); if (was !== (full && !!t)) relayout(); document.body.classList.toggle('hasmini', !!t);
  if (!t) { full = false; box.replaceChildren(); return; }
  const y = $('.sheet')?.scrollTop || 0, focus = document.activeElement?.dataset?.f;
  if (!full) {
    ui.seek = null; ui.line = h('i');
    box.replaceChildren(h('div', { class: 'mini' }, h('div', { class: 'bar' }, ui.line), h('button', { type: 'button', class: 'mini-t', onclick: () => { full = true; drawPlayer(); } }, h('b', {}, shortTitle(t)), h('small', {}, `Lesson ${t.lesson}${t.voice ? '・' + t.voice : ''}`)), h('button', { type: 'button', class: 'round', 'aria-label': player.playing ? '一時停止' : '再生', onclick: () => player.toggle() }, icon(player.playing ? 'pause' : 'play'))));
    return tick();
  }
  const S = player.set, ph = player.phrase, A = player.A, B = player.B;
  ui.line = null; ui.cur = h('span'); ui.left = h('span'); ui.phase = null;
  ui.seek = h('input', { type: 'range', class: 'seek', min: '0', max: '1000', step: '1', value: '0', 'aria-label': '再生位置', oninput: e => { dragging = true; ui.cur.textContent = clock(e.target.value / 1000 * player.dur); }, onchange: e => { dragging = false; player.seek(e.target.value / 1000 * player.dur); } });
  ui.mark = h('i', { class: 'ab', hidden: true });
  const b = (f, label, ic, fn, cls = '') => h('button', { type: 'button', class: 'ctl ' + cls, 'data-f': f, 'aria-label': label, onclick: fn }, typeof ic === 'string' && ic.length > 5 ? ic : icon(ic));
  const opt = (k, items, label) => h('div', { class: 'seg', role: 'group', 'aria-label': label }, items.map(([v, l]) => h('button', { type: 'button', 'data-f': `${k}${v}`, 'aria-pressed': String(S[k] === v), onclick: async () => { await player.change({ [k]: v }); if (k === 'split') { player.stopPhrase(); player.startPhrase(); } if (k === 'loop') player.prepareNext(player.token); } }, l)));
  const ri = RATES.indexOf(S.rate), rate = d => player.change({ rate: RATES[Math.max(0, Math.min(RATES.length - 1, (ri < 0 ? 5 : ri) + d))] });
  box.replaceChildren(h('div', { class: 'sheet', role: 'dialog', 'aria-label': 'プレーヤー' },
    h('div', { class: 'sheet-top' }, h('button', { type: 'button', class: 'back', 'aria-label': '小さくする', 'data-f': 'down', onclick: () => { full = false; drawPlayer(); refresh(); } }, icon('down'))),
    h('p', { class: 'sub' }, `Lesson ${t.lesson}・${KINDS[t.kind].label}`), h('h2', { class: 'ttl' }, badge(t), shortTitle(t)), player.error && h('p', { class: 'err', role: 'alert' }, player.error),
    h('div', { class: 'seekbox' }, ui.mark, ui.seek), h('div', { class: 'times' }, ui.cur, ui.left),
    h('div', { class: 'ctls' }, b('prev', '前の音声', 'prev', () => player.step(-1)), h('button', { type: 'button', class: 'ctl skip', 'data-f': 'b5', 'aria-label': '5秒もどる', onclick: () => player.skip(-5) }, '−5秒'), b('play', player.playing ? '一時停止' : '再生', player.playing ? 'pause' : 'play', () => player.toggle(), 'big'), h('button', { type: 'button', class: 'ctl skip', 'data-f': 'f5', 'aria-label': '5秒すすむ', onclick: () => player.skip(5) }, '＋5秒'), b('next', '次の音声', 'next', () => player.step(1))),
    h('section', { class: 'pbox' }, h('div', { class: 'line' }, h('h3', {}, '速さ'), h('div', { class: 'stepper' }, h('button', { type: 'button', 'data-f': 'r-', 'aria-label': '遅くする', disabled: ri === 0, onclick: () => rate(-1) }, '−'), h('output', {}, `${S.rate}倍`), h('button', { type: 'button', 'data-f': 'r+', 'aria-label': '速くする', disabled: ri === RATES.length - 1, onclick: () => rate(1) }, '＋')))),
    !ph && h('section', { class: 'pbox' }, h('h3', {}, '反復'), opt('loop', [['next', '次へ進む'], ['one', '1本'], ['all', '全体'], ['stop', '1回だけ']], '反復の範囲'),
      h('button', { type: 'button', class: 'btn wide' + (A != null ? ' on' : ''), 'data-f': 'ab', onclick: () => { if (!player.markAB()) toast('もう少し先で押してください'); } }, A == null ? '区間をくり返す：ここから' : B == null ? `${clock(A)} から … ここまで` : `${clock(A)}〜${clock(B)} をくり返し中（解除）`), B != null && Study.clipBtn(t, A, B)),
    phraseBox(ph, opt), recBox(), ui.text ||= h('div')));
  $('.sheet').scrollTop = y; if (focus) box.querySelector(`[data-f="${focus}"]`)?.focus({ preventScroll: true });
  textBox(t.lesson); tick();
}
function phraseBox(ph, opt) {
  if (!ph) return h('section', { class: 'pbox' }, h('h3', {}, 'シャドーイング'), h('p', { class: 'sub' }, '1フレーズ聞くと止まり、声に出す時間をおいて次へ進みます。'), h('button', { type: 'button', class: 'btn wide', 'data-f': 'ph', onclick: () => player.startPhrase().then(() => player.phrase && player.play()) }, 'フレーズ練習を始める'));
  if (!ph.segs) return h('section', { class: 'pbox' }, h('h3', {}, 'シャドーイング'), h('p', { role: 'status' }, 'フレーズに分けています…'));
  const say = { listen: '聞く', speak: '声に出す', idle: '再生で始まります' }[ph.phase];
  return h('section', { class: 'pbox phrase ' + ph.phase }, h('h3', {}, 'シャドーイング'), h('div', { class: 'phase', role: 'status' }, h('b', {}, say), ph.phase === 'speak' && h('i', { style: `animation-duration:${ph.gapMs}ms` })),
    h('div', { class: 'line' }, h('button', { type: 'button', class: 'btn', 'data-f': 'p-', onclick: () => player.phraseStep(-1) }, '前'), h('span', {}, `${ph.k + 1} / ${ph.segs.length}${player.set.times > 1 ? `（${ph.r + 1}回目）` : ''}`), h('button', { type: 'button', class: 'btn', 'data-f': 'p+', onclick: () => player.phraseStep(1) }, '次')), Study.clipBtn(player.t, ...ph.segs[ph.k]),
    h('h4', {}, '声に出す時間'), opt('gap', [[0, 'なし'], [1, '同じ'], [1.2, '少し長め'], [1.8, '長い']], '声に出す時間'), h('h4', {}, '1フレーズの回数'), opt('times', [[1, '1回'], [2, '2回'], [3, '3回'], [5, '5回']], 'くり返す回数'), h('h4', {}, '区切り'), opt('split', [['short', '短く'], ['mid', 'ふつう'], ['long', '長く']], '区切りの長さ'),
    h('button', { type: 'button', class: 'btn wide', 'data-f': 'ph', onclick: () => player.stopPhrase() }, 'フレーズ練習を終える'));
}
const voice = new Audio();
function recBox() {
  if (!rec.supported()) return null; const on = rec.recording(), u = rec.lastUrl();
  return h('section', { class: 'pbox' }, h('h3', {}, '自分の声'), h('p', { class: 'sub' }, on ? '録音しています' : 'イヤホンを使うと、自分の声だけを録音できます。録音は保存されません。'),
    h('div', { class: 'row' }, h('button', { type: 'button', class: 'btn' + (on ? ' danger' : ''), 'data-f': 'rec', onclick: async () => {
      try { if (on) { player.pause(); await rec.stop(); } else { voice.pause(); await rec.start(); await player.play(); } } catch (e) { toast(e.name === 'NotAllowedError' ? 'マイクを使えません。iPhoneの設定でマイクを許可してください' : '録音できませんでした', 5000); }
      drawPlayer(); } }, icon(on ? 'stop' : 'mic'), on ? '録音を終える' : '録音しながら再生'), u && !on && h('button', { type: 'button', class: 'btn', 'data-f': 'voice', onclick: () => { player.pause(); voice.src = u; voice.play().catch(() => toast('再生できませんでした')); } }, icon('play'), '自分の声を聞く')));
}
async function textBox(n) {
  const slot = ui.text; if (slot.dataset.n === String(n) && slot.dataset.at === String(slot._at)) { const c = await C.getContent(n); if ((c?.updatedAt || 0) === slot._at) return; }
  const c = await C.getContent(n); slot.dataset.n = n; slot._at = c?.updatedAt || 0; slot.dataset.at = slot._at;
  slot.replaceChildren(C.hasBody(c) ? h('details', { class: 'pbox' }, h('summary', {}, '本文を見る'), Study.passages(c, true)) : '');
}
function tick() {
  const d = player.dur, c = player.a.currentTime; if (ui.line) ui.line.style.width = `${d ? c / d * 100 : 0}%`;
  if (ui.seek && !dragging) { ui.seek.value = d ? c / d * 1000 : 0; ui.seek.setAttribute('aria-valuetext', clock(c)); ui.cur.textContent = clock(c); ui.left.textContent = clock(d);
    const { A, B } = player; ui.mark.hidden = A == null || !d; if (A != null && d) ui.mark.style.cssText = `left:${A / d * 100}%;width:${Math.max(.6, ((B ?? c) - A) / d * 100)}%`; }
}
player.addEventListener('change', () => { if (!dragging) drawPlayer(); });
player.addEventListener('tick', tick);
player.addEventListener('saved', e => { if (e.detail.done) celebrate(), toast('すばらしい。この音声を最後まで聞きました'); if (!full) refresh(); });
