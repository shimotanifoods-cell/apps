// data/manifest.js の一覧を、順番どおりに読みこむ
'use strict'
;(()=>{const m=window.MANIFEST,list=[...m.local,...m.scripts];let n=0
 const fail=f=>{if(m.local.includes(f)||f.startsWith('data/packs/'))return;const p=document.createElement('p');p.className='banner';p.textContent='読みこめないファイルがあります（'+f+'）。通信を確かめて、開き直してください。記録は消えていません。';document.body.prepend(p)}
 list.forEach(f=>{const s=document.createElement('script');s.src=f;s.async=false;s.onerror=()=>fail(f);document.head.append(s)})})()
