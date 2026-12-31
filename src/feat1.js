/* ---------- fish album, bus stops, door bells ---------- */
const FISH=[['کپور','#6fb7e8',26,20,40],['قزل‌آلا','#e8928a',20,25,45],['سوف','#8fbf5a',16,20,50],['گربه‌ماهی','#8a7a6a',12,40,80],['اردک‌ماهی','#4f8f6a',10,45,90],['ماهی قرمز','#ff7a2a',8,8,15],['ماهی خاویار','#5a6b8c',5,80,160],['ماهی طلایی','#ffc21f',3,15,30]];
Object.assign(st,{album:{},albumDone:false});
function catchSpecies(gold){let i=7;if(!gold){let r=Math.random()*97;for(i=0;i<6&&(r-=FISH[i][2])>0;i++);}
const f=FISH[i],size=Math.round(f[3]+Math.random()*(f[4]-f[3])),old=st.album[i];st.album[i]={n:(old?.n||0)+1,max:Math.max(old?.max||0,size)};
let t='🐟 '+f[0]+' · '+fa(size)+' سانت'+(old?'':' · تازه در آلبوم!');
if(!st.albumDone&&Object.keys(st.album).length===FISH.length){st.albumDone=true;st.coins+=300;t='🏆 آلبوم ماهی کامل شد! ۳۰۰ سکه جایزه'}
ui();save();say(t,5)}
const _pullA=pull_;pull_=()=>{const bite=fsh&&fsh.phase==='bite';_pullA();if(bite){catchSpecies(!!fsh.gold)}};
function openAlbum(){const b=panel('📘 آلبوم ماهی');note(b,fa(Object.keys(st.album).length)+' از '+fa(FISH.length)+' گونه · کامل کنی ۳۰۰ سکه می‌گیری');
FISH.forEach((f,i)=>{const a=st.album[i],r=el('div',undefined,'row'),n=el('b',a?'🐟 '+f[0]:'❔ ناشناخته');n.style.color=a?f[1]:'#999';r.append(n,el('span',a?fa(a.n)+' بار · بزرگ‌ترین '+fa(a.max)+' سانت':'هنوز نگرفته‌ای'));b.append(r)})}
/* bus stops */
const STOPS=[['مرکز شهر',-6,8],['محله‌ی خانه‌ها',6,45],['آبگیر',42,47],['غرب شهر',-49,6],['شرق شهر',49,-6],['شمال شهر',7,-60],['جنوب شهر',7,74]];
for(const[n,x,z]of STOPS){const g=grp(sc,x,0,z),m=F(0x2f7fd6,50),w=F(0xffffff,30);for(const a of[-1.3,1.3])mesh(Cy(.07,.07,2.6,8),m,g,a,1.3,.6);mesh(Bx(3,.14,1.6),m,g,0,2.65,.15);mesh(Bx(2.7,1.3,.08),new T.MeshPhongMaterial({color:0xbfe8ff,transparent:true,opacity:.45}),g,0,1.6,.68);mesh(Bx(2.2,.12,.5),F(0x9a5a3a),g,0,.55,.4);
mesh(Cy(.06,.06,2.4,8),F(0x555a66),g,1.9,1.2,-.3);mesh(Cy(.4,.4,.08,18),F(0xffc61f,60),g,1.9,2.5,-.3).rotation.x=PI/2;label('🚌 '+n,0,3.4,0,2.8,g)}
const bus=grp(sc,0,0,0);{const y=F(0xf2a21f,60),gl=F(0x9fe6ff,120),bk=F(0x22222a,20);mesh(Bx(4.6,1.9,2),y,bus,0,1.5,0);mesh(Bx(4.3,.7,2.04),gl,bus,0,1.9,0);mesh(Bx(4.7,.18,2.05),F(0xffffff),bus,0,2.5,0);for(const x of[-1.5,1.5])for(const z of[-1,1])mesh(Cy(.45,.45,.25,16),bk,bus,x,.45,z).rotation.x=PI/2}bus.visible=false;
let ride_=null;
function takeBus(i){if(st.coins<2)return say('بلیت ۲ سکه است');st.coins-=2;gain(0);close_();const s=STOPS[i];ride_={t:now,i,moved:false,x:st.x,z:st.z};mode='bus';riding=false;running=false;runUI();bus.visible=true;say('🚌 اتوبوس آمد...')}
function openBus(){const b=panel('🚌 ایستگاه اتوبوس');note(b,'کجا برویم؟ بلیت: ۲ سکه');STOPS.forEach((s,i)=>{if(Math.hypot(st.x-s[1],st.z-s[2])>5)btn(b,s[0],()=>takeBus(i),'w')})}
TICKS.push(()=>{if(!ride_){if(mode==='bus')mode='';return}const u=now-ride_.t,s=STOPS[ride_.i];mode='bus';
if(u<1.4)bus.position.set(ride_.x-14*(1-u/1.4),0,ride_.z-2.2);else{if(!ride_.moved){ride_.moved=true;st.x=s[1];st.z=s[2]-1;tone(330,.4,.12,'square',0,440)}bus.position.set(s[1]+(u-1.4)*(u-1.4)*9,0,s[2]-3.2)}
if(u>2.8){ride_=null;bus.visible=false;mode='';say('رسیدیم: '+s[0])}});
/* door bells */
const bells=myHomes.map(h=>{const x=h.x+2.1,z=h.z-6.5,g=grp(sc,x,0,z);mesh(Cy(.05,.07,1.5,8),F(0x6b625c),g,0,.75,0);mesh(Bx(.32,.42,.14),F(0xfff4dc,40),g,0,1.6,0);mesh(S(.08),F(0xe0453a,90),g,0,1.6,-.09);label('🔔',0,2.3,0,.8,g);return{x,z,h}});
let bellAt=-9,doorUntil=[0,0];
const dingDong=()=>{tone(784,.35,.22,'sine');tone(622,.6,.22,'sine',.35)};
function pressBell(n){if(now<bellAt)return;bellAt=now+4;dingDong();if(online&&n!==myN()){net({t:'bell',h:n});say('🔔 زنگ زدی. منتظر باش در را باز کند')}else say('🔔 دینگ دونگ!')}
const _rcB=receive;receive=d=>{if(online&&d.from){const p=online.peers.get(d.from);if(p&&d.t==='bell'&&d.h===myN()){dingDong();try{navigator.vibrate?.(200)}catch(e){}
if(panelOpen)return say('🔔 '+p.name+' دم در است',5);const b=panel('🔔 زنگ در');note(b,p.name+' دم در خانه‌ات است.');btn(b,'🚪 در را باز کن',()=>{net({t:'open',to:d.from,h:myN()});doorUntil[myN()]=now+5;close_();say('در را باز کردی')},'w');btn(b,'بعداً',close_,'x');return}
if(p&&d.t==='open'&&(d.h===0||d.h===1)){const h=myHomes[d.h];doorUntil[d.h]=now+5;if(Math.hypot(st.x-h.x,st.z-(h.z-6))<6&&(mode===''||mode==='cheer')){st.x=h.x;st.z=h.z-3.5;heading=0;st.cam=PI}return say('🚪 '+p.name+' در را باز کرد. بفرما تو!',4)}}_rcB(d)};
TICKS.push(()=>{for(const S_ of shells)if(now<doorUntil[S_.h.n])S_.door.rotation.y=1.75});
const _actF=action;action=()=>{const a=_actF();if(a||mode!==''||duel||driving||flying)return a;
if(STOPS.some(s=>Math.hypot(st.x-s[1],st.z-s[2])<2.6))return['🚌 اتوبوس',openBus];
const l=bells.find(b=>Math.hypot(st.x-b.x,st.z-b.z)<1.7);return l?['🔔 زنگ',()=>pressBell(l.h.n)]:null};
const _funF=openFun;openFun=()=>{_funF();btn($('panel'),'📘 آلبوم ماهی',openAlbum,'w')};$('bFun').onclick=openFun;
