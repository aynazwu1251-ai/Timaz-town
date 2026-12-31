/* ---------- daily life: fridge, piano, bath, clinic, waiter, delivery, phone, flying, cooking, rain ---------- */
Object.assign(st,{fridge:{},age:{},dayShift:0,sleptAt:0,sms:[],unread:0,tired:0});
/* dishes are ready four times faster */
for(const f of MENU)f.s_=Math.max(15,Math.round(f.s_/4));
const home_=()=>myHomes[myN()];
/* shopping ingredients and new foods */
const ADD={lettuce:{n:'کاهو',p:3,e:8,c:0x6cc04a,i:'🥬'},tomato:{n:'گوجه',p:3,e:8,c:0xe0453a,i:'🍅'},meat:{n:'گوشت چرخ‌کرده',p:7,e:0,c:0xb5484a,i:'🥩',raw:1},dough:{n:'خمیر پیتزا',p:4,e:0,c:0xf0dcae,i:'🫓',raw:1},potato:{n:'سیب‌زمینی',p:3,e:0,c:0xc9a25a,i:'🥔',raw:1},sausage:{n:'سوسیس',p:5,e:0,c:0xc26a4a,i:'🌭',raw:1},
fries:{n:'سیب‌زمینی سرخ‌کرده',e:35,s:8,c:0xffd24a,i:'🍟'},hotdog:{n:'هات‌داگ',e:45,s:12,c:0xd98a4a,i:'🌭'},rot:{n:'غذای خراب',e:0,c:0x6b7a3a,i:'🤢'}};
for(const k in ADD){ITEMS[k]=ADD[k];ICON[k]=ADD[k].i}
const RECIPES=[['d1',['bread','meat','lettuce','tomato']],['d0',['dough','cheese','tomato']],['sandwich',['bread','lettuce','tomato','cheese']],['hotdog',['bread','sausage']],['fries',['potato']],['grill',['fish']],['omelet',['egg']]];
openCook=h=>{const b=panel('اجاق');note(b,'مواد را از سوپرمارکت بگیر و ترکیب کن.');const g=cards(b);for(const[out,need]of RECIPES){const has=need.every(k=>st.bag[k]>0);
card(g,ITEMS[out].i||'🍳',ITEMS[out].n,need.map(k=>(st.bag[k]>0?'✓':'✗')+ITEMS[k].n).join(' + '),()=>{if(!need.every(k=>st.bag[k]>0))return say('مواد کافی نداری');for(const k of need)st.bag[k]--;close_();save();
cooking={out,at:now};mode='cook';st.x=h.stove.x+.1;st.z=h.stove.z;heading=PI/2;pan.position.set(h.stove.x+1.2,1.28,h.stove.z);inPan.material.color.setHex(ITEMS[need[need.length>1?1:0]].c);say('دارد می‌پزد...',5)})}};
/* food spoils only in the backpack, the fridge keeps it */
const PERISH=['d0','d1','d2','d3','d4','d5','sandwich','melon','cheese','milk','cake','fish','egg','grill','omelet','berry','lettuce','tomato','meat','dough','sausage','hotdog','fries'],SPOIL=600;
let ageT=0;function spoilTick(dt){if((ageT+=dt)<1)return;const s=ageT;ageT=0;for(const k of PERISH){if(!(st.bag[k]>0)){delete st.age[k];continue}st.age[k]=(st.age[k]||0)+s;
if(st.age[k]>SPOIL){st.bag.rot=(st.bag.rot||0)+st.bag[k];st.bag[k]=0;delete st.age[k];save();say('🤢 '+(ITEMS[k]?.n||'غذا')+' توی کوله خراب شد. غذاها را در یخچال بگذار',5)}}}
function openFridge(){const b=panel('🧊 یخچال');note(b,'داخل یخچال (خراب نمی‌شود):');let any=0;
const line=(k,n,label_,fn,all)=>{const r=el('div',undefined,'row'),a=el('span');r.append(el('span',(ITEMS[k].i||'🍽️')+' '+ITEMS[k].n+' × '+fa(n)+foodInfo(k)),a);a.append(el('button',label_,'',fn));b.append(r)};
for(const k in st.fridge)if(st.fridge[k]>0&&ITEMS[k]){any=1;line(k,st.fridge[k],'برداشتن',()=>{st.fridge[k]--;st.bag[k]=(st.bag[k]||0)+1;save();openFridge()})}if(!any)note(b,'خالی است.');
note(b,'توی کوله (بزن تا برود داخل یخچال):');for(const k in st.bag){const n=st.bag[k];if(!n||!ITEMS[k]||k==='cup'||k==='water')continue;
if(k==='rot'){btn(b,'🗑️ دور ریختن غذای خراب ('+fa(n)+')',()=>{st.bag.rot=0;save();openFridge()},'x');continue}
line(k,n,'بگذار',()=>{st.fridge[k]=(st.fridge[k]||0)+n;st.bag[k]=0;delete st.age[k];save();openFridge()})}}
USE.fridge=['یخچال',openFridge];
const _eat2=eat;eat=k=>{if(k==='rot')return say('🤢 خراب شده، نمی‌شود خوردش. از یخچال دورش بریز');_eat2(k)};
/* the house: porch, path, fence, flowers, shutters, lamps */
{const G=grp(sc,0,0,0);for(const h of myHomes){const{x,z,n}=h,trim=n?0x4a6fae:0xc0563f;
flatT(16,12,TM_('wood',0xf0d9b8),x,z,.065,2.5,G);for(let i=0;i<5;i++)mesh(Bx(1.5,.08,.8),M(0xcfc7b8),G,x,.05,z-7.1-i*1.05);
for(const s of[-1,1]){for(let i=0;i<10;i++){const px=x+s*(1.7+i*.75);mesh(Bx(.18,.85,.1),M(0xffffff),G,px,.45,z-9.7);mesh(new T.ConeGeometry(.13,.18,4),M(0xffffff),G,px,.97,z-9.7)}mesh(Bx(6.9,.1,.08),M(0xffffff),G,x+s*5.1,.62,z-9.7);
mesh(Bx(3.4,.35,.6),M(0x9a5a3a),G,x+s*4.8,.18,z-6.7);for(let i=0;i<9;i++){mesh(S(.17),M(0x4fa04a),G,x+s*(3.4+i*.35),.45,z-6.7);mesh(S(.11),M([0xff6fa0,0xffd23d,0xb58cff][i%3]),G,x+s*(3.4+i*.35),.64,z-6.75)}
mesh(Cy(.07,.09,2.4,8),M(0x33333d),G,x+s*1.6,1.2,z-9.7);mesh(S(.22),lampM,G,x+s*1.6,2.55,z-9.7);
mesh(S(.8),M(0x5aab4c),G,x+s*9,.5,z+4,1,.8,1);mesh(S(.6),M(0x6cbc55),G,x+s*9,.45,z+2.8)}
mesh(Bx(.12,1,.12),M(0x6b625c),G,x+5.8,.5,z-10.4);mesh(Bx(.7,.45,.45),M(trim),G,x+5.8,1.2,z-10.4);mesh(Bx(.06,.4,.2),M(0xe0453a),G,x+6.2,1.5,z-10.4);
for(const sx of[-4,2])for(const s of[-1,1])mesh(Bx(.4,1.45,.1),M(trim),h.sides.back,sx+s*1.3,2.2,5.7);
for(const s of[-1,1]){mesh(Bx(.28,.28,11.9),M(trim),G,x+s*8,.14,z);for(let i=-4;i<=4;i++)mesh(Bx(.34,.34,.34),M(0xfff4c2),G,x+s*8,2.2,z+i*1.3)}}
bake(G)}
/* big bathtub */
{for(const h of myHomes){const g=h.f.bath;if(!g)continue;for(const c of g.children)c.visible=false;const X=-.4,Z=-3.1,white=F(0xffffff,100);
mesh(Cy(1,.85,.95,36),white,g,X,.5,Z,1.85,1,1);mesh(new T.TorusGeometry(1,.09,12,40),white,g,X,.98,Z,1.85,1,1).rotation.x=PI/2;
mesh(Cy(.93,.93,.05,36),new T.MeshPhongMaterial({color:0x7fd4ff,transparent:true,opacity:.75,shininess:120}),g,X,.93,Z,1.85,1,1);
for(const a of[-1,1])for(const b of[-.6,.6])mesh(S(.14),F(0xffc61f,90),g,X+a*1.3,.1,Z+b);
for(let i=0;i<34;i++){const a=i*2.4,r=.45+(i%5)*.1;mesh(S(.1+(i%3)*.05),F(0xffffff,40),g,X+Math.cos(a)*r*1.7,.98,Z+Math.sin(a)*r*.9)}
mesh(Cy(.05,.05,2.4,8),F(0xc7ccd6,100),g,X-1.95,1.2,Z-.5);mesh(Bx(.7,.06,.06),F(0xc7ccd6,100),g,X-1.65,2.4,Z-.5);mesh(new T.ConeGeometry(.24,.2,16),F(0xc7ccd6,100),g,X-1.32,2.32,Z-.5);
const duck=grp(g,X+1.2,1.05,Z+.3);mesh(S(.17),F(0xffd21f,60),duck,0,0,0,1.25,.85,1);mesh(S(.11),F(0xffd21f,60),duck,.12,.17,0);mesh(new T.ConeGeometry(.05,.13,6),F(0xff8a1f),duck,.26,.16,0).rotation.z=-PI/2}}
Object.assign(FBOX,{bath:[-.4,-3.1,1.9,1.05]});SPOT.bath=[-.4,-1.6];
const bubbles=[...Array(16)].map(()=>{const m=mesh(S(.11),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.6}),sc,0,-9,0);return m}),bathDrops=[...Array(20)].map(()=>mesh(S(.035),new T.MeshBasicMaterial({color:0x9fdcff}),sc,0,-9,0));
let bathT=0,bathAt2=-999;
function endBath(){mode='';const h=home_(),o=offs('bath');st.x=h.x-.4+o[0];st.z=h.z-1.4+o[1];for(const b of bubbles.concat(bathDrops))b.position.y=-9;if(now-bathT>8&&now-bathAt2>240){bathAt2=now;feed(10);say('🛁 تمیز و سرحال شدی! ۱۰ انرژی')}save()}
USE.bath=['حمام',()=>{const h=home_();mode='bathing';riding=false;bathT=now;const o=offs('bath');st.x=h.x-.4+o[0];st.z=h.z-3.1+o[1];heading=0;say('🛁 آخیش! برای بیرون آمدن دکمه را بزن',4)}];
/* piano you can play */
const keys_=[['دو',261.6],['ر',293.7],['می',329.6],['فا',349.2],['سل',392],['لا',440],['سی',493.9],['دو',523.3]];let hitAt=-9,song=null;
const noteSp=[0,1,2,3].map(()=>{const s=label('',0,-9,0,.8);s.set('🎵');s.visible=false;return{s,at:-9}});let noteN=0;
function playKey(i){tone(keys_[i][1],1.1,.22,'triangle');tone(keys_[i][1]*2,.6,.05,'sine');hitAt=now;const n=noteSp[noteN++%4];n.at=now;n.x=st.x-1+i*.28}
function openPiano(){const h=home_();mode='piano';riding=false;const po=offs('piano');st.x=h.x-3.3+po[0];st.z=h.z-2.65+po[1];heading=PI;st.cam=.5;song=null;
const b=panel('🎹 پیانو',()=>{song=null;if(mode==='piano')mode=''});$('veil').className='low';const r=el('div',undefined,'piano');keys_.forEach((k,i)=>{const e=el('button',k[0]);e.onpointerdown=()=>{playKey(i);e.className='on';setTimeout(()=>e.className='',180)};r.append(e)});b.append(r);
btn(b,'🎶 آهنگ خودکار',()=>{song={i:0,at:now,n:[0,0,4,4,5,5,4,3,3,2,2,1,1,0,4,4,3,3,2,2,1]}},'w')}
USE.piano=['پیانو',openPiano];
{for(const h of myHomes){const g=h.f.piano;if(!g)continue;const blk=F(0x17141a,120),X=-3.3;mesh(Bx(1.9,.06,.75),blk,g,X,1.75,-3.95).rotation.x=-.35;mesh(Bx(.9,.5,.04),F(0xfffdf4,20),g,X,1.55,-3.48).rotation.x=-.25;
for(const s of[-.85,.85])mesh(Cy(.07,.05,1,10),blk,g,X+s,.5,-3.2);mesh(Bx(.9,.14,.45),F(0x8a1f3c,40),g,X,.7,-2.65);for(const s of[-.38,.38])mesh(Cy(.04,.04,.65,8),blk,g,X+s,.33,-2.65);
for(const s of[-.75,.75]){mesh(Cy(.04,.07,.3,8),F(0xffc61f,90),g,X+s,1.75,-3.75);mesh(S(.06),new T.MeshBasicMaterial({color:0xffb020}),g,X+s,1.98,-3.75,1,1.6,1)}}}
/* clinic bed: lie down for a paid while */
const BED={x:-25.8,z:9.6};{const g=grp(sc,BED.x,0,BED.z);mesh(Bx(1.9,.5,3.6),M(0xffffff),g,0,.55,0);mesh(Bx(1.7,.22,3.4),M(0xbfe3ff),g,0,.9,0);mesh(Bx(1.3,.22,.7),M(0xffffff),g,0,1.05,1.3);
for(const a of[-.85,.85])for(const b of[-1.65,1.65]){mesh(Cy(.07,.07,.35,8),M(0x9aa0ac),g,a,.17,b);mesh(Cy(.05,.05,2.9,8),M(0x9aa0ac),g,a*1.35,1.45,b*1.15)}mesh(Bx(2.6,.14,4),M(0xe9f4ff),g,0,2.95,0);mesh(Bx(.2,.7,.05),M(0xe0453a),g,0,3.4,-2);mesh(Bx(.7,.2,.05),M(0xe0453a),g,0,3.4,-2);label('تخت درمانگاه',0,4.2,0,3,g)}
circles.push([BED.x,BED.z,1.2]);let rest_=null;
function endRest(msg){mode='';rest_=null;st.x=BED.x+2.2;st.z=BED.z;say(msg||'از تخت بلند شدی');save()}
function openClinic(){const b=panel('🏥 درمانگاه');note(b,'روی تخت دراز بکش؛ هر ۵ ثانیه ۱ انرژی. اگر زودتر بلند شوی بقیه‌ی وقت و پول می‌سوزد.');for(const[m,p]of[[5,8],[10,14]])btn(b,fa(m)+' دقیقه — '+fa(p)+' سکه',()=>{if(st.coins<p)return say('سکه کافی نیست');st.coins-=p;gain(0);close_();rest_={end:now+m*60,next:now+5};mode='rest';riding=false;st.x=BED.x;st.z=BED.z-1.55;heading=PI;say('استراحت کن...')},'w')}
/* waiter: stand at the counter, customers come to you */
const WAIT={x:-20,z:-16.3},counter=grp(sc,WAIT.x,0,WAIT.z+1.1);mesh(Bx(3.2,1,.7),M(0x8a5a36),counter,0,.5,0);mesh(Bx(3.4,.12,.9),M(0xfff4dc),counter,0,1.06,0);counter.visible=false;
const bubble=label('',0,4.3,0,3.4,guest.g);
function nextGuest(){wjob.f=MENU[Math.floor(Math.random()*MENU.length)];wjob.phase='come';wjob.at=now;guest.g.visible=true;guest.g.position.set(WAIT.x,0,WAIT.z+9);guest.g.rotation.y=PI;bubble.visible=false}
function startShift(){wjob={n:0};riding=false;st.x=WAIT.x;st.z=WAIT.z;heading=0;st.cam=PI;counter.visible=true;nextGuest();ui();say('پشت پیشخوان بایست. مشتری‌ها می‌آیند',4)}
function endShift(msg){wjob=null;counter.visible=false;guest.g.visible=false;ui();if(msg)say(msg,4)}
function serve(){const f=wjob.f;wjob.n++;wjob.phase='go';wjob.at=now;bubble.set('😋 ممنون!','#d9ffd9');gain(8);did('serve');mode='cheer';mt=now;say(f.n+' را تحویل دادی! ۸ سکه')}
function shiftTick(dt){if(!wjob){counter.visible=false;return}if(wjob.f===undefined)return endShift();const g=guest.g.position;
if(wjob.phase==='come'){g.z=Math.max(WAIT.z+2.6,g.z-3.2*dt);guest.b.position.y=Math.abs(Math.sin(now*9))*.12;if(g.z<=WAIT.z+2.6){wjob.phase='wait';guest.b.position.y=0;bubble.visible=true;bubble.set((wjob.f.i||'🍽️')+' '+wjob.f.n+' لطفاً','#fff6c9');tone(660,.2,.15,'sine')}}
else if(wjob.phase==='go'){if(now-wjob.at>1.2){g.z+=4*dt;guest.g.rotation.y=0}if(g.z>WAIT.z+9){if(wjob.n>=5)endShift('🎉 شیفت تمام شد! ۵ مشتری راضی');else nextGuest()}}}
/* phone */
function ring(){$('bPhone').className='rnd ring';try{navigator.vibrate?.([250,120,250,120,250])}catch(e){}tone(1175,.18,.2,'square');tone(1568,.25,.2,'square',.2)}
let phoneOpen=false;
function badge(){$('bPhone').textContent=st.unread?'📱'+fa(st.unread):'📱';if(!st.unread)$('bPhone').className='rnd'}
function addSms(f,t){st.sms.push({f,t:String(t).slice(0,120)});while(st.sms.length>30)st.sms.shift();if(f!=='me'){if(phoneOpen){ring();$('bPhone').className='rnd'}else{st.unread++;ring();say('📱 پیامک تازه داری!',5)}}badge();save();if(phoneOpen)openPhone()}
function sendSms(t){if(!online||!online.peers.size)return say('دوستت باید در اتاق باشد');for(const id of online.peers.keys())net({t:'sms',to:id,text:t});addSms('me',t)}
function openPhone(){phoneOpen=false;const b=panel('📱 گوشی',()=>{phoneOpen=false});phoneOpen=true;st.unread=0;badge();
if(!st.sms.length)note(b,'پیامکی نداری.');for(const m of st.sms.slice(-12)){const e=note(b,m.t);e.className='sms '+m.f}
if(online&&online.peers.size){const i=el('input');i.placeholder='پیامک به دوستت';i.maxLength=120;b.append(i);btn(b,'ارسال ✉️',()=>{const t=i.value.trim();if(t)sendSms(t)},'w');for(const t of['کجایی؟','بیا خانه‌ی من','بریم دوئل 🎯'])btn(b,t,()=>sendSms(t))}
else note(b,'برای پیامک دادن، دوستت باید در اتاق آنلاین باشد.')}
$('bPhone').onclick=openPhone;
/* delivery: the courier waits at the door */
const _courier=courierTick;courierTick=()=>{const d=st.deliv;if(!d)return void(courier.g.visible=false);const h=home_();
if((Date.now()-d.at)/1000>=d.dur){courier.g.visible=true;courier.g.position.set(h.x,0,h.z-7.3);courier.g.rotation.y=0;if(!d.here){d.here=true;addSms('sys','🛵 پیک دم در خانه است: '+ITEMS[d.k].n+'. بیا تحویل بگیر');save()}return}
_courier()};
function takeDelivery(){const d=st.deliv;if(!d||!d.here)return;st.bag[d.k]=(st.bag[d.k]||0)+1;st.deliv=null;courier.g.visible=false;mode='cheer';mt=now;say(ITEMS[d.k].n+' را تحویل گرفتی!');save()}
const _rest=openRestaurant;openRestaurant=()=>{_rest();if(order||st.job>=0||wjob)return;const b=$('panel');note(b,'بیرون‌بر (مستقیم توی کوله):');const g=cards(b);MENU.forEach((f,i)=>card(g,dishShot(i),f.n,fa(f.p)+' سکه · سیری +'+fa(f.e),()=>{if(st.coins<f.p)return say('سکه کافی نیست');st.coins-=f.p;st.bag['d'+i]=(st.bag['d'+i]||0)+1;gain(0);say(f.n+' رفت توی کوله')}))};
/* flying skin */
SKINS.push({n:'پرنده‌ی آسمان',p:600,hat:'band',col:[0x5ad1e6,0x2f8fae],pw:'fly',wings:1,d:'۱۰ ثانیه پرواز، هر ۶۰ ثانیه'});
const _wear=wear;wear=(rig,i)=>{_wear(rig,i);if(SKINS[rig.skin].wings){const w=grp(rig.torso,0,.4,-.34);rig.acc.push(w);rig.wings=[-1,1].map(s=>{const p=grp(w,s*.1,0,0);for(let k=0;k<4;k++)mesh(S(.3),F(k%2?0xffffff:0xbfeaff,60),p,s*(.3+k*.27),.12-k*.13,0,1.5-k*.18,.55,.12).rotation.z=s*(.35-k*.12);return p})}else rig.wings=null};
let flying=false,flyEnd=0,flyNext=0;
function land(){flying=false;collide(st,.5)}
$('fly').onpointerdown=e=>{e?.preventDefault?.();if(flying)return land();if(now<flyNext)return say('بال‌ها هنوز خسته‌اند: '+fa(Math.ceil(flyNext-now))+' ثانیه');if(mode&&mode!=='cheer'||driving||duel)return say('الان نمی‌شود');flying=true;riding=false;mode='';flyEnd=now+10;flyNext=now+60;tone(400,.5,.15,'sine',0,1200)};
function flyTick(){if(flying&&(power()!=='fly'||now>=flyEnd||driving||mode))land();const e=$('fly');e.style.display=power()==='fly'&&!duel?'block':'none';
const t=flying?'فرود '+fa(Math.ceil(flyEnd-now)):now<flyNext?'⏳'+fa(Math.ceil(flyNext-now)):'🪽 پرواز';if(e.textContent!==t)e.textContent=t;
const rigs=[me,...(online?[...online.peers.values()].map(p=>p.rig):[])];for(const r of rigs)if(r.wings){const up=r.body.position.y>.6,a=Math.sin(now*(up?13:2))*(up?.7:.12);r.wings[0].rotation.y=a;r.wings[1].rotation.y=-a}}
/* poses */
const _pose2=pose;pose=(rig,m,c,moving,w,air)=>{if(rig.gun)rig.gun.visible=m==='gun';if(m==='rest')return _pose2(rig,'sleep',c,false,w,air);
if(m==='piano'||m==='bathing'){_pose2(rig,'sit',c,false,w,air);if(m==='bathing'){rig.body.position.y=-.62;rig.disc.visible=false;const s=Math.sin(now*3);rig.AL.sh.rotation.set(-.4+s*.3,0,.7);rig.AR.sh.rotation.set(-2.3,0,-.3+Math.sin(now*9)*.25)}
else{const k=rig===me?Math.max(0,1-(now-hitAt)*5):Math.max(0,Math.sin(now*9));rig.AL.sh.rotation.set(-1.1+Math.sin(now*7)*.08,0,.2+k*.1);rig.AR.sh.rotation.set(-1.1-k*.25,0,-.2-k*.1);rig.AL.el.rotation.x=rig.AR.el.rotation.x=-.5;rig.body.rotation.y=Math.sin(now*2)*.08}return}
_pose2(rig,m==='gun'?'':m,c,moving,w,air);if(m==='gun'){rig.AL.sh.rotation.set(-1.35,0,-.25);rig.AR.sh.rotation.set(-1.4,0,.15);rig.AL.el.rotation.x=rig.AR.el.rotation.x=-.3}};
/* natural rain: a soft continuous hiss with single drops */
let rainN=null;
function rainSound(dt){const on=!!ac&&soundOn&&weather()==='rain'&&!duel;
if(on&&!rainN){const buf=ac.createBuffer(1,ac.sampleRate*4,ac.sampleRate),d=buf.getChannelData(0);let last=0;for(let i=0;i<d.length;i++){last=last*.6+(Math.random()*2-1)*.4;d[i]=last}
const src=ac.createBufferSource(),hp=ac.createBiquadFilter(),lp=ac.createBiquadFilter(),g=ac.createGain();src.buffer=buf;src.loop=true;hp.type='highpass';hp.frequency.value=500;lp.type='lowpass';lp.frequency.value=5200;g.gain.setValueAtTime(.001,ac.currentTime);g.gain.exponentialRampToValueAtTime(.09,ac.currentTime+2);src.connect(hp);hp.connect(lp);lp.connect(g);g.connect(ac.destination);src.start();rainN={src,g}}
else if(!on&&rainN){try{rainN.src.stop()}catch(e){}rainN=null}
if(on&&Math.random()<dt*14)tone(1400+Math.random()*2600,.035,.006+Math.random()*.012,'sine',0,700)}
function morning(){if(night<=.3)return;const p=((Date.now()/1000+st.dayShift)%600)/600;st.dayShift=(st.dayShift+((1.02-p)%1)*600)%600;save()}
/* actions */
const _act2=action;action=()=>{if(duel)return null;const near=(x,z,r)=>Math.hypot(st.x-x,st.z-z)<r;
if(mode==='bathing')return['بیرون آمدن',endBath];if(mode==='piano')return null;if(mode==='rest')return['بلند شدن',()=>endRest()];
if(wjob){if(wjob.phase==='wait'&&near(WAIT.x,WAIT.z,3.5))return['تحویل سفارش',serve];if(near(WAIT.x,WAIT.z,3.5))return['پایان شیفت',()=>endShift('شیفت را تمام کردی')]}
if(st.deliv?.here){const h=home_();if(near(h.x,h.z-6.5,2.8))return['تحویل گرفتن',takeDelivery]}
if(mode===''&&(near(clinic.x,clinic.z,2.6)||near(BED.x,BED.z,2.6)))return['درمانگاه',openClinic];
return _act2()};
function lifeTick(dt){spoilTick(dt);shiftTick(dt);flyTick();rainSound(dt);
if(st.tired>0){const d=Math.min(st.tired,dt*.2);st.tired-=d;st.energy=Math.max(EMIN,st.energy-d)}
if(rest_){if(mode!=='rest')rest_=null;else if(now>=rest_.end)endRest('وقت استراحت تمام شد');else if(now>=rest_.next){rest_.next+=5;feed(1)}
if(rest_){const s=Math.ceil(rest_.end-now);$('goal').textContent='🏥 استراحت: '+clock(s)}}
if(mode==='bathing'){const h=home_();bubbles.forEach((b,i)=>{const k=(now*.45+i/16)%1;const o=offs('bath');b.position.set(h.x+o[0]-.4+Math.sin(i*2.7)*1.4+Math.sin(now*2+i)*.1,1+k*1.6,h.z+o[1]-3.1+Math.cos(i*1.9)*.7);b.scale.setScalar(.5+k*.8)});
bathDrops.forEach((d,i)=>{const k=(now*1.8+i/20)%1;const o=offs('bath');d.position.set(h.x+o[0]-1.72+Math.sin(i*5)*.18,2.25-k*1.3,h.z+o[1]-3.6+Math.cos(i*3)*.18)})}
if(song&&mode==='piano'&&now>=song.at){if(song.i>=song.n.length)song=null;else{playKey(song.n[song.i]);song.at=now+(song.i%7===6?.8:.4);song.i++}}
for(const n of noteSp){const u=now-n.at;n.s.visible=u<1.4;if(n.s.visible){const h=home_();n.s.position.set(n.x,2.2+u*1.3,h.z-3.3+offs('piano')[1])}}
}
function lifeCam(){const h=home_();if(mode==='bathing'){const o=offs('bath');cam.position.set(h.x+o[0]+1.5,5.2,h.z+o[1]+2.4);cam.lookAt(h.x+o[0]-.4,1,h.z+o[1]-3.1)}if(mode==='piano'){const o=offs('piano');cam.position.set(h.x+o[0]-.6,4.6,h.z+o[1]+.4);cam.lookAt(h.x+o[0]-3.3,.6,h.z+o[1]-3)}}
