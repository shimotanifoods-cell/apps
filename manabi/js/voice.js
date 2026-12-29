// 声：読み上げ（端末に入っている声だけを使う。外部へ送らない）と、録音
'use strict'
const Voice={run:0,btn:null,keep:[],
 has:()=>'speechSynthesis' in window&&typeof SpeechSynthesisUtterance==='function',
 list(l){try{const a=speechSynthesis.getVoices().filter(v=>v.lang.replace('_','-').toLowerCase().startsWith(l)),k=a.filter(v=>v.localService!==false);return k.length?k:[]}catch{return[]}},
 pick(l){const a=this.list(l),w=S.settings.vname;return(l==='ja'&&a.find(v=>v.voiceURI===w))||a.find(v=>/premium|enhanced|プレミアム|拡張/i.test(v.name+v.voiceURI))||a.find(v=>/kyoko|nanami|haruka|ayumi|samantha|aria|zira/i.test(v.name))||a[0]},
 // 通信を使う声しかない端末では、読み上げない（文を外へ送らないため）
 remoteOnly(l){try{const a=speechSynthesis.getVoices().filter(v=>v.lang.replace('_','-').toLowerCase().startsWith(l));return a.length>0&&a.every(v=>v.localService===false)}catch{return false}},
 // ふりがなの読みを優先し、記号や単位を、声にした時の言い方へかえる
 kana(s){return String(s??'').replace(/\{([^{}|]+)\|([^{}|]+)\}/g,'$2').replace(/(\d)\s*(cm²|m²|km²|cm³|m³|cm|mm|km|kg|mg|mL|dL|m|g|L|t)(?![A-Za-z])/g,(_,n,u)=>n+({'cm²':'平方センチメートル','m²':'平方メートル','km²':'平方キロメートル','cm³':'立方センチメートル','m³':'立方メートル',cm:'センチメートル',mm:'ミリメートル',km:'キロメートル',kg:'キログラム',mg:'ミリグラム',mL:'ミリリットル',dL:'デシリットル',m:'メートル',g:'グラム',L:'リットル',t:'トン'})[u]).replace(/(\d+)\s*[\/／]\s*(\d+)/g,'$2分の$1').replace(/×/g,'かける').replace(/÷/g,'わる').replace(/[＋+]/g,'たす').replace(/[−－]/g,'ひく').replace(/[＝=]/g,'は、').replace(/（\s*[　 ]*\s*）/g,'、なになに、').replace(/[□◯]/g,'しかく').replace(/[○]/g,'').replace(/[「」『』（）\[\]]/g,'、').replace(/→/g,'、').replace(/、+/g,'、').replace(/^、/,'')},
 parts(text,lang){if(lang==='en')return[{t:text,l:'en'}];const o=[];for(const s of this.kana(text).split(/(?<=[。！？!?\n])/)){for(const x of s.split(/([A-Za-z][A-Za-z ,.'’!?-]{2,})/)){if(!/[\p{L}\p{N}]/u.test(x))continue;o.push({t:x.trim(),l:/^[A-Za-z][A-Za-z ,.'’!?-]+$/.test(x)?'en':'ja'})}}return o},
 rate(l){return({slow:.7,normal:.92,fast:1.12}[S.settings.vrate]||.92)*(l==='en'?.88:1)},
 stop(){this.run++;clearTimeout(this.t);try{if(speechSynthesis.speaking||speechSynthesis.pending){speechSynthesis.cancel();this.cut=Date.now()}}catch{}this.keep=[];const b=this.btn;this.btn=null;if(b){b.classList.remove('on');b.setAttribute('aria-pressed','false');const t=$('span',b);if(t)t.textContent=b.dataset.l}this.done?.(false);this.done=null},
 // parts=[{t,l,…}] を順に読む。終わりまで読めたら true
 play(parts,{on,rate}={}){this.stop();if(!this.has()||!parts.length)return Promise.resolve(false);if(this.remoteOnly(parts[0].l)){FX.show({news:[{t:'声が入っていません',d:'この端末には、中だけで使える読み上げの声がないようです。家の人といっしょに読もう。'}]});return Promise.resolve(false)}
  const r=++this.run;return new Promise(ok=>{this.done=ok;const fin=v=>{if(r===this.run){this.done=null;ok(v)}},one=i=>{if(r!==this.run)return;if(i>=parts.length)return fin(true);const p=parts[i],u=new SpeechSynthesisUtterance(p.t),v=this.pick(p.l);u.lang=p.l==='en'?'en-US':'ja-JP';if(v){u.voice=v;u.lang=v.lang}u.rate=(rate||1)*this.rate(p.l);this.keep=[u];let ended=false;const next=()=>{if(ended||r!==this.run)return;ended=true;clearTimeout(this.t);one(i+1)};u.onstart=()=>{if(r===this.run)clearTimeout(this.t)};u.onend=next;u.onerror=e=>{if(ended||r!==this.run)return;ended=true;clearTimeout(this.t);this.fail(r,fin)};on?.(p,i);clearTimeout(this.t);this.t=setTimeout(()=>{if(!ended&&r===this.run&&!speechSynthesis.speaking){ended=true;this.fail(r,fin)}},5000);speechSynthesis.speak(u)}
   // 止めた直後に話すと、声が出ない端末があるため、少しだけ待つ
   if(Date.now()-(this.cut||0)<80)this.t=setTimeout(()=>one(0),90);else one(0)})},
 fail(r,fin){if(r!==this.run)return;fin(false);this.stop();FX.show({news:[{t:'声が出ませんでした',d:'もう一度おすか、音の大きさを見てください。'}]})},
 // 「聞く」ボタン。もう一度おすと止まる
 icon:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l6-5v16l-6-5H4z" fill="currentColor"/><path class="w1" d="M17 9q2 3 0 6M19.500 6.500q4 5.500 0 11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
 html:(label='聞く',cls='')=>`<button type="button" class="small vb ${cls}" data-l="${esc(label)}" aria-pressed="false">${Voice.icon}<span>${esc(label)}</span></button>`,
 bind(b,get){if(b)b.onclick=async()=>{if(this.btn===b)return this.stop();const x=get();this.stop();const p=this.play(Array.isArray(x)?x:this.parts(x));this.btn=b;b.classList.add('on');b.setAttribute('aria-pressed','true');$('span',b).textContent='止める';await p;if(this.btn===b){this.btn=null;b.classList.remove('on');b.setAttribute('aria-pressed','false');$('span',b).textContent=b.dataset.l}}},
 add(box,text,label='聞く'){if(S.settings.read===false||!this.has())return;const b=el(this.html(label));this.bind(b,typeof text==='function'?text:()=>text);box.append(b);return b}}
