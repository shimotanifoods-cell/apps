import { $, toast } from './util.js';
import { LOCK_AFTER_MS } from './config.js';
import * as auth from './auth.js';
import { player } from './player.js';
import { keypad, ask, start, stopUI, working } from './ui.js';
import * as S from './study.js';
import { relayout } from './decor.js';
import * as update from './update.js';
import { discard, stop as stopRec } from './recorder.js';

const root = $('#app'); let open = false, hiddenAt = 0;
const show = el => { delete document.body.dataset.view; root.replaceChildren(el); relayout(); };
async function unlock() { open = true; await update.migrate(); await player.init(); await S.init(); start(); }
function firstPin(note = '家族で使う4桁の数字を決めてください') {
  show(keypad({ title: 'パスワードを決める', note, onDone: async a => {
    show(keypad({ title: 'もう一度入力', onDone: async b => { if (a !== b) return firstPin('一致しませんでした。もう一度決めてください'); await auth.setPin(b); await unlock(); } }));
  } }));
}
async function lock() {
  open = false; S.closeReader(true); player.close(); await stopRec().catch(() => {}); discard(); stopUI(); document.body.className = '';
  document.querySelectorAll('body > .lock').forEach(x => x.remove());
  if (!await auth.hasPin()) return firstPin();
  const w = await auth.waitSec();
  show(keypad({ title: 'パスワード', note: w ? `${w}秒たってから入力してください` : '', onDone: async p => {
    if (await auth.check(p)) { await unlock(); return; }
    const s = await auth.waitSec(); return s ? `続けてまちがえたため、${s}秒待ってください` : 'パスワードがちがいます';
  }, onForgot: async () => {
    if (await ask('パスワードを忘れた時', '安全のため、音声・本文・学習の記録をこの端末から全部消して、最初からやり直します。元の音声ファイルは消えません。', '全部消してやり直す', true)) { await auth.eraseAll(); firstPin(); }
  } }));
}
addEventListener('app-lock', lock);
document.addEventListener('visibilitychange', () => {
  if (document.hidden) hiddenAt = Date.now();
  else if (open && hiddenAt && Date.now() - hiddenAt > LOCK_AFTER_MS && !player.playing && !working()) lock();
});
if (!globalThis.crypto?.subtle || !globalThis.indexedDB) root.textContent = 'このアプリは https:// のページで開いてください。';
else lock().catch(e => { console.error(e); root.textContent = '保存場所を開けませんでした。プライベートブラウズを終了して、開き直してください。'; });
update.init().catch(e => console.warn('offline', e.message));
addEventListener('unhandledrejection', e => { console.error(e.reason); if (open) toast('うまくいきませんでした。もう一度お試しください'); });
