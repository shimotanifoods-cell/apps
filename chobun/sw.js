// アプリの画面だけをオフライン用に保存する。教材（音声・本文）はここでは扱わない。
// ファイルを変えたら VERSION を必ず上げる。
const PREFIX = 'chobun-';
const VERSION = PREFIX + '1.3.0';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'css/app.css',
  'js/app.js', 'js/book.js', 'js/review.js', 'js/study.js', 'lib/pdf.min.mjs', 'lib/pdf.worker.min.mjs', 'js/auth.js', 'js/changelog.js', 'js/config.js', 'js/update.js', 'js/content.js', 'js/db.js', 'js/decor.js', 'js/importer.js', 'js/player.js',
  'js/progress.js', 'js/recorder.js', 'js/segments.js', 'js/ui.js', 'js/util.js',
  'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png'];
self.addEventListener('install', e => e.waitUntil(
  caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(k => Promise.all(k.filter(x => x.startsWith(PREFIX) && x !== VERSION).map(x => caches.delete(x))))
    .then(() => self.clients.claim())));
// 新しい版は、利用者が「更新する」を押すまで待つ
self.addEventListener('message', e => { if (e.data === 'apply') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(caches.open(VERSION).then(async c =>
    (await c.match(e.request, { ignoreSearch: true })) || (e.request.mode === 'navigate' && await c.match('./')) || fetch(e.request)));
});
