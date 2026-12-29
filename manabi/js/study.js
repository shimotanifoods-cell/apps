// 子どもの画面：きょう・教科別・ミッション・テスト
'use strict'
const CAUSES=['読みちがい','式の立て方','計算','単位','説明','うっかり','まだ分からない']
const FLOWER='<svg viewBox="0 0 40 40" aria-hidden="true"><g fill="#c04a72">'+[0,72,144,216,288].map(a=>`<path transform="rotate(${a} 20 20)" d="M20 20C12 15 12 6 17 2L20 5L23 2C28 6 28 15 20 20Z"/>`).join('')+'</g></svg>'
function record(q,chose,ok,mode,extra={}){const l={id:uid('log'),date:today(),time:Date.now(),qid:q.id,version:q.version,grade:q.grade||3,subject:q.subject,skill:q.skills[0],prompt:plain(q.prompt),chose:chose===null?'':plain(fmt(q).show(q,chose)),answer:plain(fmt(q).text(q)),ok,hint:false,tries:1,mode,cause:'',note:'',...extra};S.log.push(l);if(!ok)schedule(q,l);return l}
// まちがいから、よく日と7日後にべつの問題を出す
function schedule(q,l){for(const n of[1,7]){const due=plus(n);if(!S.reviews.some(r=>!r.done&&r.skill===q.skills[0]&&r.subject===q.subject&&r.due===due))S.reviews.push({id:uid('rev'),log:l.id,from:q.id,subject:q.subject,skill:q.skills[0],due,rephrase:false,done:''})}Store.save('reviews')}
function setCause(l,c){l.cause=c;Store.touch(l);const rw=Game.reflect(l);S.reviews.forEach(r=>{if(r.log===l.id&&!r.done)r.rephrase=c==='読みちがい'});Store.save('log','reviews');FX.toast([...(rw?.exp?[{t:'＋'+rw.exp+' けいけんち',d:'まよった所を見つけたね。'}]:[]),...(rw?.news||[])])}
const causeSelect=l=>`<label class="tag">どこでまよった？ <select data-cause="${esc(l.id)}">${opts([['','えらばなくてもいいよ'],...CAUSES],l.cause)}</select></label>`
function bindCauses(root){$$('[data-cause]',root).forEach(s=>s.onchange=()=>{const l=S.log.find(x=>x.id===s.dataset.cause);if(l)setCause(l,s.value)})}
// 画面のことばを、ふりがなの読みで取り出す（ボタンや入力らんは読まない）
function heard(e){const k=e.cloneNode(true);$$('button,select,textarea,input,label,rp',k).forEach(x=>x.remove());$$('ruby',k).forEach(r=>r.replaceWith($$('rt',r).map(t=>t.textContent).join('')));$$('br',k).forEach(b=>b.replaceWith('\n'));return k.textContent}
function qcard(q,{mode,n,rephrase,onDone}={}){const F=fmt(q)
 const c=el(`<div class="q" data-q="${esc(q.id)}"><div class="tag">${n?n+'　':''}${esc(q.subject)}・${esc(q.skills[0])}</div><p class="prompt">${ruby(q.prompt)}</p>
 ${rephrase?'<div class="say"><label>先に、何を聞かれているか、自分のことばで書こう。声に出すだけでもいいよ。<textarea class="re"></textarea></label></div>':''}
 ${F.html(q)}
 <div class="row acts" style="margin-top:10px"><button class="small hintb">ヒント</button>${q.en?'<button class="small talk">英語を聞く</button>':''}${S.settings.read!==false&&Voice.has()?Voice.html('問題を聞く','vo'):''}</div><div class="out" role="status"></div><div class="mbox"></div></div>`)
 const out=$('.out',c);let log=null,hint=false
 $('.hintb',c).onclick=()=>{hint=true;if(!log?.ok&&!c.dataset.done)out.innerHTML=Teach.say(q,ruby(q.hint),'ask')}
 $('.hintb',c).after(Tutor.button(q,c,()=>hint=true))
 Voice.bind($('.vo',c),()=>q.prompt+'。\n'+(q.choices||[]).map((x,i)=>(i+1)+'番。'+x+'。').join('\n'))
 Memo.attach($('.acts',c),$('.mbox',c),'q:'+q.id,{subject:q.subject,prompt:q.prompt})
 // せつめいやヒントが出たら、それも聞けるようにする
 new MutationObserver(()=>{const y=$('.say',out);if(y&&!$('.vb',out))Voice.add(y,()=>y.dataset.v||heard(y),'せつめいを聞く')}).observe(out,{childList:true})
 $('.talk',c)?.addEventListener('click',()=>speak(q.en,out))
 F.bind(c,q,(i,b)=>{if(c.dataset.done)return;const ok=F.ok(q,i)
  if(!log)log=record(q,i,ok,mode,{hint,note:$('.re',c)?.value||''});else log.tries++
  if(!ok){F.mark(c,b,false);out.innerHTML=Teach.say(q,'もう一度考えよう。'+ruby(q.hint))}
  else{c.dataset.done=1;log.solved=true;F.mark(c,b,true);$('.hintb',c).disabled=$('.ask',c).disabled=true
   out.innerHTML=Teach.say(q,'○ '+(log.tries>1?'あきらめずに見つけたね。':'')+ruby(q.why),true)+(log.ok?'':causeSelect(log));bindCauses(out);const re=$('.re',c)?.value;if(re)log.note=re;onDone?.(log);const rw=Game.question(q,log,mode);FX.show(rw,b,out);Adapt.answered(log,out);FX.ok();FX.burst(b);const dd=allDays().find(x=>x.items.includes(q.id));if(dd)FX.show(Game.day(dd),null,out)}
  Store.save('log')})
 return c}

