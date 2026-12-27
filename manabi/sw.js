// オフライン用。ファイルの一覧と版は data/manifest.js にある（ここは変えない）
importScripts('data/manifest.js')
const VERSION=MANIFEST.cache,FILES=[...MANIFEST.assets,...MANIFEST.scripts]
self.addEventListener('install',e=>e.waitUntil(caches.open(VERSION).then(async c=>{await c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})));for(const f of MANIFEST.local)try{await c.add(f)}catch{};await self.skipWaiting()})))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('manabi-')&&x!==VERSION).map(x=>caches.delete(x))))))
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;e.respondWith(caches.open(VERSION).then(async c=>await c.match(e.request,{ignoreSearch:true})||fetch(e.request)))})
