// 保存（IndexedDB）。1項目=1キー。学習の記録(log)だけは月ごとに分け、何年分でも軽く保存する。
'use strict'
const APP_ID='manabi-note',SCHEMA=2
const DEFAULTS={settings:{name:'',ruby:true,wide:false,grade:3,study:0,courseId:'',subjects:[],style:'rpg',sound:true,voice:false,read:true,vrate:'normal',vname:'',tate:false,oralBig:false,motion:true,course:15,adapt:'auto',ai:{provider:'',consent:''}},log:[],reviews:[],tests:[],days:{},notes:{},goals:[],plans:[],events:[],custom:{},off:{},undo:[],books:[],ability:[],game:{},world:{},interest:[],dreams:[],can:[],steplog:[],measure:[],sources:[],memo:{},profile:{grades:[]},meta:{}}
const clone=o=>JSON.parse(JSON.stringify(o))
// 記録の形を変える時は、ここに足す。前の形の記録（端末内・書き出したファイル）は必ずここを通る
const MIGRATIONS=[
 {to:2,up(d){ // 使っている本 → 素材。学年の歩みを作る
  const have=new Set((d.sources||[]).map(s=>s.id));d.sources=[...(d.sources||[]),...(d.books||[]).filter(b=>b&&b.id&&!have.has(b.id)).map(b=>({id:b.id,type:'book',title:b.title||'',edition:b.edition||'',unit:b.unit||'',page:b.page||'',level:b.level||'まだ見ていない',grade:d.settings?.grade||3,rights:'home',text:'',date:''}))]
  if(!d.profile?.grades?.length)d.profile={grades:[{grade:d.settings?.grade||3,date:(d.log||[])[0]?.date||''}]}}}]
