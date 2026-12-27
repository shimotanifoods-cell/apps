// 控え（自動・手動）。本体の記録とは別の保管場所に、新しい方から6つ残す
'use strict'
const Backup={db:null,KEEP:6,
 open(){return this.db?Promise.resolve(this.db):new Promise((ok,ng)=>{const r=indexedDB.open('manabi-backup',1);r.onupgradeneeded=()=>r.result.createObjectStore('snaps',{keyPath:'id'});r.onsuccess=()=>ok(this.db=r.result);r.onerror=()=>ng(r.error)})},
 async tx(mode,f){const d=await this.open();return new Promise((ok,ng)=>{const t=d.transaction('snaps',mode),r=f(t.objectStore('snaps'));t.oncomplete=()=>ok(r?.result);t.onerror=t.onabort=()=>ng(t.error)})},
 async all(){return(await this.tx('readonly',s=>s.getAll())).sort((a,b)=>b.time-a.time)},
 async put(data,o){await this.tx('readwrite',s=>s.put({id:uid('snap'),date:today(),time:o.id?0:Date.now(),...o,data:clone(data)}));for(const x of(await this.all()).slice(this.KEEP))await this.tx('readwrite',s=>s.delete(x.id))},
 clear(){return this.tx('readwrite',s=>s.clear())}}
