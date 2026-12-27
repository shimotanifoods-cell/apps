// 教材の読み出し・検証・版の管理。画面を変えずに教材をふやせる。
'use strict'
const FORMATS={choice:true},USES={practice:'練習',day:'30日コース',test:'テスト専用'}
const plain=s=>String(s??'').replace(/\{([^{}|]+)\|[^{}|]+\}/g,'$1')
function checkItem(q,ids){
 const e=[],str=(k,max)=>{if(typeof q[k]!=='string'||!q[k].trim())e.push(k+' が空です');else if(q[k].length>max)e.push(k+' が長すぎます')}
 if(!q||typeof q!=='object')return['形が正しくありません']
 str('id',60);str('prompt',1000);str('hint',300);str('why',500)
 if(!/^[a-zA-Z0-9_-]+$/.test(q.id||''))e.push('id は半角の英数字と - _ だけです')
 if(ids.has(q.id))e.push('id「'+q.id+'」が重なっています')
 if(!SUBJECTS.includes(q.subject))e.push('教科が正しくありません')
 if(!(q.use in USES))e.push('use が正しくありません')
 if(!Number.isInteger(q.version)||q.version<1)e.push('version が正しくありません')
 if(!Array.isArray(q.skills)||!q.skills.length||q.skills.some(s=>typeof s!=='string'||!s))e.push('skills が正しくありません')
 if(!Array.isArray(q.choices)||q.choices.length<2||q.choices.length>6||q.choices.some(c=>typeof c!=='string'||!c.trim()))e.push('答えは2〜6こ必要です')
 else{if(new Set(q.choices.map(plain)).size!==q.choices.length)e.push('同じ答えがあります');if(!Number.isInteger(q.answer)||q.answer<0||q.answer>=q.choices.length)e.push('正解の番号が範囲の外です')}
 if(q.level!==undefined&&![1,2,3].includes(q.level))e.push('むずかしさは 1〜3 です')
 for(const k of['ability','format'])if(q[k]!==undefined&&(typeof q[k]!=='string'||q[k].length>20))e.push(k+' が正しくありません')
 if(q.grade!==undefined&&!(Number.isInteger(q.grade)&&q.grade>=1&&q.grade<=17))e.push('grade は 1〜17 です')
 const all=[q.prompt,q.hint,q.why,q.en,q.source,...(Array.isArray(q.choices)?q.choices:[]),...(Array.isArray(q.skills)?q.skills:[])].join(' ')
 if(/<\s*[a-z!\/]|javascript:/i.test(all))e.push('HTMLのタグは使えません')
 return e
}
const Mat={
 item(id){const c=S.custom[id];return c?c[c.length-1]:ITEMS.find(i=>i.id===id)},
 all(){const m=new Map(ITEMS.map(i=>[i.id,i]));for(const id in S.custom)m.set(id,S.custom[id].at(-1));return[...m.values()]},
 live(){return this.all().filter(i=>!S.off[i.id]&&FORMATS[i.format||'choice'])},
 remember(id,what){S.undo.push({id,what,date:today(),versions:S.custom[id]?clone(S.custom[id]):null,off:!!S.off[id]});S.undo=S.undo.slice(-30)},
 put(q){this.remember(q.id,this.item(q.id)?'直した':'追加した');const old=this.item(q.id);q.version=old?old.version+1:1;(S.custom[q.id]??=[]).push(q);return Store.save('custom','undo')},
 toggle(id){this.remember(id,S.off[id]?'使うにした':'休みにした');if(S.off[id])delete S.off[id];else S.off[id]=true;return Store.save('off','undo')},
 base:id=>ITEMS.some(i=>i.id===id),
 // 自分で足した問題は消す。もとからある問題は、直した分だけを取り消す。学習の記録は残る
 remove(id){this.remember(id,this.base(id)?'もとに戻した':'消した');delete S.custom[id];if(!this.base(id))delete S.off[id];return Store.save('custom','off','undo')},
 undo(){const u=S.undo.pop();if(!u)return;if(u.versions)S.custom[u.id]=u.versions;else delete S.custom[u.id];if(u.off)S.off[u.id]=true;else delete S.off[u.id];Store.save('custom','off','undo');return u},
 lastSeen(id){let d='';for(const l of S.log)if(l.qid===id&&l.date>d)d=l.date;return d},
 // まちがえた問題と同じ力の「べつの問題」。まだ見ていないものを先に。
 another(r){const used=new Set(S.reviews.map(x=>x.qid).filter(Boolean));const c=this.live().filter(i=>i.use!=='test'&&i.id!==r.from&&i.subject===r.subject&&i.skills.includes(r.skill))
  const g=this.item(r.from)?.grade||3,lv=Adapt.target(r.subject,r.skill,g),key=i=>[(i.grade||3)===g?0:1,this.lastSeen(i.id),used.has(i.id)?1:0,Math.round(Math.abs((i.level||1)-lv)),i.use==='day'?1:0,i.use==='day'?String(99-(+i.id.slice(1,3)||0)).padStart(2,'0'):i.id].join('|');return c.sort((a,b)=>key(a)<key(b)?-1:1)[0]}
}
