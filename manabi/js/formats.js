// 出題の形式。1つ足す時は、ここに同じ形で加えるだけでよい（出題・テスト・記録・印刷が共通で使う）
//  check:教材の検証 / html:答えるらん / bind:答えた時に give(答え,押した物) を呼ぶ / ok:正誤 / text:正解の文 / show:答えの文 / paper:印刷の答えの候補
'use strict'
const numOf=v=>{const s=String(v??'').normalize('NFKC').replace(/[,\s]/g,'').replace(/^[−ー–]/,'-');return/^-?\d+(\.\d+)?$/.test(s)?+s:null}
const FORMATS={
 choice:{name:'えらぶ',
  check:q=>{const e=[];if(!Array.isArray(q.choices)||q.choices.length<2||q.choices.length>6||q.choices.some(c=>typeof c!=='string'||!c.trim()))e.push('答えは2〜6こ必要です');else{if(new Set(q.choices.map(plain)).size!==q.choices.length)e.push('同じ答えがあります');if(!Number.isInteger(q.answer)||q.answer<0||q.answer>=q.choices.length)e.push('正解の番号が範囲の外です')}return e},
  html:(q,g)=>`<div class="choices">${q.choices.map((t,i)=>`<button data-i="${i}" aria-pressed="${g===i}" class="${g===i?'pick':''}">${ruby(t)}</button>`).join('')}</div>`,
  bind:(c,q,give)=>$$('.choices button',c).forEach(b=>b.onclick=()=>give(+b.dataset.i,b)),
  mark:(c,b,ok)=>{b.classList.add(ok?'right':'wrong');if(ok)$$('.choices button',c).forEach(x=>x.disabled=true);else b.disabled=true},
  pick:(c,b)=>$$('.choices button',c).forEach(x=>{x.classList.toggle('pick',x===b);x.setAttribute('aria-pressed',x===b)}),
  ok:(q,g)=>g===q.answer,text:q=>q.choices[q.answer],show:(q,g)=>q.choices[g]??'',paper:q=>q.subject==='算数'?'':q.choices.map((c,i)=>'アイウエオカ'[i]+'　'+ruby(c)).join('<br>')},
 number:{name:'数字で答える',
  check:q=>[...(typeof q.num!=='number'||!Number.isFinite(q.num)?['正解の数が必要です']:[]),...(q.unit!==undefined&&(typeof q.unit!=='string'||q.unit.length>8)?['単位が長すぎます']:[])],
  html:(q,g)=>`<div class="row alt"><input class="num" inputmode="decimal" autocomplete="off" aria-label="答え" value="${esc(g??'')}"> <b>${esc(q.unit||'')}</b><button class="main gv">決める</button></div>`,
  bind:(c,q,give,live)=>{const i=$('.num',c),b=$('.gv',c),f=()=>{if(numOf(i.value)===null)return tell('数字で書こう。');give(i.value.trim(),b)};if(live){b.hidden=true;i.oninput=()=>give(numOf(i.value)===null?undefined:i.value.trim(),b)}else{b.onclick=f;i.onkeydown=e=>{if(e.key==='Enter')f()}}},
  mark:(c,b,ok)=>{const i=$('.num',c);i.classList.toggle('okn',ok);if(ok)i.disabled=b.disabled=true;else i.select()},pick(){},
  ok:(q,g)=>{const v=numOf(g);return v!==null&&Math.abs(v-q.num)<1e-9},text:q=>q.num+(q.unit||''),show:(q,g)=>g===undefined||g===null?'':g+(q.unit||''),paper:()=>''},
 order:{name:'ならべかえ',
  check:q=>{const n=q.choices?.length;return!Array.isArray(q.choices)||n<3||n>6||q.choices.some(c=>typeof c!=='string'||!c.trim())||new Set(q.choices).size!==n?['ならべる物は3〜6こ、べつべつの言葉にしてください']:!Array.isArray(q.order)||q.order.length!==n||[...q.order].sort().some((x,i)=>x!==i)?['正しい順番が正しくありません']:[]},
  html:(q,g)=>`<div class="alt ord"><ol class="to"></ol><div class="from">${q.choices.map((t,i)=>`<button data-o="${i}">${ruby(t)}</button>`).join('')}</div><div class="row"><button class="small bk2">一つもどす</button><button class="main gv">決める</button></div></div>`,
  bind:(c,q,give,live,g)=>{let a=Array.isArray(g)?[...g]:[];const dr=()=>{$('.to',c).innerHTML=a.map(i=>`<li>${ruby(q.choices[i])}</li>`).join('')||'<li class="mute">下から、じゅんにえらぼう</li>';$$('[data-o]',c).forEach(b=>b.disabled=a.includes(+b.dataset.o));$('.gv',c).disabled=a.length<q.choices.length;$('.bk2',c).disabled=!a.length;if(live)give(a.length===q.choices.length?[...a]:undefined,$('.gv',c))};c._reset=()=>{a=[];dr()};if(live)$('.gv',c).hidden=true;$$('[data-o]',c).forEach(b=>b.onclick=()=>{a.push(+b.dataset.o);dr()});$('.bk2',c).onclick=()=>{a.pop();dr()};$('.gv',c).onclick=()=>give([...a],$('.gv',c));const l=live;live=false;dr();live=l},
  mark:(c,b,ok)=>{if(ok)$$('.ord button',c).forEach(x=>x.disabled=true);else c._reset()},pick(){},
  ok:(q,g)=>Array.isArray(g)&&g.length===q.order.length&&g.every((x,i)=>x===q.order[i]),text:q=>q.order.map(i=>q.choices[i]).join(' → '),show:(q,g)=>Array.isArray(g)?g.map(i=>q.choices[i]).join(' → '):'',paper:q=>q.choices.map(c=>'（　　）'+ruby(c)).join('<br>')}}
const fmt=q=>FORMATS[q.format||'choice']||FORMATS.choice
