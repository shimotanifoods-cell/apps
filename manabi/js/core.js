// 土台。教材パック・学年・画面の登録所。ここは教材の中身を知らない。
'use strict'
const GRADES=[[1,'小1'],[2,'小2'],[3,'小3'],[4,'小4'],[5,'小5'],[6,'小6'],[7,'中1'],[8,'中2'],[9,'中3'],[10,'高1'],[11,'高2'],[12,'高3'],[13,'大学1'],[14,'大学2'],[15,'大学3'],[16,'大学4'],[17,'社会人']]
const gradeName=g=>GRADES.find(x=>x[0]===+g)?.[1]||'学年なし'
const ITEMS=[],STEPS=[],MEASURE=[],MISSIONS=[],COURSES=[],SUBJECTS=[]
let DAYS=[] // 今えらんでいるコースの日
// 教材パック。1ファイル=1パックで、学年や教科をいくつでも足せる
const PACKS={list:[],errors:[],
 add(p){try{const bad=!/^[a-z0-9-]+$/.test(p?.id||'')?'idが正しくありません':this.list.some(x=>x.id===p.id)?'同じidのパックがあります':!/^\d+\.\d+\.\d+$/.test(p.version||'')?'versionが正しくありません':(p.items||[]).some(i=>ITEMS.some(j=>j.id===i.id))?'問題のidがほかのパックと重なっています':'';if(bad)throw Error(bad)
   const g=x=>({grade:p.grade,...x,pack:p.id});this.list.push({id:p.id,name:p.name,version:p.version,grade:p.grade,count:(p.items||[]).length});(p.subjects||[]).forEach(addSubject);ITEMS.push(...(p.items||[]).map(g));STEPS.push(...(p.steps||[]).map(g));MEASURE.push(...(p.measure||[]).map(g));MISSIONS.push(...(p.missions||[]).map(g));for(const x of p.courses||[]){const b=x.extend&&COURSES.find(c=>c.id===x.extend);if(b){b.days.push(...x.days);b.name=x.name||b.name}else if(!x.extend)COURSES.push(g({...x,days:[...x.days]}))}}
  catch(e){this.errors.push((p?.name||p?.id||'教材')+'：'+e.message)}},
 useCourse(id){const c=COURSES.find(x=>x.id===id)||COURSES.filter(x=>x.grade<=S.settings.grade).at(-1)||COURSES[0];DAYS=c?.days||[];return c}}
const addSubject=s=>{if(typeof s==='string'&&s.trim()&&s.length<=12&&!SUBJECTS.includes(s))SUBJECTS.push(s)}
const allDays=()=>COURSES.flatMap(c=>c.days)
// 学ぶ学年。今の学年とは別にえらべる（先取り・復習）。教材がなければ、近い下の学年を出す
const Study={
 has:g=>[ITEMS,STEPS,MEASURE,MISSIONS].some(a=>a.some(i=>(i.grade||3)===g))||Object.values(S.custom).some(v=>(v.at(-1).grade||3)===g),
 list(){return GRADES.map(g=>g[0]).filter(g=>this.has(g))},
 grade(){const w=S.settings.study||S.settings.grade,l=this.list();return l.includes(w)?w:l.filter(g=>g<=w).at(-1)??l[0]??3},
 in(x){return(x.grade||3)===this.grade()},
 bar(root,again){const l=this.list(),g=this.grade(),me=S.settings.grade;if(l.length<2&&g===me)return;const b=el(`<div class="row study"><label class="inline">学ぶ学年 <select>${l.map(x=>`<option value="${x}" ${x===g?'selected':''}>${gradeName(x)}${x===me?'（今の学年）':x>me?'（先どり）':'（ふく習）'}</option>`).join('')}</select></label>${this.has(me)?'':`<span class="mute">${gradeName(me)}の教材は、まだ入っていません。</span>`}</div>`);$('select',b).onchange=async e=>{S.settings.study=+e.target.value;await Store.save('settings');again()};root.append(b)}}
// 画面の登録所。機能ごとのファイルが自分で名のる。1つがこわれても、ほかは動く
const Mod={views:{},groups:[],tabs:[],
 group(id,t,o={}){this.groups.push({id,t,order:99,...o})},
 view(id,fn,o={}){this.views[id]={id,fn,order:99,...o}},
 tab(id,t,fn,order=99){this.tabs.push({id,t,fn,order})},
 nav(game){return this.groups.filter(g=>!g.game||game).sort((a,b)=>a.order-b.order).map(g=>({...g,v:Object.values(this.views).filter(v=>v.group===g.id).sort((a,b)=>a.order-b.order)})).filter(g=>g.v.length)},
 run(fn,root,arg,name){try{fn(root,arg)}catch(e){console.warn('view failed',name,e);root.append(el('<section><h2>この画面は、今開けません</h2><p>ほかの画面は使えます。記録は消えていません。おうちの人に知らせてね。</p></section>'))}}}