const dayNo=()=>{const i=DAYS.findIndex(d=>!S.days[d.id]?.done);return i<0?DAYS.length-1:i}
// Web版をはじめて開いた人への案内
function welcome(root){
 if(S.notes._hello||!/^https?:$/.test(location.protocol))return
 const home=navigator.standalone||matchMedia('(display-mode: standalone)').matches,ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.maxTouchPoints>1&&/Mac/.test(navigator.userAgent)
 const w=el(`<section class="hello"><h2>はじめまして</h2><p>1日10〜15分。読んで、ためして、つたえる学習ノートです。小学3年生くらいからの問題が入っています。</p>${ios&&!home?'<p class="say"><b>iPhone・iPadの方へ</b>\nSafariの共有ボタンから「ホーム画面に追加」をえらび、追加したアイコンから始めてください。記録が消えにくくなり、電波がなくても使えます。Safariとアイコンでは記録が別になるので、先に追加するのがおすすめです。</p>':''}<label>表紙に出す名前（なくてもよい。この端末の中だけに残ります）<input class="full" maxlength="20" autocomplete="off"></label><button class="main">始める</button></section>`)
 $('button',w).onclick=async()=>{const n=$('input',w).value.trim();if(n)S.settings.name=n;S.notes._hello='1';await Store.save('settings','notes');look();go('today')};root.append(w)}
