// 起動と画面の切りかえ。画面は各ファイルが Mod に登録するので、ここには書かない
'use strict'
let page='today'
const NAVI=Object.fromEntries(Object.entries({today:'<circle cx="16" cy="16" r="7" fill="#ffc94d"/><path d="M16 2v4M16 26v4M2 16h4M26 16h4M6 6l3 3M23 23l3 3M26 6l-3 3M9 23l-3 3" stroke="#f0a92e" stroke-width="3" stroke-linecap="round"/>',learn:'<path d="M16 8Q9 3 2 6V26Q9 23 16 28Q23 23 30 26V6Q23 3 16 8Z" fill="#fff" stroke="#6a8fe0" stroke-width="2.500" stroke-linejoin="round"/><path d="M16 8V27M6 12q4-1 7 1M19 13q4-2 7-1" stroke="#6a8fe0" stroke-width="2" fill="none"/>',world:'<circle cx="16" cy="16" r="13" fill="#7fcdf0"/><path d="M7 11q6-6 11-3t3 7-7 3-7-7zM18 25q5-6 9-3" fill="#7fd0a4"/><circle cx="16" cy="16" r="13" fill="none" stroke="#3f8fb8" stroke-width="2"/>',note:'<rect x="6" y="3" width="20" height="26" rx="3" fill="#ff9dbb" stroke="#c9527a" stroke-width="2"/><path d="M11 3v26M15 11h7M15 16h7" stroke="#fff" stroke-width="2.500"/>',map:'<path d="M3 7L12 3L20 7L29 3V25L20 29L12 25L3 29Z" fill="#f8e3b0" stroke="#b98a4c" stroke-width="2" stroke-linejoin="round"/><path d="M7 21q5-9 10-4t8-8" stroke="#e2607f" stroke-width="2.500" stroke-dasharray="3 3" fill="none"/>',home:'<path d="M3 16L16 4L29 16" stroke="#e2607f" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M7 15V28H25V15L16 7Z" fill="#fff3e0" stroke="#b98a4c" stroke-width="2"/><rect x="13" y="19" width="6" height="9" rx="3" fill="#b98a4c"/>'}).map(([k,v])=>[k,`<svg viewBox="0 0 32 32" aria-hidden="true">${v}</svg>`]))
function go(v,arg){clearInterval(tick);Voice.stop();Rec.now?.stop();Memo.flush();const same=v===page;page=v;const m=$('main'),nav=Mod.nav(Game.on()),n=nav.find(x=>x.v.some(y=>y.id===v)),mk=(k,t,on,ic)=>`<button data-v="${k}" class="${on?'on':''}" ${on?'aria-current="page"':''}>${ic&&Game.on()?NAVI[ic]||'':''}${t}</button>`;m.innerHTML=''
 const tb=$('nav.tabs'),sb=$('nav.sub');tb.style.setProperty('--n',nav.length);tb.style.setProperty('--m',nav.length>4?3:2);tb.innerHTML=nav.map(x=>mk(x.v[0].id,x.t,x===n,x.id)).join('');sb.hidden=!(n&&n.v.length>1);sb.innerHTML=n?n.v.map(x=>mk(x.id,x.t||'',x.id===v)).join(''):'';$$('button',tb).concat($$('button',sb)).forEach(b=>b.onclick=()=>go(b.dataset.v))
 Mod.run(Mod.views[v].fn,m,arg,v);if(!same)scrollTo(0,0)}
function look(){const n=S.settings.name||window.MY_NAME||'',c=document.body.classList,th=THEMES.find(t=>t.id===S.settings.style)||THEMES[0];$('h1').textContent=n?n+'のまなび帖':'まなび帖';document.title=$('h1').textContent;THEMES.forEach(t=>c.toggle(t.id,t===th));c.toggle('calm',S.settings.motion===false);c.toggle('noruby',!S.settings.ruby);c.toggle('wide',!!S.settings.wide)}
Store.onError=()=>{$('#warn').hidden=Store.ok}
Store.onReload=()=>{begin();go(page)} // べつのタブで記録が変わったとき
;(async()=>{
 $('#parent').onclick=()=>go('parent')
 await Store.open();await Store.migrate();begin();go('today')
 if('serviceWorker'in navigator&&/^https?:$/.test(location.protocol)){const had=navigator.serviceWorker.controller;navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).catch(()=>{});navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had)$('#fresh').hidden=false});$('#fresh button').onclick=()=>location.reload()}
 navigator.storage?.persist?.().catch(()=>{})
 // 長く使いすぎないための声かけ（画面を見ている時間だけ数える）
 let min=0;setInterval(()=>{if(document.hidden)return;if(++min%GAME.rules.restMinutes===0)$('#rest').hidden=false},60000);$('#rest button').onclick=()=>$('#rest').hidden=true
 document.body.dataset.ready=1
})()