function speakJa(text){Voice.play(Voice.parts(text))}
function speak(text){Voice.play(Voice.parts(text,'en'))}
document.addEventListener('visibilitychange',()=>{if(document.hidden){Voice.stop();Rec.now?.stop()}});addEventListener('pagehide',()=>{try{speechSynthesis.cancel()}catch{}})
try{speechSynthesis.getVoices()}catch{}
// 録音。音は端末の外へ出さない
const Rec={now:null,can:()=>!!navigator.mediaDevices?.getUserMedia&&typeof MediaRecorder==='function',
 async start({max=180,tick}={}){Voice.stop();const st=await navigator.mediaDevices.getUserMedia({audio:true}),ch=[],m=new MediaRecorder(st),t0=Date.now();let tm;const done=new Promise(ok=>{m.ondataavailable=e=>{if(e.data.size)ch.push(e.data)};m.onstop=()=>{clearInterval(tm);st.getTracks().forEach(t=>t.stop());this.now=null;ok({blob:new Blob(ch,{type:m.mimeType||'audio/mp4'}),sec:Math.round((Date.now()-t0)/1000)})}}),stop=()=>{if(m.state==='recording')m.stop()};m.start();tm=setInterval(()=>{const s=Math.floor((Date.now()-t0)/1000);tick?.(s);if(s>=max)stop()},400);return this.now={done,stop}}}