function viewToday(root,di=dayNo()){if(!DAYS.length)return root.append(el('<section><h2>教材がありません</h2><p>通信をたしかめて、開き直してください。記録は消えていません。</p></section>'))
 welcome(root);hero(root);coursePick(root)
 const d=DAYS[di],st=S.days[d.id]||{},due=S.reviews.filter(r=>!r.done&&r.due<=today()).slice(0,3)
 if(due.length&&S.settings.course!==5){const s=el('<section><h2>もう一度チャレンジ</h2><p class="mute">前にまよったところを、べつの問題でためそう。</p></section>');due.forEach((r,i)=>{let q=r.qid&&!S.off[r.qid]&&Mat.item(r.qid);if(!q){q=Mat.another(r);if(!q)return;r.qid=q.id}s.append(qcard(q,{mode:'review',n:i+1,rephrase:r.rephrase,onDone:()=>{r.done=today();Store.save('reviews')}}))});Store.save('reviews');root.append(s)}
 if(S.settings.course===5)return quick(root,d,due)
 const s=el(`<section><div class="row between"><h2>第${di+1}日</h2><button class="small pr">A4で印刷</button></div></section>`)
 $('.pr',s).onclick=()=>printPaper(paperDay(di))
 d.items.map(id=>Mat.item(id)).filter(q=>q&&!S.off[q.id]).forEach((q,i)=>s.append(qcard(q,{mode:'day',n:i+1})))
 s.append(el(`<div class="q"><h3>画面をはなれて　${ruby(d.title)}</h3><p>${ruby(d.task)}</p><div class="vt"></div><label>やってみて、分かったこと・家の人につたえたこと<textarea data-key="talk-${d.id}"></textarea></label><details><summary>おうちの人へ</summary><p>${esc(d.parent)}</p><p class="mute">実測の前に答えを言わず、「どの言葉を足せば分かる？」と聞いてみてください。</p>${photoBox()}</details><button class="main fin">${st.done?'この日はできたよ（'+jd(st.done)+'）':'きょうの分、できた！'}</button></div>`))
 Voice.add($('.vt',s),plain(d.title)+'。\n'+d.task,'課題を聞く');bindPhoto(s);bindNotes(s);$('.fin',s).disabled=!!st.done
 $('.fin',s).onclick=async()=>{const left=$$('.q[data-q]',s).filter(x=>!x.dataset.done).length;if(left&&!await ask('まだの問題が '+left+' 問あるよ。今日はここまでにする？','ここまでにする','つづける'))return;const tx=$('[data-key^="talk-"]',s).value.trim();S.days[d.id]={done:today()};if(tx.length>=5)Game.note('try',tx,{key:'day:'+d.id,label:'第'+(di+1)+'日 '+plain(d.title)});const rw=Game.day(d);await Store.save('days');go('today',di);FX.show(rw?.exp?{...rw,news:[{t:'第'+(di+1)+'日の花がさいたよ',d:tx.length>=5?'書いたことは「ノート」へ。おうちの人にはんこをもらおう。':'今日はここまでで、じゅうぶん。'},...rw.news]}:rw);$('.garden')?.scrollIntoView()}
 root.append(s);oralToday(root);if(S.settings.course===25)longCourse(root)
 const half=Math.floor(di/30)*30,last=Math.ceil(DAYS.length/30)*30,nx=(half+30)%last;root.append(el(`<section class="garden"><div class="row between"><h2>${half?(half+1)+'〜'+(half+30)+'日':'30日'}の花だより</h2>${last>30?`<button class="small hf">${nx+1}〜${nx+30}日を見る</button>`:''}</div>${COURSES.length>1?`<label class="inline">コース <select class="cs">${opts(COURSES.map(c=>[c.id,c.name]),COURSES.find(c=>c.days===DAYS)?.id)}</select></label>`:''}<p class="mute">一日分できたら、花が一つさくよ。休んだ日があってもだいじょうぶ。つづきから始めよう。</p><div class="stamps">${DAYS.map((x,i)=>i<half||i>=half+30?'':`<button data-d="${i}" class="${S.days[x.id]?.done?'done':''} ${i===di?'now':''}" aria-label="${i+1}日目${S.days[x.id]?.done?' できた':''}">${S.days[x.id]?.done?FLOWER:''}<span>${i+1}</span></button>`).join('')}</div></section>`))
 $$('.stamps button',root).forEach(b=>b.onclick=()=>{go('today',+b.dataset.d);scrollTo(0,0)});$('.hf',root)?.addEventListener('click',()=>{go('today',nx);$('.garden').scrollIntoView()});$('.cs',root)?.addEventListener('change',async e=>{S.settings.courseId=e.target.value;PACKS.useCourse(e.target.value);await Store.save('settings');go('today')})}

