// 画面の切りかえと起動。新しい画面は VIEWS に1行足す。
'use strict'
const VIEWS={today:viewToday,subjects:viewSubjects,steps:viewSteps,measure:viewMeasure,mission:viewMission,test:viewTest,world:viewWorld,jobs:viewJobs,people:viewPeople,inquiry:viewInquiry,dream:viewDream,road:viewRoad,future:viewFuture,map:viewMap,home:viewHome,chara:viewChara,shop:viewShop,badges:viewBadges,note:viewNote,works:viewWorks,tree:viewTree,parent:viewParent}
// 上のメニューと、その中の画面。rpg:true はシンプル画面では出さない
const NAV=[{t:'きょう',v:[['today']]},{t:'まなぶ',v:[['subjects','教科別'],['steps','文章題'],['measure','はかる'],['mission','ミッション'],['test','テスト']]},{t:'せかい発見',v:[['world','きょうの発見'],['jobs','しごと図かん'],['people','人ものがたり'],['inquiry','たんきゅう'],['dream','夢ノート'],['road','これからの道'],['future','体験']]},{t:'ノート',v:[['note','やったこと'],['works','作品'],['tree','成長の木']]},{t:'ぼうけん',rpg:true,v:[['map','マップ']]},{t:'おうち',rpg:true,v:[['home','部屋と街'],['chara','キャラクター'],['shop','お店'],['badges','たからもの']]}]
let page='today'
function go(v,arg){clearInterval(tick);const same=v===page;page=v;const m=$('main'),n=NAV.find(x=>x.v.some(y=>y[0]===v));m.innerHTML='';$('nav.tabs').innerHTML=NAV.filter(x=>!x.rpg||Game.on()).map(x=>`<button data-v="${x.v[0][0]}" class="${x===n?'on':''}" ${x===n?'aria-current="page"':''}>${x.t}</button>`).join('');$$('nav.tabs button').forEach(b=>b.onclick=()=>go(b.dataset.v));const sb=$('nav.sub');sb.hidden=!(n&&n.v.length>1);sb.innerHTML=n?n.v.map(([k,t])=>`<button data-v="${k}" class="${k===v?'on':''}" ${k===v?'aria-current="page"':''}>${t||''}</button>`).join(''):'';$$('button',sb).forEach(b=>b.onclick=()=>go(b.dataset.v));VIEWS[v](m,arg);if(!same)scrollTo(0,0)}
function look(){const n=S.settings.name||window.MY_NAME||'';$('h1').textContent=n?n+'のまなび帖':'まなび帖';document.title=$('h1').textContent;document.body.classList.toggle('rpg',Game.on());document.body.classList.toggle('calm',S.settings.motion===false);document.body.classList.toggle('noruby',!S.settings.ruby);document.body.classList.toggle('wide',!!S.settings.wide)}
Store.onError=()=>{$('#warn').hidden=Store.ok}
Store.onReload=()=>{Game.norm();look();go(page)} // べつのタブで記録が変わったとき
;(async()=>{
 $('#parent').onclick=()=>go('parent')
 await Store.open();await Store.migrate();Game.norm();look();go('today')
 if('serviceWorker'in navigator&&/^https?:$/.test(location.protocol))navigator.serviceWorker.register('sw.js').catch(()=>{})
 // 長く使いすぎないための声かけ（画面を見ている時間だけ数える）
 let min=0;setInterval(()=>{if(document.hidden)return;if(++min%GAME.rules.restMinutes===0)$('#rest').hidden=false},60000);$('#rest button').onclick=()=>$('#rest').hidden=true
 document.body.dataset.ready=1
})()
