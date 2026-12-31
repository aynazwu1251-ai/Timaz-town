const fs=require('fs');let s=fs.readFileSync('smoke.js','utf8');const head=s.split('eval(src+`')[0];
eval(head+`
const old={coins:640,x:3,z:9,cam:0,col:2,job:-1,energy:70,opened:{},bag:{apple:3},furn:{sofa:1,tv:1},bike:true,plots:[],mis:null,name:'x',xp:300,story:2,sid:'ABCDEFGHJKMN',updated:5};
const store={taymazTown:JSON.stringify(old)},cloud={};global.localStorage={getItem:k=>store[k]??null,setItem:(k,v)=>store[k]=v};
global.fetch=async(u,o)=>{if(o&&o.method==='PUT'){cloud[u]=o.body;return{ok:true}}return{ok:false,status:404}};
eval(src+';start({});var run0=1;console.log(st.coins,st.bike,st.bag.apple,st.story,Object.keys(st.furn),JSON.parse(store.taymazTown).coins);frame(100)')`)
