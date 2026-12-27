// 保存（IndexedDB）。1項目=1キー。ほかのタブで変わったら読み直す。
'use strict'
const APP_ID='manabi-note',SCHEMA=1
const DEFAULTS={settings:{name:'',ruby:true,wide:false,grade:3,style:'rpg',sound:true,voice:false,motion:true,course:15},log:[],reviews:[],tests:[],days:{},notes:{},goals:[],plans:[],events:[],custom:{},off:{},undo:[],books:[],ability:[],game:{},world:{},interest:[],dreams:[],can:[],steplog:[],measure:[]}
const clone=o=>JSON.parse(JSON.stringify(o))
let S=clone(DEFAULTS)
const Store={
 db:null,ok:true,pending:Promise.resolve(),onError:()=>{},onReload:()=>{},stale:false,
 fail(e){this.ok=false;console.warn('save failed',e&&e.message);this.onError()},
 async open(){
  try{this.db=await new Promise((ok,ng)=>{const r=indexedDB.open(APP_ID,1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>ok(r.result);r.onerror=()=>ng(r.error);r.onblocked=()=>ng(Error('blocked'))});await this.load();await this.keepOld()}
  catch(e){this.fail(e)}
  try{this.ch=new BroadcastChannel(APP_ID);this.ch.onmessage=()=>{this.stale=true};const re=async()=>{if(this.stale&&!document.hidden){this.stale=false;try{await this.load();this.onReload()}catch{}}};addEventListener('focus',re);document.addEventListener('visibilitychange',re)}catch{}
 },
 load(){return new Promise((ok,ng)=>{const t=this.db.transaction('kv'),o=t.objectStore('kv'),next=clone(DEFAULTS);for(const k in DEFAULTS){const r=o.get(k);r.onsuccess=()=>{if(r.result!==undefined)next[k]=k==='settings'?{...DEFAULTS.settings,...r.result}:r.result}}t.oncomplete=()=>{S=next;ok()};t.onerror=()=>ng(t.error)})},
 // 0.4へ上げる前の記録を、一度だけ控えとして残す
 keepOld(){return new Promise(ok=>{const t=this.db.transaction('kv','readwrite'),o=t.objectStore('kv'),r=o.get('before-0.4');r.onsuccess=()=>{if(r.result===undefined&&!S.game.v)o.put({date:today(),data:S.log.length||Object.keys(S.days).length||Object.keys(S.notes).length?clone(S):null},'before-0.4')};t.oncomplete=t.onerror=t.onabort=()=>ok()})},
 raw(k){return new Promise((ok,ng)=>{const r=this.db.transaction('kv').objectStore('kv').get(k);r.onsuccess=()=>ok(r.result);r.onerror=()=>ng(r.error)})},
 drop(k){return new Promise((ok,ng)=>{const t=this.db.transaction('kv','readwrite');t.objectStore('kv').put({date:today(),data:null},k);t.oncomplete=ok;t.onerror=()=>ng(t.error)})},
 save(...keys){
  const data=keys.map(k=>[k,clone(S[k])])
  return this.pending=this.pending.then(()=>new Promise((ok,ng)=>{if(!this.db)return ng(Error('no db'));const t=this.db.transaction('kv','readwrite');data.forEach(([k,v])=>t.objectStore('kv').put(v,k));t.oncomplete=ok;t.onerror=t.onabort=()=>ng(t.error)})).then(()=>{if(!this.ok){this.ok=true;this.onError()}try{this.ch?.postMessage(1)}catch{};return true}).catch(e=>{this.fail(e);return false})
 },
 saveAll(){return this.save(...Object.keys(DEFAULTS))},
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
 for(const k in DEFAULTS){const v=o.data?.[k];if(v===undefined)continue;if(typeof v!=='object'||v===null||Array.isArray(v)!==Array.isArray(DEFAULTS[k]))return '記録ファイルの「'+k+'」がこわれています。'
  if(Array.isArray(v)&&v.some(x=>!x||typeof x!=='object'))return '記録ファイルの「'+k+'」がこわれています。'}
 for(const id in o.data?.custom||{}){if(!Array.isArray(o.data.custom[id])||!o.data.custom[id].length)return '教材「'+id+'」がこわれています。';for(const v of o.data.custom[id]){const e=checkItem(v,new Set());if(e.length)return '教材「'+id+'」：'+e[0]}}
 for(const l of o.data?.log||[])if(typeof l.prompt!=='string'||typeof l.date!=='string')return '学習の記録がこわれています。'
 for(const t of o.data?.tests||[])if(!Array.isArray(t.ids)||!t.ans||!Array.isArray(t.hold))return 'テストの記録がこわれています。'
 return ''
}
