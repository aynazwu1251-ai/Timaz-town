/* ---------- medals, birthday party, night camp ---------- */
Object.assign(st,{medals:{},cnt:{},tent:false,camp:null,bdayAt:0});
const _didM=did;did=k=>{st.cnt[k]=(st.cnt[k]||0)+1;_didM(k)};
const MEDALS=[['gold','🥇','اولین ماهی طلایی',50,()=>st.album[7]],['album','📘','آلبوم کامل',100,()=>st.albumDone],['fish','🎣','۲۵ ماهی',60,()=>(st.cnt.fish||0)>=25],['chest','🗝️','۱۰ صندوقچه',60,()=>(st.cnt.chest||0)>=10],['rich','💰','۱۰۰۰ سکه',50,()=>st.coins>=1000],['home','🛋️','خانه‌ی پر (۱۰ وسیله)',80,()=>FURN.filter(f=>st.furn[f[0]]).length>=10],['skin','👕','اولین لباس کامل خانه: کلاه',20,()=>st.hat],['camp','⛺','اولین شب کمپ',30,()=>st.cnt.camp],['party','🎂','اولین جشن تولد',30,()=>st.cnt.party],['shop','🏪','۲۰ فروش در مغازه',80,()=>(st.cnt.sale||0)>=20]];
MEDALS[6][2]='کلاه گرم';
const medalWall=myHomes.map(h=>MEDALS.map((m,i)=>{const g=grp(h.sides.back,-2.2+i*.55,2.85,5.76);mesh(Cy(.2,.2,.05,16),F(0xffc61f,90),g).rotation.x=PI/2;mesh(Bx(.1,.3,.03),F(i%2?0xe0453a:0x2f7fd6),g,0,.28,.01);g.visible=false;return g}));
let medalT=0;
TICKS.push(()=>{if(now<medalT)return;medalT=now+2;for(const[id,ic,n,pay,ok]of MEDALS)if(!st.medals[id]&&ok()){st.medals[id]=1;st.coins+=pay;ui();save();say(ic+' مدال تازه: '+n+' · '+fa(pay)+' سکه',5);tone(784,.4,.2,'triangle',0,1568)}
medalWall.forEach((w,hn)=>w.forEach((g,i)=>g.visible=hn===myN()&&!!st.medals[MEDALS[i][0]]))});
function openMedals(){const b=panel('🏅 مدال‌ها');for(const[id,ic,n,pay]of MEDALS){const r=el('div',undefined,'row');r.append(el('b',(st.medals[id]?ic:'🔒')+' '+n),el('span',st.medals[id]?'گرفتی ✅':'جایزه '+fa(pay)+' سکه'));b.append(r)}}
/* ---- birthday ---- */
const CONF=[0xff6b8a,0xffd23f,0x6fd3ff,0x8ae06b,0xb06bff];
let bd=null;
function bdayDecor(n){const h=myHomes[n];if(bd)sc.remove(bd.g);const g=grp(sc,h.x,0,h.z);
mesh(Cy(1,1,.6,28),F(0xf29ab8,30),g,0,.4,.2);mesh(Cy(.65,.65,.45,28),F(0xfff0c2,30),g,0,.92,.2);const flames=[];for(let i=0;i<6;i++){const a=i*PI/3;mesh(Cy(.035,.035,.35,8),F(0x4fc3f7),g,Math.cos(a)*.4,1.3,.2+Math.sin(a)*.4);flames.push(mesh(S(.07),new T.MeshBasicMaterial({color:0xffc21f}),g,Math.cos(a)*.4,1.55,.2+Math.sin(a)*.4))}
for(let i=0;i<14;i++){const x=-6.5+i,z=i%2?4.6:-4.6,y=2.6+(i%3)*.35;mesh(S(.34),F(CONF[i%5],90),g,x,y,z,1,1.25,1);mesh(Cy(.008,.008,y,4),F(0x999999),g,x,y/2,z)}
bd={g,n,flames,until:now+180,lit:true}}
const party_=()=>{for(let i=0;i<5;i++)burst(myHomes[bd.n].x+(i-2)*1.2,3,myHomes[bd.n].z,CONF[i],10,5,.09,1.6);[523,659,784,1047,784,1047].forEach((f,i)=>tone(f,.3,.2,'triangle',i*.22))};
function startBday(){const h=myHomes[myN()];if(Math.abs(st.x-h.x)>8||Math.abs(st.z-h.z)>6)return say('جشن تولد را داخل خانه‌ی خودت بگیر');if(st.coins<30)return say('کیک و بادکنک ۳۰ سکه می‌خواهد');st.coins-=30;gain(0);did('party');close_();bdayDecor(myN());net({t:'bday',h:myN()});say('🎂 جشن آماده است! کنار کیک، شمع‌ها را فوت کن',5)}
function blow(){if(!bd||!bd.lit)return;bd.lit=false;bd.flames.forEach(f=>f.visible=false);party_();feed(30);mode='cheer';mt=now;net({t:'blow',h:bd.n});say('🎉 تولدت مبارک! ۳۰ انرژی',4)}
TICKS.push(()=>{if(!bd)return;bd.flames.forEach((f,i)=>f.scale.setScalar(.07*(1+Math.sin(now*12+i)*.2)));if(now>bd.until){sc.remove(bd.g);bd=null}});
/* ---- camp ---- */
Object.assign(ITEMS,{kabab:{n:'کباب ماهی',e:45,c:0xb8622a,i:'🍢'}});ICON.kabab='🍢';
function campModel(x,z){const g=grp(sc,x,0,z);g.cx=x;g.cz=z;const t=mesh(new T.ConeGeometry(2,2.4,4),F(0x2f8f6a,20),g,-2.6,1.2,0);t.rotation.y=PI/4;mesh(Bx(.9,1.2,.06),F(0x16382a),g,-2.6,.6,1.38).rotation.x=-.5;
for(let i=0;i<5;i++)mesh(Cy(.1,.1,1,6),F(0x6b3f27),g,0,.12,0).rotation.set(PI/2,i*1.26,0);for(let i=0;i<8;i++)mesh(S(.16),F(0x77747c),g,Math.cos(i*.79)*.75,.1,Math.sin(i*.79)*.75);
g.fire=[0xff7a1a,0xffc21f,0xffe98a].map((c,i)=>mesh(new T.ConeGeometry(.38-i*.1,.9-i*.15,8),new T.MeshBasicMaterial({color:c,transparent:true,opacity:.9}),g,0,.55-i*.07,0));
mesh(Cy(.25,.25,1.8,8),F(0x8a5a36),g,1.9,.28,0).rotation.x=PI/2;return g}
let tentG=null,friendTent=null,campSend=0,wishUntil=0,wishNext=0,napAt=0,starM=null;
function showTent(){if(tentG)sc.remove(tentG);tentG=st.camp?campModel(st.camp.x,st.camp.z):null}
function openCamp(){const b=panel('⛺ کمپ شبانه');if(!st.tent){note(b,'چادر را یک بار بخر و هرجا بیرون شهر خواستی برپا کن.');return btn(b,'خرید چادر — ۸۰ سکه',()=>{if(st.coins<80)return say('سکه کافی نیست');st.coins-=80;st.tent=true;gain(0);openCamp()},'w')}
btn(b,'برپا کردن همین‌جا',()=>{if(Math.hypot(st.x,st.z)<45||Math.hypot(st.x-58,st.z-56)<14||myHomes.some(h=>Math.hypot(st.x-h.x,st.z-h.z)<14))return say('کمپ را بیرون شهر برپا کن (دور از مرکز، خانه‌ها و آبگیر)',5);st.camp={x:Math.min(LIM-3,Math.max(-LIM+5,st.x)),z:st.z};st.x+=0;st.z+=2.2;showTent();did('camp');campSend=0;save();close_();say('⛺ کمپ برپا شد!')},'w');
if(st.camp)btn(b,'جمع کردن کمپ',()=>{st.camp=null;showTent();net({t:'camp',x:null});save();close_()},'x')}
function grill(){if(!st.bag.fish)return say('ماهی نداری');let t0=now,raf=0,done=false;const b=panel('🍢 کباب ماهی',()=>cancelAnimationFrame(raf)),info=note(b,'وقتی نوار سبز شد بردار!'),bar=el('div',undefined,'bar'),fill=el('div');fill.style.height='100%';bar.style.height='16px';bar.append(fill);b.append(bar);
btn(b,'برش دار!',()=>{if(done)return;const u=now-t0;if(u<2.6)return say('هنوز خام است!');done=true;st.bag.fish--;if(u<=4.2){st.bag.kabab=(st.bag.kabab||0)+1;say('🍢 کباب عالی شد! رفت توی کوله')}else say('🔥 سوخت!');save();close_()},'w');
const draw=()=>{const u=now-t0;fill.style.width=Math.min(100,u/5*100)+'%';fill.style.background=u<2.6?'#f2a21f':u<=4.2?'#2f9e6a':'#e0393c';if(u>4.2)info.textContent='داره می‌سوزه!';raf=requestAnimationFrame(draw)};draw()}
function nap(){if(now<napAt)return say('هنوز خوابت نمی‌آید');napAt=now+180;mode='cheer';mt=now;feed(40);st.warm=100;save();say('⛺ یک چرت حسابی در چادر · ۴۰ انرژی',4)}
TICKS.push(dt=>{if(st.camp&&!tentG)showTent();for(const g of[tentG,friendTent])if(g)g.fire.forEach((f,i)=>f.scale.set(1,1+Math.sin(now*9+i*2)*.18,1));
const c=st.camp,near=c&&Math.hypot(st.x-c.x,st.z-c.z)<7,by=g=>g&&Math.hypot(st.x-g.cx,st.z-g.cz)<3.5;if(by(tentG)||by(friendTent))st.warm=Math.min(100,(st.warm??100)+9*dt);
if(c&&online&&now>campSend){campSend=now+5;net({t:'camp',x:c.x,z:c.z})}
if(near&&night>.4&&now>wishNext){wishNext=now+45+Math.random()*30;wishUntil=now+6;say('🌠 ستاره‌ی دنباله‌دار! زود آرزو کن',4)}
if(wishUntil>now){if(!starM){starM=mesh(S(.35),new T.MeshBasicMaterial({color:0xfff6c0,fog:false}),sc,0,0,0,1,1,1);starM.tail=mesh(Bx(4,.08,.08),new T.MeshBasicMaterial({color:0xfff6c0,transparent:true,opacity:.6,fog:false}),sc,0,0,0)}const u=(6-(wishUntil-now))/6,x=st.x-18+36*u,y=20-u*6;starM.visible=starM.tail.visible=true;starM.position.set(x,y,st.z-30);starM.tail.position.set(x-2.2,y+.35,st.z-30);starM.tail.rotation.z=-.16}else if(starM)starM.visible=starM.tail.visible=false});
const _actM=action;action=()=>{const a=_actM();if(mode!==''||duel||driving||flying)return a;const out=[];
if(bd&&bd.lit&&Math.hypot(st.x-myHomes[bd.n].x,st.z-myHomes[bd.n].z-.2)<2.8)out.push(['🕯️ فوت کن',blow]);
const g=[tentG,friendTent].find(g=>g&&Math.hypot(st.x-g.cx,st.z-g.cz)<4.5);
if(g){if(wishUntil>now)out.push(['🌠 آرزو کن',()=>{wishUntil=0;st.coins+=15;gain(0);say('🌠 آرزویت ثبت شد · ۱۵ سکه')}]);if(st.bag.fish)out.push(['🍢 کباب',grill]);out.push(['⛺ چرت',nap])}
if(!out.length)return a;const first=out.shift();if(a)out.push(a);extraActs.unshift(...out);return first};
const _rcM=receive;receive=d=>{if(online&&d.from){const p=online.peers.get(d.from);if(p){
if(d.t==='camp'){if(friendTent&&(d.x===null||friendTent.cx!==d.x||friendTent.cz!==d.z)){sc.remove(friendTent);friendTent=null}if(!friendTent&&Number.isFinite(d.x)&&Number.isFinite(d.z))friendTent=campModel(d.x,d.z);return}
if(d.t==='bday'&&(d.h===0||d.h===1)){bdayDecor(d.h);if(match||duel||mode==='table')return say('🎂 '+p.name+' جشن تولد گرفته!',5);const b=panel('🎂 دعوت به تولد');note(b,p.name+' تو را به جشن تولدش دعوت کرد!');btn(b,'برویم',()=>{close_();mode='';order=null;st.x=myHomes[d.h].x+2;st.z=myHomes[d.h].z-2.5;const q=panel('🎁 هدیه');note(q,'می‌خواهی هدیه بدهی؟');btn(q,'🎁 هدیه‌ی ۲۰ سکه‌ای',()=>{if(st.coins<20)return say('سکه کافی نیست');st.coins-=20;gain(0);net({t:'bgift',to:d.from});close_();say('هدیه دادی 🎁')},'w');btn(q,'بعداً',close_,'x')},'w');return}
if(d.t==='blow'){if(bd){bd.lit=false;bd.flames.forEach(f=>f.visible=false);party_()}return}
if(d.t==='bgift'){st.coins+=20;gain(0);return say('🎁 '+p.name+' ۲۰ سکه هدیه داد!',5)}}}_rcM(d)};
const _funM=openFun;openFun=()=>{_funM();const b=$('panel');btn(b,'⛺ کمپ شبانه',openCamp,'w');btn(b,'🎂 جشن تولد (۳۰ سکه)',startBday,'w');btn(b,'🏅 مدال‌ها',openMedals,'w')};$('bFun').onclick=openFun;
