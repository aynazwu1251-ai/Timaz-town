/* ---------- house shell (door wall, windows, roof), thirst, cups, breakage and repair ---------- */
Object.assign(st,{water:100,broken:{},repair:null,repairs:[],wearT:0});
FURN.push(['wall','دیوار و در',60],['win','پنجره‌ها',30],['roof','سقف',90]);Object.assign(FIC,{wall:'🚪',win:'🪟',roof:'🏠'});
const shells=myHomes.map(h=>{const{x,z,n}=h,col=n?0xbfe3ff:0xffe0c2,mk=k=>{const g=grp(sc,x,0,z);g.visible=false;h.f[k]=g;return g};
const wall=mk('wall');for(const s of[-1,1]){mesh(Bx(6.9,3.4,.25),M(col),wall,s*4.55,1.7,-6);mesh(Bx(.14,2.8,.34),M(0xffffff),wall,s*1.12,1.4,-6)}mesh(Bx(2.2,.7,.25),M(col),wall,0,3.05,-6);
const door=grp(wall,-1.05,0,-6);mesh(Bx(2.1,2.65,.14),M(0x8a5a36),door,1.05,1.33,0);mesh(S(.11),M(0xffd34d),door,1.8,1.3,-.12);mesh(S(.11),M(0xffd34d),door,1.8,1.3,.12);
const win=mk('win'),front=grp(win,0,0,0),winL=grp(win,0,0,0),winR=grp(win,0,0,0);for(const s of[-1,1]){windowAt(s*4.5,1.9,-6.16,2.2,1.3,-1,front);const p=s<0?winL:winR;
mesh(Bx(.08,1.2,2.6),new T.MeshBasicMaterial({color:0xbfe8ff,transparent:true,opacity:.35,depthWrite:false}),p,s*8,2.75,0);for(const d of[-1.35,0,1.35])mesh(Bx(.2,1.4,.12),M(0xffffff),p,s*8,2.75,d);for(const y of[2.12,3.42])mesh(Bx(.2,.14,2.82),M(0xffffff),p,s*8,y,0)}
const roof=mk('roof'),rc=n?0x4a6fae:0xc0563f;for(const a of[-1,1])for(const b of[-1,1])mesh(Bx(.3,4.65,.3),M(0xffffff),roof,a*8,2.33,b*6);mesh(Bx(16.8,.2,12.8),M(0xffffff),roof,0,4.75,0);
const ext={front:grp(roof,0,0,0),back:grp(roof,0,0,0),left:grp(roof,0,0,0),right:grp(roof,0,0,0)};mesh(Bx(16.2,1.25,.25),M(col),ext.front,0,4.03,-6);mesh(Bx(16.2,1.05,.3),M(col),ext.back,0,4.13,6);
for(const s of[-1,1]){const p=s<0?ext.left:ext.right;for(const d of[-1,1])mesh(Bx(.3,2.55,4.59),M(col),p,s*8,3.38,d*3.705);mesh(Bx(.3,1.23,2.82),M(col),p,s*8,4.04,0)}
mesh(new T.PlaneGeometry(16,12),new T.MeshBasicMaterial({color:0xfff3df}),roof,0,4.63,0).rotation.x=PI/2;for(const a of[-3.5,3.5]){mesh(Cy(.55,.55,.06,20),new T.MeshBasicMaterial({color:0xffe27a}),roof,a,4.6,0);mesh(S(.22),new T.MeshBasicMaterial({color:0xfffbe0}),roof,a,4.55,0)}
const top=mesh(new T.ConeGeometry(11.8,3,4),M(rc),roof,0,6.36,0);top.rotation.y=PI/4;top.scale.z=.77;mesh(Bx(.8,1.8,.8),M(0x9a5b48),roof,3,6.45,1.5);
return{h,wall,door,win,front,winL,winR,ext,roof,open:0}});
const listOf=n=>{const mine=myN();if(n===mine)return st.furn;if(online)for(const p of online.peers.values())if(p.h===n)return p.furn;return{}};
const _sh=showHomes;showHomes=()=>{_sh();for(const h of myHomes){const l=listOf(h.n);if(l.wall)for(const s of[-1,1])furnBoxes.push([h.x+s*4.55,h.z-6,3.45,.16]);h.sign.position.y=l.roof?8.7:5}};
/* thirst */
ITEMS.cup={n:'لیوان خالی',p:2,e:0,c:0xeef6ff,i:'🥤'};ITEMS.water={n:'لیوان آب',e:0,c:0x6fd3ff,i:'💧'};ICON.cup='🥤';ICON.water='💧';
const WET={juice:25,milk:20,melon:25};
const drinkUp=n=>{st.water=Math.min(100,st.water+n)};
const _eat=eat;eat=k=>{if(k==='cup')return say('لیوان خالی است. لب آبگیر پرش کن');if(k==='water'){if(!st.bag.water)return;st.bag.water--;st.bag.cup=(st.bag.cup||0)+1;drinkUp(40);tone(520,.3,.15,'sine',0,880);save();return say('💧 آب خوردی. لیوان خالی برگشت توی کوله',4)}
const had=st.bag[k]||0;_eat(k);if(WET[k]&&(st.bag[k]||0)<had){drinkUp(WET[k]);save()}};
function openWater(){const b=panel('لب آب');note(b,'تشنگی: '+fa(Math.round(st.water))+' از '+fa(100));
btn(b,'💧 آب خوردن',()=>{drinkUp(35);mode='cheer';mt=now;splash(58,60);save();close_();say('چه آب خنکی!')},'w');
const n=st.bag.cup||0;if(n)btn(b,'🥤 پر کردن '+fa(n)+' لیوان',()=>{st.bag.water=(st.bag.water||0)+n;st.bag.cup=0;save();close_();say(fa(n)+' لیوان آب رفت توی کوله')},'w');else note(b,'برای بردن آب، از سوپرمارکت لیوان پلاستیکی بخر.')}
/* breakage and the repair man */
const BREAK={tv:'تلویزیون',fridge:'یخچال',stove:'اجاق',lamp:'آباژور',sofa:'مبل',piano:'پیانو',fire:'شومینه',aqua:'آکواریوم',bath:'وان حمام',wardrobe:'کمد لباس'},FIXFEE=15;
const myHome=()=>myHomes[myN()];
const itemPos=k=>{const h=myHome(),o=offs(k);return{x:h.x+HOME0[k][0]+o[0],z:h.z+HOME0[k][1]+o[1]}};
const tags={};for(const k in BREAK){const s=label('',0,3.2,0,2.4);s.set('🔧 خراب','#ffd0d0');s.visible=false;tags[k]=s}
const crews={};function crew(k){if(crews[k])return crews[k];const a=animal('bear',0xd9a066,0,0,'تعمیرکار',[]);
mesh(Cy(.5,.55,.25,20),F(0xffc61f,60),a.b,0,2.3,0);mesh(S(.45),F(0xffc61f,60),a.b,0,2.35,0,1,.7,1);mesh(Bx(.7,.4,.4),F(0xd9483b,40),a.g,.9,.25,.2);mesh(Bx(.3,.08,.08),F(0x33333d),a.g,.9,.52,.2);
const arm=grp(a.b,.62,1.15,.25);mesh(Bx(.1,.7,.1),F(0xc7ccd6,100),arm,0,.25,.25).rotation.x=.8;mesh(new T.TorusGeometry(.14,.05,8,14,PI*1.5),F(0xc7ccd6,100),arm,0,.55,.55);
const sparks=[0,1,2,3,4,5,6,7].map(()=>mesh(S(.05),new T.MeshBasicMaterial({color:0xffd23d}),sc,0,-9,0));const bar=label('',0,-9,0,2.6);
return crews[k]={a,arm,sparks,bar}}
const badList=()=>Object.keys(st.broken).filter(k=>BREAK[k]&&st.furn[k]&&!st.repairs.some(r=>r.k===k));
function callFixer(k){if(st.coins<FIXFEE)return say('سکه کافی نیست'),false;st.coins-=FIXFEE;st.repairs.push({k,t:0,dur:12+Math.floor(Math.random()*15)});gain(0);return true}
function openRepair(){const b=panel('تعمیرکار');const bad=badList();for(const r of st.repairs)note(b,'🛠️ تعمیرکارِ '+BREAK[r.k]+' در کار است.');
if(!bad.length)return st.repairs.length?null:note(b,'همه‌ی وسایل سالم‌اند.');note(b,'برای هر وسیله یک تعمیرکار می‌آید؛ چند تا را هم‌زمان هم می‌توانی صدا کنی.');
for(const k of bad)btn(b,BREAK[k]+' — '+fa(FIXFEE)+' سکه',()=>{if(callFixer(k)){say('تعمیرکار '+BREAK[k]+' راه افتاد',3);openRepair()}},'w');
if(bad.length>1)btn(b,'همه با هم — '+fa(FIXFEE*bad.length)+' سکه',()=>{if(st.coins<FIXFEE*bad.length)return say('سکه کافی نیست');bad.forEach(callFixer);close_();say(fa(bad.length)+' تعمیرکار در راه‌اند',4)},'w')}
const _fun=openFun;$('bFun').onclick=()=>{_fun();btn($('panel'),'🔧 تعمیرکار',openRepair,'w')};
const _act=action;action=()=>{if(mode===''){for(const k in st.broken){if(!BREAK[k]||!st.furn[k])continue;const p=itemPos(k);if(Math.hypot(st.x-p.x,st.z-p.z)<2.1)return['تعمیرکار',openRepair]}
if(Math.hypot(st.x-58,st.z-56)<11.4&&Math.hypot(st.x-dock.x,st.z-dock.z)>2.6)return['آب',openWater]}return _act()};
let warned=false,waterShown=-1;
function houseTick(dt){
st.water=Math.max(0,st.water-dt*(running?.3:.14));const w=Math.round(st.water);if(w!==waterShown){waterShown=w;$('wfill').style.width=w+'%';$('wtext').textContent='آب: '+fa(w)}
if(st.water<=15&&!warned){warned=true;say('خیلی تشنه‌ای! برو لب آبگیر یا لیوان آبت را بخور',5)}else if(st.water>40)warned=false;
for(const S_ of shells){const l=listOf(S_.h.n),h=S_.h,inside=Math.abs(st.x-h.x)<8&&Math.abs(st.z-h.z)<5.9;
const open_=inside&&!l.roof;S_.wall.visible=!!l.wall&&!open_;S_.roof.visible=!!l.roof;S_.win.visible=!!l.win&&!open_;S_.front.visible=!!l.wall;
const want=Math.abs(st.x-h.x)<2.2&&Math.abs(st.z-h.z+6)<2.6?1:0;S_.open+=(want-S_.open)*Math.min(1,dt*7);S_.door.rotation.y=S_.open*1.75}
/* something wears out now and then, rarely */
st.wearT+=dt;if(st.wearT>2400){st.wearT=Math.random()*600;const ok=Object.keys(BREAK).filter(k=>st.furn[k]&&!st.broken[k]);if(ok.length){const k=ok[Math.floor(Math.random()*ok.length)];st.broken[k]=1;save();say('🔧 '+BREAK[k]+' خانه‌ات خراب شد!',5)}}
for(const k in tags){const s=tags[k];s.visible=!!(st.broken[k]&&st.furn[k]);if(s.visible){const p=itemPos(k);s.position.set(p.x,3,p.z)}}
if(st.repair){st.repairs.push(st.repair);st.repair=null}
for(const k in crews){const c=crews[k];if(!st.repairs.some(r=>r.k===k)){c.a.g.visible=false;c.bar.visible=false;for(const s of c.sparks)s.position.y=-9}}
for(const r of[...st.repairs]){if(!BREAK[r.k]){st.repairs.splice(st.repairs.indexOf(r),1);continue}r.t+=dt;const c=crew(r.k),h=myHome(),p=itemPos(r.k);
if(r.t<r.dur){c.a.g.visible=false;c.bar.visible=false;continue}
const u=Math.min(1,(r.t-r.dur)/4),tx=p.x,tz=p.z-1.25,sz=h.z-10,work=u>=1,w=Math.max(0,Math.min(1,(r.t-r.dur-4)/9));
c.a.g.visible=true;c.a.g.position.set(h.x+(tx-h.x)*u,0,sz+(tz-sz)*u);c.a.g.rotation.y=work?0:Math.atan2(tx-h.x,tz-sz);c.a.b.position.y=work?0:Math.abs(Math.sin(now*9))*.12;c.arm.rotation.x=work?Math.sin(now*11)*.6:0;
c.sparks.forEach((s,i)=>{const q=(now*2.2+i/8)%1;s.position.set(p.x+Math.sin(i*2.4)*q*.9,work?1.3+q*.9-q*q*1.6:-9,p.z-.4+Math.cos(i*3.1)*q*.6)});
c.bar.visible=work;if(work){c.bar.position.set(p.x,3.7,p.z);const n=Math.round(w*8);c.bar.set('🛠️ '+'■'.repeat(n)+'□'.repeat(8-n),'#fff6c9');if(Math.random()<dt*5)tone(700+Math.random()*500,.05,.07,'square')}
if(w>=1){delete st.broken[r.k];st.repairs.splice(st.repairs.indexOf(r),1);tone(880,.3,.15,'triangle',0,1320);save();say('✅ '+BREAK[r.k]+' درست شد!',4)}}}
