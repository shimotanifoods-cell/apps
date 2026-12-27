// AIの差し込み口。今は接続先がなく、外へは何も送らない。設計は docs/ai-design.md
// 接続先を足す時: AI.register({id,name,tasks:['mark','hint','listen','draft'],run:async(task,payload)=>結果})
// 画面の側は AI.ask だけを使うので、AIの種類や版が変わっても直さなくてよい。
'use strict'
const AI={providers:[],register(p){this.providers.push(p)},
 active(){const c=S.settings.ai;return c?.consent&&this.providers.find(p=>p.id===c.provider)||null},
 ready(task){return!!this.active()?.tasks.includes(task)},
 async ask(task,payload){const p=this.active();if(!p||!p.tasks.includes(task))return{status:'off'};try{const r=await p.run(task,payload);if(!r||typeof r!=='object')throw Error('形がちがう');const s=(v,n)=>typeof v==='string'?v.slice(0,n):'';return{status:'ok',provider:p.id,model:s(r.model,60),readable:r.readable!==false,read:s(r.read,2000),verdict:['ok','retry','hold'].includes(r.verdict)?r.verdict:'hold',praise:s(r.praise,500),next:s(r.next,500)}}catch(e){return{status:'error'}}}}