// 5分・15分・25分
function coursePick(root){const c=el(`<div class="row course" role="group" aria-label="今日の時間">${[[5,'5分','ちょっとだけ'],[15,'15分','いつもの'],[25,'25分','じっくり']].map(([n,a,b])=>`<button data-n="${n}" class="${S.settings.course===n?'on':''}"><b>${a}</b><span>${b}</span></button>`).join('')}</div>`);$$('button',c).forEach(b=>b.onclick=async()=>{S.settings.course=+b.dataset.n;await Store.save('settings');go('today')});root.append(c)}
function quick(root,d,due){const s=el('<section><h2>5分コース</h2><p class="mute">一問だけ。つづきは、いつでもいいよ。</p></section>'),r=due[0];let q=r&&((r.qid&&!S.off[r.qid]&&Mat.item(r.qid))||Mat.another(r));const rv=!!q;if(q){r.qid=q.id;Store.save('reviews')}else q=d.items.map(i=>Mat.item(i)).find(x=>x&&!S.off[x.id]&&!S.log.some(l=>l.qid===x.id&&(l.ok||l.tries>1)))||Mat.live().filter(x=>x.use==='practice'&&Study.in(x)).sort((a,b)=>Mat.lastSeen(a.id)<Mat.lastSeen(b.id)?-1:1)[0]
 if(q)s.append(qcard(q,{mode:rv?'review':'day',rephrase:rv&&r.rephrase,onDone:()=>{if(rv){r.done=today();Store.save('reviews')}s.append(el('<p class="say good"><b>5分コース、おしまい。</b><br>答えの理由を、家の人に一言でつたえてみよう。</p>'))}}));root.append(s)}
function longCourse(root){const L=STEPS.filter(x=>Study.in(x));if(!L.length)return;const n=L.find(x=>!stepDone(x.id))||[...L].sort((a,b)=>stepDone(a.id).date<stepDone(b.id).date?-1:1)[0],s=el('<section><h2>ここで、ひと休み</h2><p>立って、遠くを20秒見よう。水も飲んでね。つかれていたら、今日はここまででいいよ。</p><button class="main">つづける：文章題を五つに分ける</button></section>');$('button',s).onclick=()=>{const b=el('<div></div>');runStep(b,n);s.replaceWith(b)};root.append(s)}
function viewSubjects(root,sub){Study.bar(root,()=>go('subjects'));const have=SUBJECTS.filter(x=>Mat.live().some(q=>q.subject===x&&q.use==='practice'&&Study.in(q)));sub=have.includes(sub)?sub:have[0]||SUBJECTS[0]
 root.append(el(`<div class="row" style="margin-bottom:14px">${have.map(x=>`<button class="${x===sub?'on':''}" data-s="${x}">${x}</button>`).join('')}</div>`));$$('[data-s]',root).forEach(b=>b.onclick=()=>go('subjects',b.dataset.s))
 const list=Adapt.sort(Mat.live().filter(q=>q.use==='practice'&&q.subject===sub&&Study.in(q)).map(q=>[q,Mat.lastSeen(q.id)]));
 const s=el(`<section><h2>${sub}</h2><p class="mute">答えをえらんだら、理由を声に出してみよう。まだやっていない問題が先に出るよ。</p></section>`)
 if(!list.length)s.append(el('<p>この教科の問題は、今はお休み中です。おうちの人の画面でえらべます。</p>'))
 let shown=0;const more=el('<button class="full">もっと見る</button>'),add=()=>{list.slice(shown,shown+5).forEach(([q],i)=>s.insertBefore(qcard(q,{mode:'practice',n:shown+i+1}),more));shown+=5;more.hidden=shown>=list.length};s.append(more);more.onclick=add;add();root.append(s)}

