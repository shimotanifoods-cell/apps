// 起動と画面の切りかえ。画面は各ファイルが Mod に登録するので、ここには書かない
'use strict'
let page='today'
function go(v,arg){clearInterval(tick);const same=v===page;page=v;const m=$('main'),nav=Mod.nav(Game.on()),n=nav.find(x=>x.v.some(y=>y.id===v)),mk=(k,t,on)=>`<button data-v="${k}" class="${on?'on':''}" ${on?'aria-current="page"':''}>${t}</button>`;m.innerHTML=''
 const tb=$('nav.tabs'),sb=$('nav.sub');tb.style.setProperty('--n',nav.length);tb.style.setProperty('--m',nav.length>4?3:2);tb.innerHTML=nav.map(x=>mk(x.v[0].id,x.t,x===n)).join('');sb.hidden=!(n&&n.v.length>1);sb.innerHTML=n?n.v.map(x=>mk(x.id,x.t||'',x.id===v)).join(''):'';$$('button',tb).concat($$('button',sb)).forEach(b=>b.onclick=()=>go(b.dataset.v))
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
