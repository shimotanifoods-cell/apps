// ごほうびのルール。学習の成績や能力評価とは別のデータ（S.game）で動く。減らす処理は持たない（買い物のコインだけ）。
'use strict'
const Game={
 on:()=>!!(THEMES.find(t=>t.id===S.settings.style)||THEMES[0]).game,R:GAME.rules,
 blank:()=>({v:1,made:false,avatar:{skin:0,hair:'bob',hairColor:'choco',color:'sakura',outfit:'o-dress',acc:'a-ribbon',tool:'t-none',job:'adventurer',eye:'brown',bang:'bangs'},exp:0,coin:0,pets:[],pet:0,owned:[],placed:{},paid:{},ledger:[],journal:[],days:[],chests:0,stages:{},friends:[],room:null,buddy:'',stageLog:[],badges:{},title:'t-0'}),
 // 足りない項目を足し、こわれた値を直す。前の版の学習記録があれば、その分を一度だけ数える
 norm(){const b=this.blank(),o=S.game&&typeof S.game==='object'?S.game:{},num=(v,m=1e7)=>Number.isFinite(v)&&v>0?Math.min(Math.floor(v),m):0,g={...b,...o},fresh=!o.v
  g.avatar={...b.avatar,...(o.avatar&&typeof o.avatar==='object'?o.avatar:{})};g.exp=num(o.exp);g.coin=num(o.coin);g.chests=num(o.chests);for(const k of['pets','owned','ledger','journal','days'])if(!Array.isArray(g[k]))g[k]=[];for(const k of['placed','paid','badges'])if(!g[k]||typeof g[k]!=='object'||Array.isArray(g[k]))g[k]={}
  g.pets=g.pets.filter(p=>p&&GAME.pets.some(k=>k.id===p.kind)).map(p=>({kind:p.kind,name:String(p.name||'').slice(0,12),exp:num(p.exp),form:FORMS.some(f=>f[0]===p.form)?p.form:''}));g.pet=g.pets[g.pet]?g.pet:0
  if(!g.stages||typeof g.stages!=='object'||Array.isArray(g.stages))g.stages={};if(!Array.isArray(g.friends))g.friends=[];if(!Array.isArray(g.stageLog))g.stageLog=[];g.friends=g.friends.filter(id=>FRIENDS.some(f=>f.id===id))
  g.journal=g.journal.filter(j=>j&&typeof j.text==='string'&&typeof j.date==='string');g.ledger=g.ledger.filter(l=>l&&typeof l.date==='string'&&Number.isFinite(l.exp))
  if(!S.world||typeof S.world!=='object')S.world={};S.world={daily:{},seen:{},jobs:{},inquiry:{},...S.world}
  S.game=g;if(fresh)g.v=1;if(fresh&&S.log.length){const ids=[...new Set(S.log.filter(l=>l.mode!=='test'||l.ok).map(l=>l.qid))];ids.forEach(i=>g.paid['q:'+i]=Mat.lastSeen(i));g.days=[...new Set(S.log.map(l=>l.date))].sort();g.exp=Math.min(ids.length*10+Object.keys(S.days).length*15,3000);g.coin=Math.ceil(g.exp/2);if(g.exp)g.ledger.push({date:today(),kind:'old',exp:g.exp,coin:g.coin,why:'これまでの学習'});g.badges=Object.fromEntries(GAME.badges.filter(b=>this.stat(b.stat)>=b.n).map(b=>[b.id,today()]))}
  this.start();if(!Array.isArray(g.room))g.room=[];g.room=g.room.filter(o=>o&&GAME.items.some(i=>i.id===o.id)).map(o=>({id:o.id,x:+o.x||0,y:+o.y||0,f:!!o.f}))
 },
 need:l=>40+20*(l-1),
 level(e=S.game.exp){let l=1;while(e>=this.need(l)){e-=this.need(l);l++}return{lv:l,now:e,need:this.need(l)}},
 petStage(p=S.game.pets[S.game.pet]){if(!p)return 0;let s=0;GAME.petStages.forEach((x,i)=>{if(p.exp>=x.need)s=i});return s===4&&!p.form?3:s},
 solved(f){const s=new Set();S.log.forEach(l=>{if((l.ok||l.solved||l.tries>1)&&f(l))s.add(l.qid)});return s.size},
 stat(k){const g=S.game,st=n=>g.journal.filter(j=>j.ok&&j.kind===n).length,r=GAME.map.find(m=>m.id===k)
  if(r)return r.kind==='move'?st('move')*2:r.kind==='trip'?st('trip')*3+Object.keys(S.world.jobs||{}).length*2+Math.floor(Object.keys(S.world.seen||{}).length/3):this.solved(l=>l.subject===r.subject&&(!r.skills||r.skills.includes(l.skill)))
  return({steps:()=>this.solved(()=>true)+g.journal.filter(j=>j.ok).length,retry:()=>S.log.filter(l=>!l.ok&&l.tries>1).length,review:()=>S.reviews.filter(x=>x.done).length,reflect:()=>S.log.filter(l=>l.cause).length,subjects:()=>new Set(S.log.filter(l=>SUBJECTS.includes(l.subject)).map(l=>l.subject)).size,days:()=>g.days.length,course:()=>Object.keys(S.days).length,grown:()=>g.pets.filter(p=>this.petStage(p)>=3).length,friends:()=>g.friends.length,evolved:()=>g.pets.filter(p=>p.form).length,skies:()=>new Set(S.interest.map(i=>i.field)).size,season:()=>st('season'),jobs:()=>Object.keys(S.world.jobs||{}).length,finds:()=>Object.keys(S.world.seen||{}).filter(x=>x.includes('/')).length,dreams:()=>S.dreams.length,steps5:()=>new Set(S.steplog.map(x=>x.id)).size,can:()=>S.can.filter(c=>c.ok).length}[k]||(()=>st(k)))()},
 has(i){return i.how==='free'||S.game.owned.includes(i.id)},
 qToday:()=>S.game.ledger.filter(l=>l.date===today()&&l.kind==='q').reduce((a,l)=>a+l.exp,0),
 // 記録して、知らせることの一覧を返す
 award(kind,n,why){const g=S.game;if(kind==='q'){const left=this.R.qCap-this.qToday();if(left<=0)return{exp:0,full:true,news:[]};n=Math.min(n,left)}
  const lv=this.level().lv,p=g.pets[g.pet],ps=this.petStage(),coin=Math.ceil(n/2);g.exp+=n;g.coin+=coin;if(p)p.exp+=n;g.ledger.push({date:today(),kind,exp:n,coin,why});const t=today();g.ledger=g.ledger.filter((l,i,a)=>l.date===t||i>=a.length-200);if(!g.days.includes(t))g.days.push(t)
  const news=[],l2=this.level().lv;if(p&&p.exp>=1500&&!p.form&&p.exp-n<1500)news.push({t:'しんかの光が、あらわれた',d:'「おうち」のペットを見てみよう。',k:'badge'});if(l2>lv)news.push({t:'冒険レベル '+l2,d:'ここまで歩いてきたしるしだよ。',k:'level'});if(p&&this.petStage()>ps)news.push({t:(p.name||'ペット')+'が、'+GAME.petStages[this.petStage()].name+'になったよ',d:'毎日のちょうせんを、そばで見ていたよ。',k:'pet'})
  news.push(...this.badgeNews());Store.save('game');return{exp:n,coin,news}},
 badgeNews(){const g=S.game,o=[];GAME.badges.forEach(b=>{if(!g.badges[b.id]&&this.stat(b.stat)>=b.n){g.badges[b.id]=today();o.push({t:'バッジ「'+b.name+'」',d:b.text,k:'badge'})}});return o},
 since(d){return d?Math.round((new Date(today())-new Date(d))/864e5):Infinity},
 question(q,l,mode){const g=S.game,R=this.R,k='q:'+q.id,s=this.since(g.paid[k]);let n=0,w=[]
  if(mode==='review'){n=R.review;w.push('べつの問題にちょうせん')}else if(s===Infinity){n=l.tries===1?R.first:l.tries===2?R.second:R.later;w.push(l.tries>1?'もう一度考えた':'はじめての問題')}else if(s>=R.againDays){n=R.again;w.push('ひさしぶりのふく習')}
  if(!n)return{exp:0,same:true,news:this.badgeNews()}
  const past=S.log.filter(x=>x!==l&&x.subject===q.subject&&x.skill===q.skills[0]).slice(-8),wk='w:'+q.subject+q.skills[0];if(past.filter(x=>!x.ok).length>=3&&g.paid[wk]!==today()){g.paid[wk]=today();n+=R.weak;w.push('苦手へのちょうせん')}
  if((l.note||'').trim().length>=5){n+=R.rephrase;w.push('自分のことばで書いた')}
  g.paid[k]=today();return{...this.award('q',n,w.join('・')),why:w.join('・')}},
 reflect(l){const k='c:'+l.id;if(!l.cause||S.game.paid[k]||l.date!==today())return;S.game.paid[k]=today();return this.award('q',this.R.reflect,'まよった所を見つけた')},
 day(d){const k='d:'+d.id;if(S.game.paid[k]||!S.days[d.id]?.done||!d.items.every(i=>S.off[i]||S.log.some(l=>l.qid===i&&(l.ok||l.solved||l.tries>1))))return;S.game.paid[k]=today();return this.award('day',this.R.day,'一日分をやりとげた')},
 test(t){const n=Object.keys(t.ans).length;if(S.game.paid.test===today()||n<t.ids.length/2)return{exp:0,news:this.badgeNews()};S.game.paid.test=today();return this.award('test',this.R.test,'テストにちょうせんした（点数とは関係ないよ）')},
 step(id){const k='s:'+id,s=this.since(S.game.paid[k]);if(s<7)return{exp:0,same:true,news:this.badgeNews()};S.game.paid[k]=today();return this.award('q',s===Infinity?18:this.R.again,'五つに分けて考えた')},
 find(){if(S.game.paid.find===today())return;S.game.paid.find=today();return this.award('find',5,'知らない世界を見た')},
 // ノート：おうちの人のはんこで、ごほうびになる
 note(kind,text,o={}){const g=S.game;if(o.key&&g.journal.some(j=>j.key===o.key))return false;g.journal.push({id:uid('j'),date:today(),kind,text:text.trim().slice(0,1000),ok:'',...o});Store.save('game');return true},
 stamp(id){const g=S.game,j=g.journal.find(x=>x.id===id);if(!j||j.ok)return;j.ok=today();const news=[];if(j.field){S.world.jobs[j.field]=today();Store.save('world');this.give('t-'+j.field,news);GAME.items.filter(i=>i.how==='jobs'&&Object.keys(S.world.jobs).length>=i.need).forEach(i=>this.give(i.id,news))}if(j.month)GAME.items.filter(i=>i.month===j.month).forEach(i=>this.give(i.id,news))
  const t=g.journal.filter(x=>x.ok===today()&&x.paid);let r={exp:0,news:[]};if(t.length<this.R.journalCap&&!t.some(x=>x.kind===j.kind)){j.paid=true;r=this.award('note',this.R.journal,'ノート：'+(GAME.kinds.find(k=>k[0]===j.kind)?.[1]||j.label||'ミッション'))}else r.news=this.badgeNews();this.sync(news);r.news=[...news,...r.news];Store.save('game');return r},
 // ステージ：1つ進むと、なかまに1ぴき出会う。1日に進めるのは DAY まで（やりすぎないため）
 DAY:3,ST:6,
 stagesToday(){return S.game.stageLog.filter(d=>d===today()).length},
 clear(r,news=[]){const g=S.game,n=g.stages[r]||0;if(n>=this.ST)return news;g.stages[r]=n+1;const f=FRIENDS.find(x=>x.region===r&&x.n===n+1);if(f&&!g.friends.includes(f.id)){g.friends.push(f.id);news.push({t:f.name+'と、なかまになった！',d:f.line,k:'friend',f})}return news},
 // 体を動かす山と、未来の城は、ノートのはんこで進む
 sync(news){for(const m of GAME.map.filter(m=>m.kind)){const w=Math.min(this.ST,m.kind==='move'?S.game.journal.filter(j=>j.ok&&j.kind==='move').length:S.game.journal.filter(j=>j.ok&&(j.kind==='trip'||j.kind==='job')).length);while((S.game.stages[m.id]||0)<w)this.clear(m.id,news)}},
 // 前の版で見つけていた所は、そのまま引き継ぐ
 start(){const g=S.game;if(g.v>=2)return;for(const m of GAME.map.filter(m=>!m.kind)){const n=Math.min(5,GAME.spotNeeds.filter(x=>x&&this.stat(m.id)>=x).length);while((g.stages[m.id]||0)<n)this.clear(m.id)}this.sync([]);if(!Array.isArray(g.room))g.room=Object.entries(g.placed).filter(([k])=>!['roof','garden','wallp','floor'].includes(k)).map(([,id])=>({id,x:0,y:0}));g.v=2},
 give(id,news){const i=GAME.items.find(x=>x.id===id);if(!i||this.has(i))return;S.game.owned.push(id);news?.push({t:'「'+i.name+'」を手に入れた',d:'おうちで使えるよ。',k:'item'})},
 chestReady(){return Math.floor(S.game.days.length/this.R.chestEvery)-S.game.chests},
 openChest(){if(this.chestReady()<1)return;const news=[],id=GAME.chest.find(i=>!S.game.owned.includes(i));S.game.chests++;if(id)this.give(id,news);else{S.game.coin+=30;news.push({t:'30コイン',d:'宝箱に入っていたよ。',k:'item'})}Store.save('game');return{exp:0,news}},
 buy(i){const g=S.game;if(this.has(i)||i.how!=='shop'||g.coin<i.price)return false;g.coin-=i.price;g.owned.push(i.id);Store.save('game');return true}
}
// ---- 演出と音
const FX={ac:null,
 calm:()=>S.settings.motion===false||matchMedia('(prefers-reduced-motion:reduce)').matches,
 beep(notes){if(S.settings.sound===false||!Game.on())return;try{const c=this.ac??=new(window.AudioContext||webkitAudioContext)();c.resume?.();notes.forEach(([f,t,d=.16])=>{const o=c.createOscillator(),g=c.createGain();o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(0,c.currentTime+t);g.gain.linearRampToValueAtTime(.12,c.currentTime+t+.02);g.gain.exponentialRampToValueAtTime(.001,c.currentTime+t+d);o.connect(g).connect(c.destination);o.start(c.currentTime+t);o.stop(c.currentTime+t+d+.02)})}catch{}},
 ok(){this.beep([[660,0],[880,.09]])},big(){this.beep([[523,0],[659,.1],[784,.2],[1047,.3,.35]])},
 burst(at){if(!Game.on()||this.calm()||!at?.getBoundingClientRect)return;const r=at.getBoundingClientRect(),b=el('<div class="burst" aria-hidden="true"></div>');b.style.left=r.left+r.width/2+'px';b.style.top=r.top+r.height/2+'px';for(let i=0;i<14;i++){const s=el(`<svg viewBox="-12 -20 24 24">${i%3?petal(0,-6,.6,['#f48fb1','#b79be6','#76c3e6'][i%3]):star(0,-8,1)}</svg>`),a=i/14*6.28,d=60+i%4*22;b.append(s);s.animate([{transform:'translate(-50%,-50%) scale(.3)',opacity:1},{transform:`translate(${Math.cos(a)*d}px,${Math.sin(a)*d+30}px) rotate(${i*50}deg) scale(1)`,opacity:0}],{duration:900+i%3*150,easing:'cubic-bezier(.2,.8,.4,1)',fill:'forwards'})}document.body.append(b);setTimeout(()=>b.remove(),1400)},
 toast(news){if(!news?.length||!Game.on())return;const big=news.filter(n=>['level','pet','friend','item'].includes(n.k));if(big.length&&!this.calm()){Celebrate(big);news=news.filter(n=>!big.includes(n));if(!news.length)return}$('.toast')?.remove();this.big();const t=el(`<div class="toast" role="status"><div>${news.map(n=>`<p><b>${esc(n.t)}</b><br><span>${esc(n.d)}</span></p>`).join('')}</div><button class="small">とじる</button></div>`);$('button',t).onclick=()=>t.remove();document.body.append(t);setTimeout(()=>t.remove(),7000);if(!this.calm())t.animate([{transform:'translate(-50%,-30px)',opacity:0},{transform:'translate(-50%,0)',opacity:1}],{duration:350,easing:'cubic-bezier(.3,1.4,.5,1)'})},
 // ごほうびを画面に出す
 show(r,at,box){if(!r||!Game.on())return;if(box){const m=r.exp?`<p class="reward">＋${r.exp} けいけんち　＋${r.coin} コイン${r.why?`<span>${esc(r.why)}</span>`:''}</p>`:r.full?'<p class="reward rest">今日のごほうびは、もういっぱい。つづきは、またあした。</p>':r.same?'<p class="reward rest">この問題のごほうびは、もうもらったよ。べつの問題にちょうせんしてみよう。</p>':'';if(m)box.insertAdjacentHTML('beforeend',m)}this.toast(r.news)}
}
// 先生のふきだし
const Teach={who:q=>GAME.teachers[GAME.bySubject[q.subject]]||GAME.teachers.haka,
 say(q,html,good,t=this.who(q)){if(!Game.on())return`<div class="say ${good===true?'good':''}">${html}</div>`;return`<div class="teach">${Art.teacher(t.art)}<div class="say ${good===true?'good':''}"><b>${esc(t.name)}「${esc(good==='ask'?'いっしょに考えよう。':good?t.ok:t.ng)}」</b><br>${html}</div></div>`}}
function speakJa(text){try{const u=new SpeechSynthesisUtterance(plain(text));u.lang='ja-JP';u.rate=.95;speechSynthesis.cancel();speechSynthesis.speak(u)}catch{}}