const LEVELS=['未確認','一緒にできた','自分でできた','別の場面でもできた']
function viewMission(root,i){Study.bar(root,()=>go('mission'));const ms=MISSIONS.map((m,k)=>[k,m]).filter(x=>Study.in(x[1]));if(!ms.length)return root.append(el('<section><p>この学年のミッションは、まだありません。</p></section>'));i=i??ms[0][0];const w=MISSIONS[i],nk=/^m[1-7]$/.test(w.id)?+w.id.slice(1)-1:w.id
 const s=el(`<section><div class="row between"><select aria-label="ミッション">${opts(ms.map(([k,m],n)=>[k,(n+1)+'　'+plain(m.title)]),i)}</select><button class="small pr">A4で印刷</button></div><h2 style="margin-top:14px">${ruby(w.title)}</h2>${[['読む','read','聞かれたことは何かな'],['ためす','try','よそうしてから、やってみよう'],['つたえる','tell','絵やことばで']].map(([a,k,b])=>`<div class="q"><h3>${a}　<span class="mute">${b}</span></h3><p>${ruby(w[k])}</p><div class="vt" data-t="${k}"></div></div>`).join('')}
 <details><summary>おうちの人の記録・写真で見直す</summary>${photoBox()}<p class="say">${esc(w.parent)}</p>${['読解','測る・観察','計算','書く','説明','工夫して再挑戦'].map((x,k)=>`<label>${x} <select data-key="d${nk}_${k}">${opts(LEVELS)}</select></label>`).join('')}<label>できたこと・次にためすこと<textarea data-key="note${nk}"></textarea></label></details></section>`)
 $('select',s).onchange=e=>go('mission',+e.target.value);$('.pr',s).onclick=()=>printPaper(paperMission(i));bindPhoto(s);bindNotes(s);$$('.vt',s).forEach(x=>Voice.add(x,w[x.dataset.t]));root.append(s)}

// ---- テスト
let tick
const pickTest=sub=>{const pool=Mat.live().filter(q=>q.use==='test'&&Study.in(q)&&(sub==='全教科'||q.subject===sub)).map(q=>[q,Mat.lastSeen(q.id)]).sort((a,b)=>a[1]<b[1]?-1:a[1]>b[1]?1:0);if(sub!=='全教科')return pool.slice(0,4).map(x=>x[0].id);return SUBJECTS.flatMap(s=>pool.filter(x=>x[0].subject===s).slice(0,2).map(x=>x[0].id))}
function viewTest(root,showId){clearInterval(tick)
 const run=S.tests.find(t=>!t.end);if(run)return runTest(root,run)
 Study.bar(root,()=>go('test'))
 const shown=showId&&S.tests.find(t=>t.id===showId);if(shown)root.append(testResult(shown))
 const s=el(`<section><h2>テスト</h2><p>練習とはべつの問題が出るよ。むずかしい問題は「ほりゅう」にして、さいごにもどろう。</p><label>教科 <select class="sub">${opts(['全教科',...SUBJECTS])}</select></label><label>時間 <select class="lim">${opts([[0,'はからない'],[10,'10分'],[15,'15分'],[20,'20分']])}</select></label><p class="mute info"></p><button class="main st">始める</button></section>`)
 const info=()=>{const ids=pickTest($('.sub',s).value),old=ids.filter(Mat.lastSeen).length;$('.info',s).textContent=ids.length?ids.length+'問。'+(old?'そのうち'+old+'問は、前に見た問題だよ。':'ぜんぶ初めての問題だよ。'):'テスト用の問題がありません。おうちの人の画面でふやせます。';$('.st',s).disabled=!ids.length};info();$('.sub',s).onchange=info
 $('.st',s).onclick=async()=>{const ids=pickTest($('.sub',s).value);S.tests.push({id:uid('test'),subject:$('.sub',s).value,limit:+$('.lim',s).value,start:Date.now(),date:today(),ids,items:ids.map(i=>clone(Mat.item(i))),ans:{},hold:[],end:0});await Store.save('tests');go('test');scrollTo(0,0)}
 root.append(s)
 if(S.tests.length||S.notes._oldTests){const l=el('<section><h2>これまでのテスト</h2></section>');[...S.tests].reverse().forEach(t=>{const b=el(`<div class="item row between"><span>${jd(t.date)}　${esc(t.subject)}　${t.score} / ${t.ids.length} 問</span><button class="small">見直す</button></div>`);$('button',b).onclick=()=>{go('test',t.id);scrollTo(0,0)};l.append(b)});(S.notes._oldTests||[]).forEach(t=>l.append(el(`<div class="item mute">前の版の記録　${esc(t)}</div>`)));root.append(l)}}
