// 小さな部品
'use strict'
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)]
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const ruby=s=>esc(s).replace(/\{([^{}|]+)\|([^{}|]+)\}/g,'<ruby>$1<rt>$2</rt></ruby>')
const el=html=>{const t=document.createElement('template');t.innerHTML=html.trim();return t.content.firstElementChild}
const dstr=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')
const today=()=>dstr(new Date())
const plus=n=>{const d=new Date();d.setDate(d.getDate()+n);return dstr(d)}
const jd=s=>s?s.slice(0,4)+'/'+(+s.slice(5,7))+'/'+(+s.slice(8,10)):''
const uid=p=>p+'-'+Date.now().toString(36)+Math.random().toString(36).slice(2,6)
const opts=(a,v)=>a.map(x=>{const[k,t]=Array.isArray(x)?x:[x,x];return`<option value="${esc(k)}"${String(k)===String(v)?' selected':''}>${esc(t)}</option>`}).join('')
function ask(msg,yes='はい',no='やめる'){return new Promise(ok=>{const d=el(`<dialog><p>${esc(msg)}</p><div class="row"><button class="main" value="1">${esc(yes)}</button>${no?`<button value="">${esc(no)}</button>`:''}</div></dialog>`);document.body.append(d);d.onclick=e=>{if(e.target.tagName==='BUTTON')d.close(e.target.value)};d.onclose=()=>{d.remove();ok(d.returnValue==='1')};d.showModal()})}
const tell=msg=>ask(msg,'とじる','')
// data-key のついた入力らんを notes に保存する
function bindNotes(root){$$('[data-key]',root).forEach(x=>{const k=x.dataset.key;if(S.notes[k]!==undefined)x.value=S.notes[k];let t;x.addEventListener('input',()=>{S.notes[k]=x.value;clearTimeout(t);t=setTimeout(()=>Store.save('notes'),250)});x.addEventListener('change',()=>{clearTimeout(t);S.notes[k]=x.value;Store.save('notes')})})}
function speak(text,out){try{const u=new SpeechSynthesisUtterance(text);u.lang='en-US';u.rate=.8;speechSynthesis.cancel();speechSynthesis.speak(u)}catch{out.textContent='この端末では、読み上げが使えません。家の人といっしょに読もう。'}}
const photoBox=()=>`<label>写真をえらぶ（ここで見るだけ。保存も送信もしません）<input type="file" accept="image/*" class="full"></label><img class="photo" alt="えらんだ写真" hidden>`
function bindPhoto(root){const f=$('input[type=file]',root),im=$('img.photo',root);let u;f.onchange=()=>{if(u)URL.revokeObjectURL(u);u='';im.hidden=true;im.removeAttribute('src');if(f.files[0]){im.src=u=URL.createObjectURL(f.files[0]);im.hidden=false}}}
function download(name,text){const f=new File([text],name,{type:name.endsWith('.csv')?'text/csv':'application/json'});if(isIOS()&&navigator.canShare?.({files:[f]})){navigator.share({files:[f]}).catch(e=>{if(e.name!=='AbortError')save()});return}save();function save(){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:'application/json'}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}}
const isIOS=()=>/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.maxTouchPoints>1&&/Mac/.test(navigator.userAgent)
