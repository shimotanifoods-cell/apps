// オフライン用。中身を変えたら VERSION を上げる。
const VERSION='manabi-0.4.0'
const FILES=['./','index.html','practice.html','css/style.css','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png',...['items','days','missions','events','steps','measure','world','game'].map(n=>'data/'+n+'.js'),...['ui','materials','store','art','game','study','learn','adventure','world','works','future','parent','app'].map(n=>'js/'+n+'.js')]
self.addEventListener('install',e=>e.waitUntil(caches.open(VERSION).then(async c=>{await c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})));await self.skipWaiting()})))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('manabi-')&&x!==VERSION).map(x=>caches.delete(x))))))
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;e.respondWith(caches.open(VERSION).then(async c=>await c.match(e.request,{ignoreSearch:true})||fetch(e.request)))})
