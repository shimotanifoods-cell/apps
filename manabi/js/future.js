// 未来・体験
'use strict'
const PATHS={
'橋や建物':['紙の形をかえて、強さをくらべる','土木・建築','模型教室、橋やダムの見学','図形、わり算、理科の「力」','数学・理科、技術','数学・物理'],
'水と自然':['水のりょうをはかり、川の水のようすを見る','環境科学・農学','水の実験教室、川の生き物観察','割合、流れる水、地図','理科・数学・社会','化学・生物・地学'],
'人につたえること':['道順を、絵とことばでつたえる','教育・デザイン・文学','造形教室、おはなし会、新聞づくり','作文、図や表、英語','国語・英語・美術','国語・英語・地理歴史'],
'生き物':['一つの生き物を、毎日同じ時間に見る','生物学・獣医学・農学','標本づくり、動物園の講座','動物のたんじょう、折れ線グラフ','理科・数学','生物・化学'],
'体を動かすこと':['空手の形を、ことばと絵で分けて説明する','スポーツ科学・医療','スポーツ教室、体のしくみ講座','体のつくり、速さ、平均','保健体育・理科','生物・保健体育'],
'食べ物とりょう理':['材料をはかり、作り方を順番に書く','栄養学・食品科学','りょう理教室、工場見学','家庭科、割合、水よう液','家庭・理科・数学','化学・生物・家庭'],
'星とうちゅう':['同じ時こくに、月の形をかく','天文学・航空宇宙工学','プラネタリウム、観望会','月と太陽、大きな数','理科・数学','物理・地学・数学']}
const eventsAll=()=>[...EVENTS,...S.events]
const expired=e=>(e.end||e.start)&&(e.end||e.start)<today()||e.deadline&&e.deadline<today()
const FACTS=[['日','dateText'],['場所','place'],['学年','gradeText'],['家の人','guardian'],['しめ切り','deadlineText'],['お金','fee']]
const safeUrl=u=>/^https?:\/\//.test(u||'')?u:''
function eventCard(e,planned){const u=safeUrl(e.url);const c=el(`<div class="item"><h3>${esc(e.name)}</h3><dl class="facts">${FACTS.map(([t,k])=>`<dt>${t}</dt><dd>${esc(e[k]||'要確認')}${k==='place'?'（'+esc(e.area||'要確認')+'）':''}</dd>`).join('')}<dt>たしかめた日</dt><dd>${e.checked?jd(e.checked):'要確認'}</dd></dl>${e.note?`<p>${esc(e.note)}</p>`:''}<div class="row">${u?`<a class="btn" target="_blank" rel="noopener noreferrer" href="${esc(u)}">公式ページを見る</a>`:''}<button class="pl">${planned?'予定から外す':'予定に入れる'}</button></div></div>`)
 $('.pl',c).onclick=async()=>{if(planned){S.plans=S.plans.filter(p=>p.id!==e.id)}else{if(!await ask('おうちの人へ：公式ページで、日・学年・しめ切りをたしかめましたか？\nここで予定に入れても、申しこみはされません。','たしかめた。予定に入れる'))return;S.plans.push(clone(e))}await Store.save('plans');go('future')};return c}
function viewFuture(root){
 const g=S.goals.at(-1),cur=g?.interest||'橋や建物',p=PATHS[cur]||PATHS['橋や建物']
 const s=el(`<section><h2>何をもっと知りたい？</h2><p class="mute">何度かえてもいいよ。前の目ひょうも、のこります。</p><label>きょうみ <select class="in">${opts(Object.keys(PATHS),cur)}</select></label><label>いつかやってみたいこと<textarea class="gt">${esc(g?.text??S.notes.f0??'')}</textarea></label><button class="main sv">今の目ひょうにする</button><ol>${[['今週のちょうせん',p[0]],['小学校高学年でつながる勉強',p[3]],['中学でつながる教科',p[4]],['高校でつながる教科',p[5]],['大学の分野',p[1]],['さがすとよい体験',p[2]]].map(([a,b])=>`<li><span class="mute">${a}</span><br><b>${esc(b)}</b></li>`).join('')}</ol>${S.goals.length>1?`<details><summary>これまでの目ひょう</summary>${S.goals.slice(0,-1).reverse().map(x=>`<div class="item">${jd(x.date)}　${esc(x.interest)}<br>${esc(x.text)}</div>`).join('')}</details>`:''}</section>`)
 $('.sv',s).onclick=async()=>{S.goals.push({date:today(),interest:$('.in',s).value,text:$('.gt',s).value.trim()});await Store.save('goals');go('future')};root.append(s)
 const pl=el('<section><h2>行く予定・行ったあと</h2></section>');if(!S.plans.length)pl.append(el('<p class="mute">まだ予定はないよ。下の中から、おうちの人といっしょにえらぼう。</p>'));S.plans.forEach(e=>pl.append(eventCard(e,true)))
 pl.append(el('<label>聞いてみたいこと・行ったあとの発見・次のぎもん<textarea data-key="f3"></textarea></label>'));root.append(pl);bindNotes(pl)
 const live=eventsAll().filter(e=>!expired(e)&&!S.plans.some(p=>p.id===e.id)),gr=S.settings.grade,ok=e=>gr>=(e.minGrade||1)&&gr<=(e.maxGrade||99)
 const ev=el(`<section><h2>体験をさがす</h2><p class="mute">日がすぎたものは、自動でかくれます。「要確認」は公式ページで見てね。</p></section>`);live.filter(ok).forEach(e=>ev.append(eventCard(e)));const later=live.filter(e=>(e.minGrade||1)>gr);if(later.length){const d=el('<details><summary>もう少し大きくなったら</summary></details>');later.forEach(e=>d.append(eventCard(e)));ev.append(d)}root.append(ev)}

Mod.view('future',viewFuture,{group:'world',t:'体験',order:7})
