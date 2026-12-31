/* ---------- names, skins, car, emotes, co-op, race, treasure, festivals, gifts ---------- */
Object.assign(st,{named:false,skin:0,skins:[0],car:false,record:0,fest:'auto',festDay:'',huntAt:0});
let driving=false,driverId=null,race=null,hunt=null,team={i:0,n:0};
/* name tag over my head */
const myTag=label('تایماز',0,4,0,2.2,me.hero);
function setName(v){st.name=String(v||'').trim().slice(0,12)||'تایماز';st.named=true;myTag.set(st.name);save()}
function openRegistry(){const b=panel('ثبت احوال');note(b,'اسم فعلی تو: '+st.name);const i=el('input');i.maxLength=12;i.placeholder='اسم تازه';b.append(i);
btn(b,'ثبت اسم تازه',()=>{if(!i.value.trim())return;setName(i.value);close_();say('اسمت شد '+st.name,4)},'w')}
/* skins */
const SKINS=[{n:'ساده',p:0},{n:'کلاه‌به‌سر',p:40,hat:'cap'},{n:'عینکی',p:60,hat:'shades'},
{n:'دونده',p:120,hat:'band',col:[0xff5a3c,0xc2361d],pw:'fast',d:'۳۰٪ سریع‌تر'},
{n:'ماهیگیر',p:160,hat:'straw',col:[0x3f8a8a,0x2a6262],pw:'fish',d:'هر صید دو ماهی'},
{n:'سرآشپز',p:200,hat:'chef',col:[0xf4f2ee,0xc9c4bb],pw:'chef',d:'غذا ۵۰٪ انرژی بیشتر'},
{n:'فضانورد',p:300,hat:'helmet',col:[0xe8ecf4,0x8a93a8],pw:'jump',d:'پرش خیلی بلند'},
{n:'ابرقهرمان',p:450,hat:'mask',cape:0xe0353f,col:[0x2450c8,0x17348a],pw:'tireless',d:'خستگی‌ناپذیر'},
{n:'پادشاه',p:700,hat:'crown',cape:0x8a1f5c,col:[0xe0b02c,0xa57c10],pw:'king',d:'۱۰ سکه‌ی اضافه برای هر کار'}];
const power=()=>SKINS[st.skin]?.pw||'';
const _dress=dress;dress=(rig,c)=>{_dress(rig,c);const s=SKINS[rig.skin||0];if(s&&s.col){rig.purple.color.setHex(s.col[0]);rig.rib.color.setHex(s.col[1])}};
function wear(rig,i){i=SKINS[i]?i:0;if(rig.acc)for(const a of rig.acc)a.parent?.remove(a);const s=SKINS[i];rig.skin=i;
const h=grp(rig.head,0,0,0),t=grp(rig.torso,0,0,0);rig.acc=[h,t];const gold=F(0xffc61f,80),dark=F(0x1d1a24,90);
if(s.hat==='cap'){mesh(S(.5),F(0xd9483b),h,0,.3,-.02,1.1,.62,1.1);mesh(Bx(.5,.04,.34),F(0xd9483b),h,0,.36,.6)}
if(s.hat==='shades'){for(const x of[-.13,.13])mesh(Bx(.2,.13,.04),dark,h,x,-.04,.48);mesh(Bx(.08,.025,.03),dark,h,0,-.01,.49)}
if(s.hat==='band')mesh(new T.TorusGeometry(.52,.045,8,32),F(0xffffff),h,0,.24,0).rotation.x=PI/2;
if(s.hat==='straw'){mesh(Cy(.8,.8,.05,28),F(0xe8c66a),h,0,.42,0);mesh(Cy(.36,.46,.32,24),F(0xe8c66a),h,0,.57,0);mesh(Cy(.45,.47,.07,24),F(0x9a5a3a),h,0,.47,0)}
if(s.hat==='chef'){mesh(Cy(.34,.34,.35,20),F(0xffffff),h,0,.6,0);for(let k=0;k<5;k++)mesh(S(.24),F(0xffffff),h,Math.cos(k*1.26)*.22,.82,Math.sin(k*1.26)*.22)}
if(s.hat==='helmet'){mesh(S(.66),new T.MeshBasicMaterial({color:0xbfe8ff,transparent:true,opacity:.28,depthWrite:false}),h);mesh(new T.TorusGeometry(.42,.07,8,28),F(0xe8ecf4),h,0,-.5,0).rotation.x=PI/2}
if(s.hat==='mask')for(const x of[-.15,.15])mesh(new T.TorusGeometry(.12,.035,8,20),F(0xe0353f),h,x,-.04,.47);
if(s.hat==='crown'){mesh(Cy(.34,.3,.18,20),gold,h,0,.6,0);for(let k=0;k<6;k++){const x=Math.cos(k*1.047)*.3,z=Math.sin(k*1.047)*.3;mesh(new T.ConeGeometry(.08,.22,6),gold,h,x,.78,z);mesh(S(.04),F(k%2?0xe0353f:0x2f7fd6,100),h,x,.62,z*1.1)}}
if(s.cape)mesh(Bx(.66,1.25,.04),F(s.cape),t,0,.18,-.36).rotation.x=.22;
h.traverse(o=>{if(o.isMesh)o.castShadow=true});dress(rig,rig===me?st.col:rig.lastCol||0)}
function useSkin(i){st.skin=i;wear(me,i);save()}
function skinButtons(b,shop){SKINS.forEach((s,i)=>{const have=st.skins.includes(i);if(!shop&&!have)return;const e=btn(b,s.n+(s.d?' · '+s.d:'')+' — '+(st.skin===i?'پوشیده‌ای':have?'بپوش':fa(s.p)+' سکه'),()=>{
if(!st.skins.includes(i)){if(st.coins<s.p)return say(fa(s.p)+' سکه لازم داری');st.coins-=s.p;st.skins.push(i);gain(0);say('مبارک! '+s.n)}useSkin(i);(shop?openClothes:wardrobe)()},'w')})}
openClothes=()=>{const b=panel('لباس‌فروشی');note(b,'سکه‌ی تو: '+fa(st.coins)+' · اسکین‌های گران قدرت دارند.');skinButtons(b,true);note(b,'رنگ پافر (۲۰ سکه، برای اسکین‌های بدون لباس ویژه)');
COLORS.forEach((c,i)=>{const e=btn(b,c[2],()=>{if(i===st.col)return;if(st.coins<20)return say('۲۰ سکه لازم داری');st.coins-=20;st.col=i;gain(0);say('مبارک!');openClothes()});e.style.background='#'+c[0].toString(16).padStart(6,'0')})};
wardrobe=()=>{const b=panel('کمد لباس');skinButtons(b,false);note(b,'رنگ پافر (رایگان)');COLORS.forEach((c,i)=>{const e=btn(b,c[2],()=>{st.col=i;gain(0);close_()});e.style.background='#'+c[0].toString(16).padStart(6,'0')})};
/* powers */
const _feed=feed;feed=e=>_feed(power()==='chef'?Math.round(e*1.5):e);
const TEAM=[['fish','ماهی بگیرید',4],['harvest','محصول برداشت کنید',3],['deliver','غذا تحویل دهید',3],['serve','مشتری پذیرایی کنید',4],['chest','صندوقچه باز کنید',3]];
function teamAdd(){const q=TEAM[team.i%TEAM.length];if(++team.n>=q[2]){team={i:team.i+1,n:0};st.coins+=25;ui();save();say('🤝 مأموریت دونفره تمام شد! هر کدام ۲۵ سکه',5)}}
const _did2=did;did=k=>{_did2(k);if(power()==='fish'&&k==='fish'){st.bag.fish=(st.bag.fish||0)+1;say('قدرت ماهیگیر: دو ماهی!')}if(power()==='king'&&k!=='eat'&&k!=='shop')gain(10);
if(online&&online.peers.size&&TEAM[team.i%TEAM.length][0]===k){net({t:'team',i:team.i});teamAdd()}};
/* two-seat car */
function makeCar(p){const g=grp(p,0,0,0),red=F(0x2f9fe0,60),blk=F(0x22222a,20);mesh(Bx(1.9,.5,3),red,g,0,.6,0);mesh(Bx(1.9,.4,.8),red,g,0,1,1.1);mesh(Bx(1.9,.5,.3),red,g,0,1,-1.35);for(const s of[-1,1]){mesh(Bx(.16,.35,1.6),red,g,s*.95,.95,-.3);for(const z of[-1,1]){const w=mesh(Cy(.45,.45,.3,18),blk,g,s*1,.45,z);w.rotation.z=PI/2;mesh(Cy(.18,.18,.32,12),F(0xdddddd),g,s*1,.45,z).rotation.z=PI/2}mesh(S(.14),new T.MeshBasicMaterial({color:0xfff3b0}),g,s*.6,.75,1.52)}
mesh(Bx(1.7,.55,.06),new T.MeshBasicMaterial({color:0xbfe8ff,transparent:true,opacity:.4}),g,0,1.45,.75);g.traverse(o=>{if(o.isMesh)o.castShadow=true});g.visible=false;return g}
const car=makeCar(me.hero);
function drive(){if(!st.car){if(st.coins<150)return say('ماشین ۱۵۰ سکه است');st.coins-=150;st.car=true;gain(0);say('ماشین خریدی!')}driving=!driving;if(driving){riding=false;mode='';say('پشت فرمان! دوستت می‌تواند کنارت بنشیند')}}
function getOut(){mode='';driverId=null;st.x+=Math.cos(heading)*2.2;st.z-=Math.sin(heading)*2.2;collide(st,.5)}
/* emotes */
const EMO=['wave','dance','five'];
const _pose=pose;pose=(rig,m,c,moving,w,air)=>{const seat=m==='drive'||m==='ride';_pose(rig,seat?'sit':m,c,seat?false:moving,w,air);rig.body.position.x=m==='drive'?.42:m==='ride'?-.42:0;rig.body.rotation.y=0;
if(m==='drive'){rig.AL.sh.rotation.x=rig.AR.sh.rotation.x=-1.1;rig.AL.el.rotation.x=rig.AR.el.rotation.x=-.4}
if(m==='wave'){rig.AR.sh.rotation.set(0,0,-2.5+Math.sin(c*10)*.35);rig.AR.el.rotation.x=-.3}
if(m==='five'){rig.AR.sh.rotation.set(-2.4,0,-.2);rig.AR.el.rotation.x=-.2}
if(m==='dance'){const s=Math.sin(c*6);rig.body.rotation.y=s*.6;rig.body.position.y+=Math.abs(s)*.2;rig.AL.sh.rotation.set(0,0,1.4+s);rig.AR.sh.rotation.set(0,0,-1.4+s)}};
function emote(m){if(driving||mode==='ride'||mode&&!EMO.includes(mode)&&mode!=='cheer')return say('الان نمی‌شود');riding=false;mode=m;mt=now;
if(m==='five'&&online){const near=[...online.peers.values()].find(p=>Math.hypot(p.x-st.x,p.z-st.z)<3);if(near){net({t:'say',text:'بزن قدش! ✋'});say('✋ بزن قدش با '+near.name)}else say('نزدیک دوستت بایست')}}
/* bike race */
const TRACK=[[44,0],[44,40],[-44,40],[-44,-40],[44,-40],[44,0],[9,0]];
const raceFlag=mesh(new T.CylinderGeometry(2.4,2.4,12,20,1,true),new T.MeshBasicMaterial({color:0x35e07a,transparent:true,opacity:.35,side:T.DoubleSide,depthWrite:false}),sc,0,6,0);raceFlag.visible=false;
function startRace(){driving=false;if(mode==='ride')getOut();mode='';riding=true;st.x=6;st.z=1.2;heading=PI/2;st.cam=-PI/2;race={i:0,at:now+3,done:false,lent:!st.bike};say('آماده... با دوچرخه دنبال ستون سبز برو!',3)}
function stopRace(){if(!race)return;if(race.lent)riding=false;race=null;raceFlag.visible=false;st.way=null}
function raceTick(){if(!race)return;if(!riding)return void(say('از دوچرخه پیاده شدی؛ مسابقه لغو شد'),stopRace());const t=now-race.at;if(t<0){st.x=6;st.z=1.2;return}
const p=TRACK[race.i];raceFlag.visible=true;raceFlag.position.set(p[0],6,p[1]);st.way={x:p[0],z:p[1]};
if(Math.hypot(st.x-p[0],st.z-p[1])<4.5){race.i++;tone(880,.15,.15,'square');if(race.i>=TRACK.length){const sec=Math.round(t*10)/10,best=!st.record||sec<st.record;if(best)st.record=sec;gain(15);if(online)net({t:'raced',s:sec});say('🏁 '+fa(sec)+' ثانیه'+(best?' · رکورد تازه!':'')+' · ۱۵ سکه',6);stopRace()}}}
/* treasure hunt */
const SPOTS=[[-30,30],[30,30],[-30,-30],[30,-30],[60,20],[-60,30],[12,68],[-10,-66],[66,-42],[-66,-42],[20,-66],[52,30],[-52,-30],[0,62],[36,66],[-20,24]];
const side=(x,z)=>(z<-15?'شمال':z>15?'جنوب':'')+(x>15?' شرق':x<-15?' غرب':'')||'مرکز';
const mound=grp(sc,0,0,0);mesh(S(.9),F(0x8a5a36),mound,0,0,0,1,.3,1);mesh(Bx(.9,.5,.6),F(0xd9a22a),mound,0,.4,0);mound.visible=false;
function beginHunt(i,shared){i=SPOTS[i]?i:0;hunt={i,shared,at:now};mound.visible=false;say('🗺️ گنج پنهان شده در '+side(...SPOTS[i])+' شهر. «داغ و سرد» را دنبال کن!',6)}
function askHunt(){if(hunt)return say('یک گنج در حال جست‌وجوست');if(!online&&Date.now()-st.huntAt<180000)return say('گنج بعدی چند دقیقه‌ی دیگر');const i=Math.floor(Math.random()*SPOTS.length);if(online)net({t:'hunt',i});beginHunt(i,!!online)}
function dig(){const p=SPOTS[hunt.i],win=hunt.shared?30:20;if(hunt.shared)net({t:'found'});hunt=null;st.huntAt=Date.now();mound.position.set(p[0],0,p[1]);mound.visible=true;mound.at=now;mode='cheer';mt=now;gain(win);say('💰 گنج را پیدا کردی! '+fa(win)+' سکه',5)}
/* festivals: a table in the square */
function festNow(){if(st.fest!=='auto')return st.fest;const m=new Date().getMonth(),d=new Date().getDate();return m===11?'yalda':m===2&&d>=15||m===3&&d<=3?'nowruz':'off'}
const FX={x:-6.8,z:-6.8};
function festBase(c,title){const g=grp(sc,FX.x,0,FX.z);mesh(Cy(1.7,1.7,.14,32),F(c,30),g,0,.95,0);mesh(Cy(.2,.4,.9,12),F(0x6b4a32),g,0,.45,0);label(title,0,3.2,0,3.6,g);g.visible=false;return g}
const flame=new T.MeshBasicMaterial({color:0xffb020});
const yalda=festBase(0x9c2f3a,'شب یلدا 🍉');mesh(S(.45),F(0x2f8a3e,40),yalda,0,1.45,0,1.2,.85,.9);mesh(Bx(.5,.3,.12),F(0xef3b4e,50),yalda,.75,1.18,.5);
for(const[x,z]of[[-.8,.4],[-1,-.3],[-.4,.9],[.9,-.5]]){mesh(S(.22),F(0xc01f35,60),yalda,x,1.23,z);mesh(Cy(.09,.04,.1,6),F(0x8a1024),yalda,x,1.46,z)}
for(const x of[-.3,.45]){mesh(Cy(.06,.06,.5,8),F(0xfff4da),yalda,x,1.27,-.9);mesh(S(.08),flame,yalda,x,1.6,-.9,1,1.6,1)}
const nowruz=festBase(0xf4efe0,'نوروز 🌱');mesh(Cy(.4,.3,.25,20),F(0xd8d0c0),nowruz,0,1.15,-.5);for(let i=0;i<30;i++)mesh(Cy(.015,.02,.5,5),F(0x4fc04a),nowruz,Math.cos(i*2.4)*.3*(i%5)/4,1.5,-.5+Math.sin(i*2.4)*.3*(i%5)/4);
mesh(S(.45),new T.MeshBasicMaterial({color:0x9fdcff,transparent:true,opacity:.4,depthWrite:false}),nowruz,.9,1.45,.2);mesh(S(.11),F(0xff6a1f,80),nowruz,.9,1.45,.2,1.5,.8,.6);
[0xff6fa0,0x4da6ff,0xffd23d].forEach((c,i)=>mesh(S(.16),F(c,70),nowruz,-.9+i*.3,1.17,.5+i*.2,1,1.3,1));mesh(S(.2),F(0xd5232f,60),nowruz,.3,1.22,.9);for(const x of[-1,-.6])mesh(Cy(.18,.12,.2,14),F(0x2f7fd6,50),nowruz,x,1.12,-.3);
circles.push([FX.x,FX.z,1.7]);
function feast_(){const day=new Date().toDateString();if(st.festDay===day)return say('عیدت مبارک! فردا دوباره بیا');st.festDay=day;feed(30);gain(20);mode='cheer';mt=now;say('🎉 '+(festNow()==='yalda'?'یلدا':'عید')+' مبارک! ۲۰ سکه و انرژی',5)}
/* gifts */
function openGift(){const b=panel('هدیه به دوست');if(!online||!online.peers.size)return note(b,'دوستت باید در اتاق باشد.');
for(const[id,p]of online.peers){note(b,'برای '+p.name);for(const n of[5,20,50])btn(b,fa(n)+' سکه',()=>{if(st.coins<n)return say('سکه کافی نیست');st.coins-=n;gain(0);net({t:'gift',to:id,c:n});say('هدیه فرستاده شد 🎁')});
for(const k in ITEMS)if(st.bag[k]>0)btn(b,ITEMS[k].n+' ('+fa(st.bag[k])+')',()=>{if(!st.bag[k])return;st.bag[k]--;save();net({t:'gift',to:id,i:k});say('هدیه فرستاده شد 🎁');openGift()})}}
/* actions near things */
const _action=action;action=()=>{const near=(x,z,r)=>Math.hypot(st.x-x,st.z-z)<r;
if(mode==='ride')return['پیاده شدن',getOut];
if(driving)return['پیاده شدن',()=>{driving=false;st.x+=Math.cos(heading)*1.6;st.z-=Math.sin(heading)*1.6}];
if(mode===''&&online)for(const[id,p]of online.peers)if(p.m==='drive'&&near(p.x,p.z,3.5))return['سوار ماشین شو',()=>{mode='ride';driverId=id;riding=false}];
if(hunt&&near(...SPOTS[hunt.i],3.2))return['کندن گنج',dig];
if(festNow()!=='off'&&near(FX.x,FX.z,3.2))return['جشن',feast_];
if(near(registry.x,registry.z,2.8))return['ثبت احوال',openRegistry];
return _action()};
/* network */
const _rc=receive;receive=d=>{if(online&&d.from){const p=online.peers.get(d.from);if(!p)return;
if(d.t==='team'){if(d.i===team.i)teamAdd();return}
if(d.t==='gift'){if(Number.isInteger(d.c)&&d.c>0&&d.c<=50){gain(d.c);say('🎁 '+p.name+' '+fa(d.c)+' سکه هدیه داد',5)}else if(Object.hasOwn(ITEMS,d.i)){st.bag[d.i]=(st.bag[d.i]||0)+1;save();say('🎁 '+p.name+' '+ITEMS[d.i].n+' هدیه داد',5)}return}
if(d.t==='race'){if(race||match)return;const b=panel('مسابقه‌ی دوچرخه');note(b,p.name+' تو را به مسابقه دعوت کرد.');btn(b,'قبول',()=>{close_();net({t:'raceok',to:d.from});startRace()},'w');return}
if(d.t==='raceok'){close_();startRace();return}
if(d.t==='raced'){say('🏁 '+p.name+' در '+fa(Number(d.s)||0)+' ثانیه رسید',5);return}
if(d.t==='hunt'){if(Number.isInteger(d.i))beginHunt(d.i,true);return}
if(d.t==='found'){if(hunt){hunt=null;say(p.name+' زودتر گنج را پیدا کرد!',4)}return}}
if(d.t==='welcome'||d.t==='join'){team={i:0,n:0}}
_rc(d);
if(online&&d.t==='pos'){const p=online.peers.get(d.from);if(p){p.rig.lastCol=p.col;if(p.rig.skin!==(SKINS[d.k]?d.k:0))wear(p.rig,d.k)}}};
/* fun menu */
function openFun(){const b=panel('تفریح');btn(b,'👋 دست تکان',()=>{close_();emote('wave')});btn(b,'💃 رقص',()=>{close_();emote('dance')});btn(b,'✋ بزن قدش',()=>{close_();emote('five')});
btn(b,st.car?(driving?'🚗 پیاده شدن':'🚗 سوار ماشین'):'🚗 خرید ماشین (۱۵۰ سکه)',()=>{close_();drive()},'w');
btn(b,'🏁 مسابقه‌ی تکی'+(st.record?' (رکورد '+fa(st.record)+')':''),()=>{close_();startRace()},'w');
if(online&&online.peers.size)btn(b,'🏁 مسابقه با دوستم',()=>{close_();net({t:'race'});say('دعوت فرستاده شد')},'w');
if(race)btn(b,'لغو مسابقه',()=>{close_();stopRace()},'x');
btn(b,'🗺️ گنج‌یابی',()=>{close_();askHunt()},'w');btn(b,'🎁 هدیه',openGift,'w');
note(b,'جشن میدان شهر:');for(const[k,n]of[['auto','خودکار'],['yalda','یلدا'],['nowruz','نوروز'],['off','خاموش']])btn(b,(st.fest===k?'✓ ':'')+n,()=>{st.fest=k;save();openFun()})}
$('bFun').onclick=openFun;
const _moreInit=moreInit;moreInit=()=>{_moreInit();if(!Array.isArray(st.skins))st.skins=[0];if(!st.skins.includes(st.skin))st.skin=0;driving=false;wear(me,st.skin);myTag.set(st.name);$('nm').value=st.named?st.name:''};
$('go').onclick=()=>{wake();const v=$('nm').value.trim();if(v)setName(v);$('splash').style.display='none'};
function socialTick(){car.visible=driving;if(driving){riding=false;if(mode==='sit'||mode==='table'||mode==='sleep'||mode==='fish'||mode==='cook')driving=false}
if(EMO.includes(mode)&&now-mt>4)mode='';
if(mode==='ride'){const p=online?.peers.get(driverId);if(!p||p.m!=='drive')getOut();else{const h=p.rig.hero;st.x=h.position.x;st.z=h.position.z;heading=p.r}}
if(online)for(const p of online.peers.values()){if(p.m==='drive'&&!p.car)p.car=makeCar(p.rig.hero);if(p.car)p.car.visible=p.m==='drive'}
raceTick();const f=festNow();yalda.visible=f==='yalda';nowruz.visible=f==='nowruz';
let t='';if(race)t=now<race.at?'شروع تا '+fa(Math.ceil(race.at-now)):'🏁 '+fa(Math.floor(now-race.at))+' ثانیه · ایستگاه '+fa(race.i+1)+' از '+fa(TRACK.length);
else if(hunt){const d=Math.hypot(st.x-SPOTS[hunt.i][0],st.z-SPOTS[hunt.i][1]);t='🗺️ '+side(...SPOTS[hunt.i])+' · '+(d<6?'🔥 خیلی داغ':d<15?'داغ':d<30?'ولرم':'❄️ سرد')}
else if(online&&online.peers.size){const q=TEAM[team.i%TEAM.length];t='🤝 '+q[1]+': '+fa(team.n)+' از '+fa(q[2])}
if($('goal').textContent!==t)$('goal').textContent=t}