function upgrade(d,from){for(const m of MIGRATIONS)if(from<m.to)m.up(d);return d}
let S=clone(DEFAULTS)
const LOGS=()=>IDBKeyRange.bound('log:','log:\uffff')
const Store={
 db:null,ok:true,pending:Promise.resolve(),onError:()=>{},onReload:()=>{},stale:false,dirty:new Set(),
 fail(e){this.ok=false;console.warn('save failed',e&&e.message);this.onError()},
 async open(){
  try{this.db=await new Promise((ok,ng)=>{const r=indexedDB.open(APP_ID,1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>ok(r.result);r.onerror=()=>ng(r.error);r.onblocked=()=>ng(Error('blocked'))});await this.load();await this.prepare()}
  catch(e){this.fail(e);upgrade(S,1)}
  try{this.ch=new BroadcastChannel(APP_ID);this.ch.onmessage=()=>{this.stale=true};const re=async()=>{if(this.stale&&!document.hidden){this.stale=false;try{await this.load();this.onReload()}catch{}}};addEventListener('focus',re);document.addEventListener('visibilitychange',re)}catch{}
 },
 load(){return new Promise((ok,ng)=>{const t=this.db.transaction('kv'),o=t.objectStore('kv'),next=clone(DEFAULTS);let old,parts=[];this.oldLog=false
  for(const k in DEFAULTS){const r=o.get(k);r.onsuccess=()=>{if(r.result===undefined)return;if(k==='log'){old=r.result;this.oldLog=true}else next[k]=k==='settings'?{...DEFAULTS.settings,...r.result}:r.result}}
  const g=o.getAll(LOGS());g.onsuccess=()=>parts=g.result;t.oncomplete=()=>{next.log=[...(old||[]),...parts.flat()];S=next;ok()};t.onerror=()=>ng(t.error)})},
 // 版が変わっていたら、控えを取ってから新しい形にする
 async prepare(){
  const m=S.meta,now=MANIFEST.app,used=S.log.length||Object.keys(S.days).length||Object.keys(S.notes).length||S.game?.made,packs=Object.fromEntries(PACKS.list.map(p=>[p.id,p.version]))
  try{const o=await this.raw('before-0.4');if(o?.data){await Backup.put(o.data,{date:o.date,app:'0.3.1',schema:1,reason:'v0.4に更新する前',id:'before-0.4'});await this.drop('before-0.4')}}catch{}
  if(m.app===now&&m.schema===SCHEMA&&JSON.stringify(m.packs)===JSON.stringify(packs))return
  if(used&&(m.app!==now||m.schema!==SCHEMA)){const from=m.app||(S.game?.v?'0.4.0':'0.3.1');await Backup.put(S,{app:from,schema:m.schema||1,reason:`v${from} から v${now} に更新する前`})}
  upgrade(S,m.schema||1);S.meta={...m,app:now,schema:SCHEMA,packs,history:[...(m.history||[]),{date:today(),app:now,packs}].slice(-50)};await this.saveAll()
 },
 raw(k){return new Promise((ok,ng)=>{const r=this.db.transaction('kv').objectStore('kv').get(k);r.onsuccess=()=>ok(r.result);r.onerror=()=>ng(r.error)})},
 drop(k){return new Promise((ok,ng)=>{const t=this.db.transaction('kv','readwrite');t.objectStore('kv').put({date:today(),data:null},k);t.oncomplete=ok;t.onerror=()=>ng(t.error)})},
 months(only){const m={};for(const l of S.log){const k=String(l.date||'').slice(0,7);if(!only||only.has(k))(m[k]??=[]).push(l)}return m},
 // 直した記録が今月より前なら、touch してから save('log')
 touch(l){this.dirty.add(String(l.date||'').slice(0,7))},
 save(...keys){
  const all=keys.includes('*'),ks=(all?Object.keys(DEFAULTS):keys).filter(k=>k!=='log'),data=ks.map(k=>[k,clone(S[k])]);let logs
  if(all||keys.includes('log')){this.dirty.add(today().slice(0,7));logs=clone(this.months(all?null:this.dirty));this.dirty.clear()}
  return this.pending=this.pending.then(()=>new Promise((ok,ng)=>{if(!this.db)return ng(Error('no db'));const t=this.db.transaction('kv','readwrite'),o=t.objectStore('kv');if(all){o.delete('log');o.delete(LOGS())}data.forEach(([k,v])=>o.put(v,k));for(const k in logs||{})o.put(logs[k],'log:'+k);t.oncomplete=ok;t.onerror=t.onabort=()=>ng(t.error)})).then(()=>{if(!this.ok){this.ok=true;this.onError()}try{this.ch?.postMessage(1)}catch{};return true}).catch(e=>{Object.keys(logs||{}).forEach(k=>this.dirty.add(k));this.fail(e);return false})
 },
 saveAll(){return this.save('*')},
 // v0.2（localStorage の study1_）の記録を一度だけ引き継ぐ。元の記録は消さない。
 async migrate(){
  if(S.notes._migrated)return
  let n=0
  try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(!k.startsWith('study1_'))continue;const v=localStorage.getItem(k),key=k.slice(7);n++
   if(key.startsWith('test'))(S.notes._oldTests??=[]).push(key.slice(4)+'　'+v);else if(!(key in S.notes))S.notes[key]=v}}catch{return}
  S.notes._migrated=String(n);if(n)await this.save('notes')
 }
}
// 書き出したファイルの形をたしかめる。だめなら理由を返す。
function checkBackup(o){
 if(!o||o.app!==APP_ID)return 'このアプリの記録ファイルではありません。'
 if(o.schema>SCHEMA)return 'より新しい版の記録ファイルです。アプリを新しくしてください。'
 if(!o.data||typeof o.data!=='object')return '記録が入っていません。'
 for(const k in DEFAULTS){const v=o.data[k];if(v===undefined)continue;if(typeof v!=='object'||v===null||Array.isArray(v)!==Array.isArray(DEFAULTS[k]))return '記録ファイルの「'+k+'」がこわれています。'
  if(Array.isArray(v)&&v.some(x=>!x||typeof x!=='object'))return '記録ファイルの「'+k+'」がこわれています。'}
 ;(o.data.settings?.subjects||[]).forEach?.(addSubject)
 for(const id in o.data.custom||{}){if(!Array.isArray(o.data.custom[id])||!o.data.custom[id].length)return '教材「'+id+'」がこわれています。';for(const v of o.data.custom[id]){const e=checkItem(v,new Set());if(e.length)return '教材「'+id+'」：'+e[0]}}
 for(const l of o.data.log||[])if(typeof l.prompt!=='string'||!/^\d{4}-\d\d-\d\d$/.test(l.date))return '学習の記録がこわれています。'
 for(const t of o.data.tests||[])if(!Array.isArray(t.ids)||!t.ans||!Array.isArray(t.hold))return 'テストの記録がこわれています。'
 return ''
}
// 記録を入れかえる。前の形なら新しい形に直し、今の記録は控えに残す
async function applyData(data,schema,why){await Backup.put(S,{app:MANIFEST.app,schema:SCHEMA,reason:why}).catch(()=>{});const keep=S.game,meta=S.meta,d=upgrade(clone(data),schema||1);S={...clone(DEFAULTS),...Object.fromEntries(Object.keys(DEFAULTS).filter(k=>k in d).map(k=>[k,d[k]]))};S.settings={...DEFAULTS.settings,...S.settings};if(!S.game?.v)S.game=clone(keep);S.meta=clone(meta);S.meta.schema=SCHEMA;begin();return Store.saveAll()}
// 記録を読んだあとの共通の準備
function begin(){(Array.isArray(S.settings.subjects)?S.settings.subjects:[]).forEach(addSubject);PACKS.useCourse(S.settings.courseId);if(!Array.isArray(S.profile?.grades))S.profile={grades:[]};if(!S.profile.grades.length)S.profile.grades.push({grade:S.settings.grade,date:today()});Game.norm();look()}
