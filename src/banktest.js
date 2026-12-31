const fs=require('fs');const s=fs.readFileSync('smoke.js','utf8');const head=s.split('eval(src+`')[0];
eval(head+`
const store={};global.localStorage={getItem:k=>store[k]??null,setItem:(k,v)=>store[k]=v};
const log=[];global.fetch=async(u,o)=>{if(!u.includes('/bank/'))return{ok:false,status:404};const d=JSON.parse(o.body),op=u.split('/').pop();log.push(op);return{ok:true,json:async()=>op==='register'?{card:d.card}:op==='pay'?(d.card.startsWith('9')?{error:'unknown'}:{ok:true,name:'r'}):op==='inbox'?{items:[{id:'q1',c:50,from:'r'}]}:{ok:true}}};
eval(src+';start({});(async()=>{const w=()=>new Promise(r=>process.nextTick(()=>setImmediate(r)));st.mbank=true;st.card="6037000000000001";st.coins=1000;await transfer("6037111122223333",130);console.log("sent",st.coins);await transfer("9999111122223333",100);console.log("rejected",st.coins);await bankSync();await bankSync();console.log("received once",st.coins,log.join())})()')`)