function runTest(root,t){
 const s=el(`<section><div class="row between"><h2>テスト　${esc(t.subject)}</h2><span class="timer" role="timer"></span></div><p class="mute st"></p></section>`)
 const stat=()=>{const n=Object.keys(t.ans).length;$('.st',s).textContent='答えた '+n+' / '+t.ids.length+(t.hold.length?'　ほりゅう '+t.hold.length:'')}
 t.items.forEach((q,n)=>{const c=el(`<div class="q" data-q="${esc(q.id)}"><div class="tag">${n+1}　${esc(q.subject)}</div><p class="prompt">${ruby(q.prompt)}</p>${fmt(q).html(q,t.ans[q.id])}<label class="inline" style="margin-top:8px"><input type="checkbox" ${t.hold.includes(q.id)?'checked':''}> ほりゅう（あとで考える）</label></div>`)
  fmt(q).bind(c,q,(g,b)=>{if(g===undefined)delete t.ans[q.id];else t.ans[q.id]=g;fmt(q).pick(c,b);Store.save('tests');stat()},true,t.ans[q.id])
  const mh=el('<div><div class="row"></div><div class="mbox"></div></div>');c.append(mh);Memo.attach(mh.firstElementChild,mh.lastElementChild,'t:'+t.id+q.id,{subject:q.subject,prompt:q.prompt})
  $('input[type=checkbox]',c).onchange=e=>{t.hold=t.hold.filter(x=>x!==q.id);if(e.target.checked)t.hold.push(q.id);Store.save('tests');stat()};s.append(c)})
 s.append(el('<p class="say">出す前に見直そう。何を聞かれた？ 単位は合っている？</p>'));const b=el('<div class="row"><button class="main sub">答えを出す</button><button class="quit">やめる</button></div>');s.append(b);root.append(s);stat()
 const show=()=>{const left=t.limit*60-Math.floor((Date.now()-t.start)/1000);$('.timer',s).textContent=left>0?'のこり '+Math.floor(left/60)+'分'+String(left%60).padStart(2,'0')+'秒':'時間になったよ。区切りのよい所まででいいよ';if(left<=0)clearInterval(tick)};if(t.limit){show();if(t.limit*60e3>Date.now()-t.start)tick=setInterval(show,1000)}
 $('.quit',b).onclick=async()=>{if(await ask('このテストをやめる？ 答えはのこりません。','やめる','つづける')){S.tests=S.tests.filter(x=>x!==t);await Store.save('tests');go('test')}}
 $('.sub',b).onclick=async()=>{const no=t.ids.length-Object.keys(t.ans).length;if((no||t.hold.length)&&!await ask((no?'まだ答えていない問題が '+no+' 問。':'')+(t.hold.length?'ほりゅうが '+t.hold.length+' 問。':'')+'このまま出す？','出す','もどる'))return
  t.end=Date.now();t.logs=t.items.map(q=>record(q,t.ans[q.id]??null,fmt(q).ok(q,t.ans[q.id]),'test',{test:t.id}).id);const rw=Game.test(t);t.score=t.items.filter(q=>fmt(q).ok(q,t.ans[q.id])).length;await Store.save('tests','log');go('test',t.id);scrollTo(0,0);FX.show(rw?.exp?{...rw,news:[{t:'＋'+rw.exp+' けいけんち',d:'さいごまでちょうせんしたね。点数とは関係ないよ。'},...rw.news]}:rw)}}
