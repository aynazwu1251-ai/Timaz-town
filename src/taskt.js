// task flow: every job type, markers, helper disappears
const fs=require('fs');const head=fs.readFileSync(__dirname+'/smoke.js','utf8');const pre=head.slice(0,head.indexOf('eval(src+`'));
eval(pre+`eval(src+\`
let t=16;const run=n=>{for(let i=0;i<n;i++){t+=33;frame(t)}};run(2);
const go=p=>{st.x=p.x;st.z=p.z;run(1)};const press=()=>{const a=action();if(!a)throw Error('no action');a[1]();return a[0]};
for(const type of['send','fetch','fish','egg']){let o;do{o=makeOffer()}while(o.type!==type);st.task=o;st.bag={};const seen=[];const m=()=>{run(1);seen.push(taskInfo()?.[1])};
m();go(o);press();st.task.stage='go';m();
if(type==='send'){go(homes[o.house]);press()}
else if(type==='fetch'){go(homes[o.house]);press();m();go(o);press()}
else{st.bag[type]=o.n;m();go(o);for(let i=0;i<o.n;i++){drop(type);run(1)}run(2)}
console.log(type,seen.join(' | '),'done',st.task===null,'marker',taskSpot());run(120);console.log(' helper hidden after farewell',bye===null)}
st.bike=true;riding=true;joy.y=1;run(40);joy.y=0;console.log('bike ok');
\`)`);
