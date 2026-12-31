/* ---------- fishing on the pond ---------- */
const HAND=new T.Vector3(58.25,1.9,55.65),TIP=new T.Vector3(),FLOAT=new T.Vector3(62.5,.2,56),REST=new T.Vector3(62.5,.2,56);
const rig_=grp(sc,0,0,0);rig_.visible=false;
const rod=mesh(Cy(.02,.055,1,8),M(0x7a4a22),rig_);mesh(S(.09),M(0x33333d),rig_,58.45,1.98,55.66);
const lineP=new Float32Array(72),lineG=new T.BufferGeometry();lineG.setAttribute('position',new T.BufferAttribute(lineP,3));const line_=new T.Line(lineG,new T.LineBasicMaterial({color:0xffffff}));line_.frustumCulled=false;rig_.add(line_);
const bob=grp(rig_,62.5,.2,56);mesh(new T.SphereGeometry(.17,20,12,0,PI*2,0,PI/2),M(0xe0352b),bob);mesh(new T.SphereGeometry(.17,20,12,0,PI*2,PI/2,PI/2),M(0xffffff),bob);mesh(Cy(.015,.015,.2,6),M(0x222222),bob,0,.25,0);
const rings=[0,1,2].map(()=>{const o=mesh(new T.TorusGeometry(1,.02,6,36),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.5}),rig_);o.rotation.x=PI/2;return o});
const drops=[...Array(14)].map(()=>mesh(S(.07),new T.MeshBasicMaterial({color:0xd8f3ff}),rig_,0,-9,0));
const bang=label('!',0,-9,0,1.6,rig_);bang.set('! بکش','#ffe14d');
function fishModel(parent,color){const g=grp(parent,0,0,0),m=F(color,90),dk=F(0x2f5d7c,60);mesh(S(.25),m,g,0,0,0,1.9,1,.6);mesh(S(.22),F(0xe8f4f8,90),g,.04,-.07,0,1.7,.6,.57);
const t=mesh(new T.ConeGeometry(.22,.34,4),dk,g,-.6,0,0,1,1,.25);t.rotation.z=-PI/2;mesh(new T.ConeGeometry(.12,.22,4),dk,g,0,.27,0,1.6,1,.2).rotation.z=.4;
for(const s of[-1,1]){mesh(S(.05),F(0xffffff,90),g,.3,.05,s*.12);mesh(S(.028),F(0x101010,120),g,.32,.05,s*.155);mesh(S(.08),dk,g,.05,-.08,s*.16,1.4,.3,.6).rotation.z=-.5}
mesh(new T.TorusGeometry(.05,.012,6,14,PI),F(0x8a3a3a),g,.45,-.05,0).rotation.set(0,PI/2,PI);return g}
let fsh=null,caught=null;
/* jumping fish in the pond, visible from anywhere */
const jumper=fishModel(sc,0xff9a3d);jumper.scale.setScalar(.8);jumper.visible=false;
function splash(x,z){drops.forEach((d,i)=>d.userData={x,z,a:i*.45,v:1+((i*7)%5)*.4,t:now})}
function fishState(phase,text,button){fsh.phase=phase;fsh.t=now;if(fsh.info){fsh.info.textContent=text;fsh.button.textContent=button;fsh.button.style.background=phase==='bite'?'#e0493c':''}}
function openFishing(){if(st.energy<=EMIN)return say('خسته‌ای. اول چیزی بخور');const b=panel('ماهیگیری',endFishing);$('veil').className='low';
mode='fish';riding=false;running=false;runUI();st.x=57.8;st.z=56;heading=PI/2;py=0;rig_.visible=true;
const info=note(b,''),button=btn(b,'','',null);button.className='w';button.onclick=pull_;fsh={info,button,dur:0};FLOAT.copy(REST);fishState('idle','قلاب را بینداز توی آب.','انداختن قلاب')}
function endFishing(){fsh=null;rig_.visible=false;if(caught){sc.remove(caught);caught=null}if(mode==='fish'){mode='';st.x=50.5}}
function pull_(){if(!fsh)return;const p=fsh.phase;
if(p==='idle'){if(caught){sc.remove(caught);caught=null}fishState('cast','قلاب پرتاب شد...','صبر کن...')}
else if(p==='wait')fishState('idle','زود کشیدی! دوباره بینداز.','انداختن قلاب');
else if(p==='bite'){const gold=Math.random()<.15;caught=fishModel(sc,gold?0xffc21f:0x6fb7e8);caught.scale.setScalar(gold?1.25:1);splash(FLOAT.x,FLOAT.z);
st.bag.fish=(st.bag.fish||0)+1;st.energy=Math.max(EMIN,st.energy-2);if(gold)st.coins+=8;did('fish');ui();save();fsh.gold=gold;fishState('catch',gold?'ماهی طلایی! ۸ سکه جایزه و رفت توی کوله':'گرفتی! ماهی رفت توی کوله','...')}}
function fishTick(){
const j=(now%7)/1.1;jumper.visible=j<1;if(j<1){jumper.position.set(61-j*2.5,Math.sin(j*PI)*1.6-.1,59);jumper.rotation.set(0,PI,(.5-j)*-2.2)}
if(!fsh)return;const u=now-fsh.t,p=fsh.phase;let bend=0,out=p!=='idle';
if(p==='cast'){const k=Math.min(1,u/.8);FLOAT.set(59+(REST.x-59)*k,.2+Math.sin(k*PI)*3+(1-k)*2.6,REST.z);if(k>=1){splash(REST.x,REST.z);fsh.dur=2+Math.random()*4;fishState('wait','چوب‌پنبه روی آب است. منتظر باش...','صبر کن...')}}
else if(p==='wait'){FLOAT.set(REST.x,.18+Math.sin(now*2.4)*.05,REST.z);if(u>fsh.dur){splash(REST.x,REST.z);fishState('bite','ماهی نوک زد! بزن!','بکش!')}}
else if(p==='bite'){FLOAT.set(REST.x+Math.sin(now*21)*.14,-.02+Math.abs(Math.sin(now*15))*.14,REST.z+Math.cos(now*17)*.12);bend=.5+Math.sin(now*19)*.12;if(u>1.1)fishState('idle','در رفت! دوباره بینداز.','انداختن قلاب')}
else if(p==='catch'){const k=Math.min(1,u/1.2);FLOAT.set(REST.x+(59.1-REST.x)*k,.1+Math.sin(k*PI*.75)*3.4,56);bend=(1-k)*.6;caught.position.copy(FLOAT);caught.position.y-=.45;caught.rotation.set(0,PI,-PI/2+Math.sin(now*16)*.35);
if(u>2.2)fishState('idle',fsh.info.textContent,'انداختن دوباره')}
TIP.set(60.6-bend*.45,3.9-bend*1.5,55.9);rod.position.copy(HAND).add(TIP).multiplyScalar(.5);const d=TIP.clone().sub(HAND);rod.scale.y=HAND.distanceTo(TIP);rod.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());
bob.position.copy(FLOAT);bob.visible=out&&p!=='catch';const end=out?FLOAT:TIP,sag=p==='wait'?.5:0;
for(let i=0;i<24;i++){const k=i/23;lineP[i*3]=TIP.x+(end.x-TIP.x)*k;lineP[i*3+1]=out?TIP.y+(end.y-TIP.y)*k-Math.sin(k*PI)*sag:TIP.y-k*1.4;lineP[i*3+2]=TIP.z+(end.z-TIP.z)*k}lineG.attributes.position.needsUpdate=true;
rings.forEach((r,i)=>{const k=(now*(p==='bite'?1.8:.6)+i/3)%1;r.visible=p==='wait'||p==='bite';r.position.set(REST.x,.09,REST.z);r.scale.setScalar(.2+k*1.3);r.material.opacity=.6*(1-k)});
for(const o of drops){const s=o.userData;if(s.t===undefined)continue;const k=now-s.t;o.visible=k<.7;o.position.set(s.x+Math.cos(s.a)*s.v*k,.1+s.v*2.4*k-6*k*k,s.z+Math.sin(s.a)*s.v*k)}
bang.visible=p==='bite';bang.position.set(REST.x,1.8+Math.sin(now*12)*.12,REST.z)}
