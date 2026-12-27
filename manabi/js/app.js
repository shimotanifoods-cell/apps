// 画面の切りかえと起動。新しい画面は VIEWS に1行足す。
'use strict'
const VIEWS={today:['きょう',viewToday],subjects:['教科別',viewSubjects],mission:['ミッション',viewMission],test:['テスト',viewTest],future:['未来・体験',viewFuture],parent:[null,viewParent]}
let page='today'
function go(v,arg){clearInterval(tick);const same=v===page;page=v;const m=$('main');m.innerHTML='';$$('nav.tabs button').forEach(b=>{b.classList.toggle('on',b.dataset.v===v);if(b.dataset.v===v)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});VIEWS[v][1](m,arg);if(!same)scrollTo(0,0)}
function look(){const n=S.settings.name||window.MY_NAME||'';$('h1').textContent=n?n+'のまなび帖':'まなび帖';document.title=$('h1').textContent;document.body.classList.toggle('noruby',!S.settings.ruby);document.body.classList.toggle('wide',!!S.settings.wide)}
Store.onError=()=>{$('#warn').hidden=Store.ok}
Store.onReload=()=>{look();go(page)} // べつのタブで記録が変わったとき
;(async()=>{
 $('nav.tabs').innerHTML=Object.entries(VIEWS).filter(x=>x[1][0]).map(([k,v])=>`<button data-v="${k}">${v[0]}</button>`).join('');$$('nav.tabs button').forEach(b=>b.onclick=()=>go(b.dataset.v));$('#parent').onclick=()=>go('parent')
 await Store.open();await Store.migrate();look();go('today')
 if('serviceWorker'in navigator&&/^https?:$/.test(location.protocol))navigator.serviceWorker.register('sw.js').catch(()=>{})
 document.body.dataset.ready=1
})()