function testResult(t){const s=el(`<section><div class="tag">${jd(t.date)}　${esc(t.subject)}</div><h2>${t.score} / ${t.ids.length} 問正解</h2><p>まちがいは、つぎの作戦のヒント。まよった所をえらんでおくと、あした、べつの問題でためせるよ。</p>${t.items.map((q,i)=>{const a=t.ans[q.id],ok=fmt(q).ok(q,a),l=S.log.find(x=>x.id===t.logs?.[i]);return`<div class="q"><div class="tag">${i+1}　${esc(q.subject)}</div><p class="prompt">${ruby(q.prompt)}</p><p>${ok?'○ ':a===undefined?'まだ答えていなかった問題　':'自分の答え：'}${a===undefined?'':ruby(fmt(q).show(q,a))}${ok?'':'<br>正しい答え：<b>'+ruby(fmt(q).text(q))+'</b>'}</p><p class="say ${ok?'good':''}">${ruby(q.why)}</p>${!ok&&l?causeSelect(l):''}</div>`}).join('')}</section>`);bindCauses(s);return s}

// ---- 印刷（答え・名前・写真はのせない）
const phead=(t,id)=>`<div class="phead"><h1>${t}</h1><span>${esc(id)}　　　月　　　日</span></div>`,box=(t,h)=>`<div class="box" style="height:${h}mm">${t}${/しき|図|文|ことば/.test(t)?sq(h):''}</div>`
const paperMission=i=>{const w=MISSIONS[i];return phead(ruby(w.title),'ミッション '+w.id)+[['読む','read','聞かれたこと・答え',56],['ためす','try','よそうと、けっか',64],['つたえる','tell','絵やことばで',70]].map(([a,k,b,h])=>`<h2>${a}</h2><p>${ruby(w[k])}</p>${box(b,h)}`).join('')}
const paperDay=i=>{const d=DAYS[i];return phead('第'+(i+1)+'日',d.id)+d.items.map(Mat.item,Mat).filter(q=>q&&!S.off[q.id]).map((q,n)=>{const story=q.skills[0]==='文章題';return`<div class="pq"><p><b>${n+1}</b>　${ruby(q.prompt)}</p>${fmt(q).paper(q)?`<p class="ch">${fmt(q).paper(q)}</p>`:''}${story?`<div class="grid">${box('だれが・何を・どれだけ・何を聞かれた？',32)}${box('図',32)}${box('しき',18)}${box('答え（単位も）',18)}</div>`:q.skills[0]==='読解'?box('答えと、手がかりになったことば',24):q.skills[0]==='単位'?`<div class="grid">${box('しき・図',26)}${box('答え（単位も）',26)}</div>`:box('答えと、このことばを使った文',20)}</div>`}).join('')+`<h2>画面をはなれて　${ruby(d.title)}</h2><p>${ruby(d.task)}</p>${box('やってみて、分かったこと（絵でもいいよ）',44)}<p class="self">見直し　□ 聞かれたことに答えた　□ 単位を書いた　□ 理由を話した</p>`}
function setPaper(html){$('#paper').innerHTML=html}

Mod.group('today','きょう',{order:1});Mod.group('learn','まなぶ',{order:2})
Mod.view('today',viewToday,{group:'today'});Mod.view('subjects',viewSubjects,{group:'learn',t:'教科別',order:1});Mod.view('mission',viewMission,{group:'learn',t:'ミッション',order:4});Mod.view('test',viewTest,{group:'learn',t:'テスト',order:5})
