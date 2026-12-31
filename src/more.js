/* ---------- sound ---------- */
let ac=null,soundOn=st.sound!==false,noise=null,nextNote=0,nextBird=0,stepAt=0,noteI=0;
function wake(){try{if(!ac){ac=new (window.AudioContext||window.webkitAudioContext)();noise=ac.createBuffer(1,ac.sampleRate*.4,ac.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}ac.resume?.()}catch(e){ac=null}}
addEventListener('pointerdown',wake);
function tone(f,d,v,type='sine',at=0,to=0){if(!ac||!soundOn)return;const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+at;o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+d)}
function hiss(f,d,v){if(!ac||!soundOn)return;const s=ac.createBufferSource(),q=ac.createBiquadFilter(),g=ac.createGain(),t=ac.currentTime;s.buffer=noise;q.type='lowpass';q.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(q);q.connect(g);g.connect(ac.destination);s.start(t);s.stop(t+d)}
const _splash=splash;splash=(x,z)=>{hiss(1800,.35,.25);_splash(x,z)};
/* ---------- levels ---------- */
const level=()=>Math.floor(Math.sqrt((st.xp||0)/40))+1;
const REWARDS={3:[0xe86aa6,0xb04578,'صورتی'],5:[0xd9b23a,0xa3801c,'طلایی'],7:[0x2bb7b0,0x1a7f7a,'فیروزه‌ای']};
let unlocked=1;function unlock(){while(unlocked<level()){unlocked++;if(REWARDS[unlocked])COLORS.push(REWARDS[unlocked])}}
function levelUI(){$('lv').textContent='⭐ سطح '+fa(level())}
function addXp(n){const a=level();st.xp=(st.xp||0)+n;if(level()>a){st.coins+=15;unlock();say('🎉 سطح '+fa(level())+'! ۱۵ سکه'+(REWARDS[level()]?' و پافر '+REWARDS[level()][2]+' باز شد':''),5);[523,659,784,1047].forEach((f,i)=>tone(f,.25,.15,'triangle',i*.12))}levelUI()}
const _gain=gain;gain=n=>{if(n>0){tone(988,.09,.12,'square');tone(1319,.18,.1,'square',.08)}_gain(n)};
/* ---------- story ---------- */
const STORY=[['پیشی','اولین کارت: یک غذا برسان.','deliver',1,15],['خرگوشک','گرسنه‌ام! از باغچه محصول برداشت کن.','harvest',1,20],['خرسی','برای شام دو ماهی بگیر.','fish',2,30],['خاکستری','سر میز بازی یک بار ببر.','win',1,30],['گارسون','سه مشتری را پذیرایی کن.','serve',3,35],['پیشی','گنج پنهان: سه صندوقچه باز کن.','chest',3,45],['خرسی','جشن شهر! در رستوران غذا بخور.','eat',1,60]];
const _did=did;did=k=>{_did(k);addXp(12);const i=st.story||0,q=STORY[i];if(q&&q[2]===k){st.storyN=(st.storyN||0)+1;if(st.storyN>=q[3]){st.story=i+1;st.storyN=0;st.coins+=q[4];addXp(30);ui();say('📖 فصل '+fa(i+1)+' تمام شد! '+fa(q[4])+' سکه',5)}save()}};
function openStory(){const b=panel('داستان شهر'),i=st.story||0;STORY.forEach((q,n)=>{if(n<i)note(b,'✓ '+q[0]+': '+q[1]);else if(n===i)note(b,'▶ '+q[0]+': '+q[1]+' ('+fa(st.storyN||0)+' از '+fa(q[3])+' · '+fa(q[4])+' سکه)')});if(i>=STORY.length)note(b,'همه‌ی فصل‌ها را تمام کردی. قهرمان شهری! 🏆')}
/* ---------- decoration: wall, floor, furniture places ---------- */
const PAINTS=[null,0xfff1c9,0xbfe8d0,0xc9dcff,0xffc9d8,0xd9c9ff,0x5a6b8c],FLOORS=[null,0xd9a066,0x8a5a3a,0xe8e2d8,0x7fb0a0,0xb56576];
const SHIFT={sofa:[-.4,.7],tv:[-3.9,0],rug:[0,2.4],stove:[2,-1],fire:[.35,1.4],paint:[0,1.5],clock:[-.3,1.5],fridge:[1.9,-.6],aqua:[1.9,-1.2],table:[.6,-.7],plant:[2.3,1.6],lamp:[-1,1.4],bath:[-4,-1.5],piano:[0,4],wardrobe:[-1.8,.4],books:[-1.8,.2],pet:[-.5,0]};
const HOME0={sofa:[.4,3.5],tv:[3.9,.6],plant:[4.9,3.6],rug:[0,0],lamp:[-2.2,3.8],stove:[4.8,2],fridge:[4.9,-1],wardrobe:[-5.4,-1],table:[2.6,-2.9],books:[-5.5,-3.2],fire:[3.05,4],aqua:[5.3,-3],piano:[-3.3,-3.6],bath:[-.6,-3.9],paint:[.4,4.3],clock:[-2.3,4.3],pet:[-1.9,-1.5]};
const skins=myHomes.map(h=>{const w=mesh(new T.PlaneGeometry(15.6,3.4),own(0xffffff),sc,h.x,1.75,h.z+5.84);w.rotation.y=PI;const f=mesh(new T.PlaneGeometry(15.6,11.6),own(0xffffff),sc,h.x,.075,h.z);f.rotation.x=-PI/2;w.visible=f.visible=false;w.receiveShadow=f.receiveShadow=true;return{w,f}});
const num=(v,a,b)=>Number.isFinite(v)?Math.max(a,Math.min(b,v)):0;
const _showHomes=showHomes;showHomes=()=>{_showHomes();furnBoxes.length=0;const mine=myN();
for(const h of myHomes){let list=h.n===mine?st.furn:null;if(!list&&online)for(const p of online.peers.values())if(p.h===h.n)list=p.furn;list=list||{};const d=list._d||{};
for(const k in h.f){const q=d.pos?.[k],base=HOME0[k];if(!base)continue;const sh=SHIFT[k]||[0,0],ox=sh[0]+(q?num(q[0],-14,14):0),oz=sh[1]+(q?num(q[1],-12,12):0);h.f[k].position.set(h.x+ox,0,h.z+oz);
if(list[k]&&FBOX[k])furnBoxes.push([h.x+FBOX[k][0]+ox,h.z+FBOX[k][1]+oz,FBOX[k][2],FBOX[k][3]])}
const s=d.pos?.stove;h.stove={x:h.x+3.6+SHIFT.stove[0]+(s?num(s[0],-14,14):0),z:h.z+2+SHIFT.stove[1]+(s?num(s[1],-12,12):0)};
for(const[m,arr,v]of[[skins[h.n].w,PAINTS,d.wall],[skins[h.n].f,FLOORS,d.floor]]){const c=arr[v];m.visible=!!c;if(c)m.material.color.setHex(c)}}};
const offs=k=>{const u=st.furn._d?.pos?.[k]||[0,0],s=SHIFT[k]||[0,0];return[u[0]+s[0],u[1]+s[1]]};
const _homeAct=homeAct;homeAct=()=>{const h=myHomes[myN()];for(const k in SPOT)if(st.furn[k]){const o=offs(k);if(Math.hypot(st.x-h.x-SPOT[k][0]-o[0],st.z-h.z-SPOT[k][1]-o[1])<1.3){if(k==='sofa')return['لم دادن',()=>{mode='lounge';riding=false;st.x=h.x+.4+o[0];st.z=h.z+3.3+o[1];heading=PI}];return USE[k]}}return null};
function decor(){return st.furn._d||(st.furn._d={pos:{},wall:0,floor:0})}
function openDecor(){const n=myN(),h=myHomes[n],inside=Math.abs(st.x-h.x)<8.5&&Math.abs(st.z-h.z)<6.5;const b=panel('دکور خانه');
if(!inside)return note(b,'اول برو داخل خانه‌ی خودت.');
for(const[t,key,arr]of[['رنگ دیوار','wall',PAINTS],['رنگ کف','floor',FLOORS]]){note(b,t);arr.forEach((c,i)=>{const e=btn(b,c?'●':'ساده',()=>{decor()[key]=i;showHomes();save();openDecor()});if(c){e.style.background='#'+c.toString(16).padStart(6,'0');e.style.color='#0005'}})}
note(b,'جای وسایل: جایی که می‌خواهی بایست و اسم وسیله را بزن.');for(const[k,name]of FURN){if(!st.furn[k]||!HOME0[k]||k==='stove'&&mode==='cook')continue;btn(b,name,()=>{const wall=k==='paint'||k==='clock';
decor().pos[k]=[num(st.x-h.x,-7,7)-HOME0[k][0]-(SHIFT[k]?.[0]||0),wall?0:num(st.z-h.z,-5.2,5.1)-HOME0[k][1]-(SHIFT[k]?.[1]||0)];showHomes();save();close_();say(name+' جابه‌جا شد')})}
btn(b,'برگشت به چیدمان اول',()=>{decor().pos={};showHomes();save();close_()},'w')}
/* ---------- pet dog ---------- */
FURN.push(['dog','سگ همراه',60]);FIC.dog='🐶';
const dog=grp(sc,0,0,0);{const fur=F(0xc98a4a,8),dk=F(0x5a3a22,8),wh=F(0xfff0dc,8);mesh(S(.38),fur,dog,0,.55,0,.9,.85,1.35);mesh(S(.3),wh,dog,0,.48,.25,.8,.8,.9);mesh(S(.3),fur,dog,0,.98,.48);mesh(S(.15),wh,dog,0,.9,.74,1,.8,1.1);mesh(S(.055),F(0x1a1214,100),dog,0,.95,.91);
for(const s of[-1,1]){mesh(S(.13),dk,dog,s*.27,1.04,.44,.5,1.4,.9);mesh(S(.045),F(0x1a1214,100),dog,s*.12,1.08,.73)}}
const legs=[[-.2,.3],[.2,.3],[-.2,-.3],[.2,-.3]].map(([x,z])=>{const g=grp(dog,x,.42,z);mesh(Cy(.08,.075,.42,10),F(0xc98a4a,8),g,0,-.2,0);return g});
const wag=grp(dog,0,.7,-.45);mesh(Cy(.04,.07,.4,8),F(0x5a3a22),wag,0,.18,-.08).rotation.x=-.5;dog.traverse(o=>{if(o.isMesh)o.castShadow=true});dog.visible=false;dog.position.set(st.x,0,st.z);let digAt=0,dogV=0,dogGo=false,dogWait=0,dogPh=0;
/* ---------- weather, birds, butterflies, sun glow ---------- */
const WN=600,rainP=new Float32Array(WN*3);for(let i=0;i<WN;i++)rainP.set([(i*13.7)%40-20,(i*7.3)%18,(i*29.1)%40-20],i*3);
const rainG=new T.BufferGeometry();rainG.setAttribute('position',new T.BufferAttribute(rainP,3));const rainM=new T.PointsMaterial({color:0xbfe0ff,size:.12,transparent:true,opacity:.85});const rain=new T.Points(rainG,rainM);rain.frustumCulled=false;sc.add(rain);
const bowG=grp(sc,0,0,0);[0xff4d4d,0xff9a3d,0xffe14d,0x5fd35f,0x4da6ff,0x8a6bff].forEach((c,i)=>mesh(new T.TorusGeometry(46-i*1.1,.55,6,64,PI),new T.MeshBasicMaterial({color:c,transparent:true,opacity:.45,fog:false}),bowG));
const birds=[0,1,2,3,4].map(i=>{const g=grp(sc,0,16,0),w=[-1,1].map(s=>{const p=grp(g,0,0,0);mesh(Bx(.9,.05,.3),M(0xffffff),p,s*.45,0,0);return p});return{g,w,i}});
const flutter=[...Array(10)].map((_,i)=>{const g=grp(sc,0,1,0),m=new T.MeshBasicMaterial({color:[0xff6fa0,0xffd23d,0x6fd3ff,0xb58cff][i%4],side:T.DoubleSide}),w=[-1,1].map(s=>{const p=grp(g,0,0,0),o=mesh(new T.CircleGeometry(.17,10),m,p,s*.15,0,0);o.rotation.x=-PI/2;return p});return{g,w,x:((i*37)%70)-35,z:((i*53)%60)-30,i}});
{const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d'),r=g.createRadialGradient(64,64,4,64,64,64);r.addColorStop(0,'rgba(255,255,230,.9)');r.addColorStop(1,'rgba(255,220,120,0)');g.fillStyle=r;g.fillRect(0,0,128,128);
const s=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(c),fog:false,depthWrite:false}));s.scale.set(34,34,1);orb.add(s)}
const weather=()=>['sun','sun','rain','bow','sun','snow'][Math.floor(Date.now()/150000)%6];
/* ---------- party at home ---------- */
function invite(){if(!online)return;net({t:'party',h:online.house});say('دوستانت را به خانه دعوت کردی')}
function feast(){const h=myHomes[online.house];if(st.coins<10)return say('مهمانی ۱۰ سکه می‌خواهد');st.coins-=10;gain(0);net({t:'feast',h:h.n});party(h.n)}
let cake=null,cakeT=0;
function party(n){const h=myHomes[n];if(!h)return;if(cake)sc.remove(cake);cake=grp(sc,h.x,.1,h.z-.5);mesh(Cy(.9,.9,.5,28),F(0xf29ab8,30),cake,0,.25,0);mesh(Cy(.6,.6,.4,28),F(0xfff0c2,30),cake,0,.7,0);for(let i=0;i<6;i++){mesh(Cy(.035,.035,.3,8),F(0x4fc3f7),cake,Math.cos(i)*.38,1.05,Math.sin(i)*.38);mesh(S(.06),new T.MeshBasicMaterial({color:0xffc21f}),cake,Math.cos(i)*.38,1.26,Math.sin(i)*.38)}cakeT=now;
if(Math.hypot(st.x-h.x,st.z-h.z)<9){feed(30);mode='cheer';mt=now;say('🎂 مهمانی! ۳۰ انرژی',4)}}
const _receive=receive;receive=d=>{if(online&&(d.t==='party'||d.t==='feast')){const p=online.peers.get(d.from),h=myHomes[d.h];if(!p||!h)return;if(d.t==='feast')return party(h.n);if(match||mode==='table')return;const b=panel('دعوت به مهمانی');note(b,p.name+' تو را به خانه‌اش دعوت کرد 🎉');btn(b,'برویم',()=>{close_();mode='';order=null;st.x=h.x+1.5;st.z=h.z-3;ui()},'w');return}_receive(d)};
/* ---------- menu ---------- */
function openMore(){const b=panel('بیشتر');btn(b,'📖 داستان',openStory,'w');btn(b,'🎨 دکور خانه',openDecor,'w');btn(b,soundOn?'🔊 صدا روشن':'🔇 صدا خاموش',()=>{soundOn=!soundOn;st.sound=soundOn;wake();save();openMore()},'w');
if(online){btn(b,'🎉 دعوت دوستان به خانه',()=>{invite();close_()},'w');btn(b,'🎂 کیک مهمانی (۱۰ سکه)',()=>{close_();feast()},'w')}else note(b,'مهمانی وقتی فعال می‌شود که دوستت آنلاین باشد.')}
$('bMore').onclick=openMore;
function moreInit(){soundOn=st.sound!==false;unlock();levelUI();showHomes();dress(me,st.col);dog.position.set(st.x,0,st.z-1.5)}
$('go').onclick=()=>{wake();$('splash').style.display='none'};
function moreTick(dt){
if(st.furn.dog){dog.visible=true;const d=dog.position,dx=st.x-d.x,dz=st.z-d.z,l=Math.hypot(dx,dz);
if(l>30){d.x=st.x-2;d.z=st.z-2;dogV=0}else{if(!dogGo&&l>3.4){dogGo=true;dogWait=now+.6}if(dogGo&&l<2.2)dogGo=false;
const want=dogGo&&now>dogWait?Math.min(running||riding||driving?15:8.6,(l-1.8)*2.4):0;dogV+=(want-dogV)*Math.min(1,dt*3.5);
if(dogV>.15&&l>1.4){const s=Math.min(dogV*dt,l-1.4);d.x+=dx/l*s;d.z+=dz/l*s;const a=Math.atan2(dx,dz)-dog.rotation.y;dog.rotation.y+=Math.atan2(Math.sin(a),Math.cos(a))*Math.min(1,dt*6);dogPh+=dt*(3+dogV*1.3)}}
const k=Math.min(1,dogV/3);legs.forEach((g,i)=>g.rotation.x=Math.sin(dogPh+(i%3?PI:0))*.7*k);
wag.rotation.z=Math.sin(now*(k>.3?6:3))*.45;if(!digAt)digAt=now+90;else if(now>digAt){digAt=now+90;gain(2);say('🐶 سگت ۲ سکه پیدا کرد!')}}else dog.visible=false;
const w=weather(),wet=w==='rain'||w==='snow';rain.visible=wet;bowG.visible=w==='bow'&&night<.3;bowG.position.set(st.x,-8,st.z-60);
if(wet){rainM.color.setHex(w==='snow'?0xffffff:0x9fd0ff);rainM.size=w==='snow'?.22:.11;const v=w==='snow'?2:16;for(let i=0;i<WN;i++){let y=rainP[i*3+1]-v*dt;if(y<0)y+=18;rainP[i*3+1]=y}rainG.attributes.position.needsUpdate=true;rain.position.set(st.x+(w==='snow'?Math.sin(now*.7):0),0,st.z);hemi.intensity*=.85;sun.intensity*=.6}
for(const b of birds){const a=now*.12+b.i*.5;b.g.position.set(Math.cos(a)*(34+b.i*2)+b.i,17+b.i%3,Math.sin(a)*(34+b.i*2));b.g.rotation.y=-a;b.w[0].rotation.z=-Math.sin(now*6+b.i)*.5;b.w[1].rotation.z=Math.sin(now*6+b.i)*.5;b.g.visible=night<.5}
for(const f of flutter){f.g.position.set(f.x+Math.sin(now*.6+f.i)*3,1+Math.sin(now*2.3+f.i)*.4,f.z+Math.cos(now*.5+f.i*2)*3);f.w[0].rotation.z=-Math.abs(Math.sin(now*11+f.i));f.w[1].rotation.z=Math.abs(Math.sin(now*11+f.i));f.g.visible=night<.4&&!wet}
if(cake&&now-cakeT>40){sc.remove(cake);cake=null}
if(!soundOn||!ac)return;
if((joy.x||joy.y)&&!riding&&py===0&&mode===''&&now>stepAt){stepAt=now+(running?.24:.36);hiss(520,.07,.12)}
if(now>nextNote&&(st.track||0)<3){const s=[[0,2,4,7,9,12,9,7,4,2],[0,4,7,4,9,12,7,5,4,7],[0,3,5,7,10,7,5,3,0,-2]][st.track||0];nextNote=now+[.55,.3,.8][st.track||0];const n=s[noteI++%s.length];if(noteI%13)tone((night>.5?196:261.6)*Math.pow(2,n/12),1.1,.028,'sine');if(noteI%8===1)tone(130.8,2.2,.04,'triangle')}
if(now>nextBird){nextBird=now+4+Math.random()*7;if(night<.4&&!wet)for(let i=0;i<3;i++)tone(2400+Math.random()*900,.09,.035,'sine',i*.13,3400);else if(night>=.4)tone(4200,.25,.012,'square');}}
