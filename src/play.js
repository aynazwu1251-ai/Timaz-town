/* ---------- state ---------- */
const st={coins:20,x:0,z:9,cam:0,col:0,job:-1,energy:100,opened:{},bag:{},furn:{},bike:false,plots:[],mis:null,name:'تایماز',warned:false,way:null,deliv:null,eggAt:0,pending:0};
const EMIN=10,EMAX=100,KEY='taymazTown';
/* two local copies; "updated" only moves when something really changed, so an old device never overwrites a newer save */
let lastBody='',ready=false,dirty=false,cloudOK=false,cloudAt=0;
const body_=()=>JSON.stringify({...st,updated:0});
function save(){if(!ready)return;const b=body_();if(b===lastBody)return;lastBody=b;st.updated=Date.now();dirty=true;const s=JSON.stringify(st);
for(const k of[KEY,KEY+'_bak'])try{localStorage.setItem(k,s)}catch(e){}}
function readLocal(){for(const k of[KEY,KEY+'_bak'])try{const d=JSON.parse(localStorage.getItem(k));if(d&&typeof d==='object')return d}catch(e){}return null}
let mode='',mt=0,py=0,vy=0,heading=PI,walk=0,msgT=0,now=0,goalCool=0,riding=false,online=null;
const me=makeHero();sc.add(me.hero);
me.hero.traverse(o=>{if(o.isMesh&&o.material!==ink&&!o.material.transparent)o.castShadow=true});
const COLORS=[[0x7b46b4,0x5c3388,'ارغوانی'],[0x2f7fd6,0x1f5a9c,'آبی'],[0xd9483b,0x9c2f26,'قرمز'],[0x2f9e6a,0x1f6e49,'سبز'],[0x33333d,0x1d1d24,'مشکی'],[0xf2912c,0xb86510,'نارنجی']];
function dress(rig,c){const k=COLORS[c]||COLORS[0];rig.purple.color.setHex(k[0]);rig.rib.color.setHex(k[1])}
/* food catalogue: n name, p price, e energy, c color, s sell price */
const ITEMS={apple:{n:'سیب',p:5,e:30,c:0xcf3a30},banana:{n:'موز',p:4,e:22,c:0xffd23d},bread:{n:'نان',p:3,e:15,c:0xd99a4e},juice:{n:'آبمیوه',p:6,e:30,c:0xff9a2a},choco:{n:'شکلات',p:7,e:35,c:0x6b4028},sandwich:{n:'ساندویچ',p:9,e:50,c:0xe8c27a},
fish:{n:'ماهی خام',e:0,s:6,c:0x6fb7e8,raw:1},egg:{n:'تخم‌مرغ',p:4,e:0,c:0xf6ead2,raw:1},grill:{n:'ماهی کبابی',e:55,s:12,c:0xc4742f},omelet:{n:'نیمرو',e:40,s:7,c:0xffd23d},
melon:{n:'هندوانه',p:8,e:40,c:0x3f9e4a},cheese:{n:'پنیر',p:6,e:28,c:0xffe08a},milk:{n:'شیر',p:5,e:24,c:0xffffff},cake:{n:'کیک',p:11,e:55,c:0xf29ab8},carrot:{n:'هویج',e:25,s:5,c:0xff8a2a},berry:{n:'توت‌فرنگی',e:45,s:10,c:0xe8344e}};
const MENU=[{n:'پیتزا',p:12,e:55,c:0xf2b441,s_:120,i:'🍕'},{n:'همبرگر',p:10,e:45,c:0xb9702e,s_:90,i:'🍔'},{n:'چلوکباب',p:15,e:70,c:0xfff3d6,s_:150,i:'🍢'},{n:'ماکارونی',p:8,e:35,c:0xf08a3c,s_:90,i:'🍝'},{n:'سوپ',p:6,e:25,c:0xc8d96a,s_:60,i:'🍲'},{n:'بستنی',p:5,e:18,c:0xffb6d0,s_:30,i:'🍨'}];
MENU.forEach((f,i)=>ITEMS['d'+i]={n:f.n,e:f.e,c:f.c,i:f.i});
const ICON={apple:'🍎',banana:'🍌',bread:'🍞',juice:'🧃',choco:'🍫',sandwich:'🥪',fish:'🐟',carrot:'🥕',berry:'🍓',egg:'🥚',grill:'🍤',omelet:'🍳',melon:'🍉',cheese:'🧀',milk:'🥛',cake:'🍰'};for(const k in ICON)ITEMS[k].i=ICON[k];
function say(t,s=3){$('msg').textContent=t;msgT=now+s}
function gain(n){st.coins+=n;ui();save()}
function feed(e){st.energy=Math.min(EMAX,st.energy+e)}
/* daily missions */
const MISSIONS={deliver:['۲ غذا تحویل بده',2],eat:['در رستوران غذا بخور',1],chest:['۳ صندوقچه باز کن',3],fish:['۲ ماهی بگیر',2],harvest:['۲ محصول برداشت کن',2],win:['یک مینی‌گیم ببر',1],serve:['۳ مشتری را پذیرایی کن',3],shop:['۲ خوراکی بخر',2]};
function missions(){const d=new Date(),day=d.getFullYear()+'-'+d.getMonth()+'-'+d.getDate();
if(!st.mis||st.mis.day!==day){const k=Object.keys(MISSIONS),seed=d.getDate()+d.getMonth()*31;st.mis={day,list:[0,3,5].map(o=>({k:k[(seed+o)%k.length],v:0,done:false}))}}return st.mis.list}
function did(k){for(const m of missions())if(m.k===k&&!m.done){m.v++;if(m.v>=MISSIONS[k][1]){m.done=true;st.coins+=20;say('ماموریت انجام شد! ۲۰ سکه',4)}ui()}save()}
/* chests */
const TYPES={s:{coins:5,min:10,c:0x9a6434,name:'کوچک'},m:{coins:15,min:30,c:0xb9c2cc,name:'متوسط'},l:{coins:40,min:60,c:0xf2b92c,name:'بزرگ'}};
const chests=[['s',-30,-58],['s',-18,12],['s',30,62],['m',70,30],['m',-70,-28],['l',0,-70]].map((a,i)=>{const t=TYPES[a[0]],x=a[1],z=a[2],g=grp(sc,x,0,z),k=a[0]==='l'?1.4:a[0]==='m'?1.15:1;g.scale.setScalar(k);
mesh(Bx(1.4,.75,.95),M(t.c),g,0,.4,0);for(const d of[-.45,.45])mesh(Bx(.14,.78,.99),M(0x5a3b22),g,d,.4,0);
const lid=grp(g,0,.78,-.47);mesh(Bx(1.45,.3,1),M(t.c),lid,0,.15,.47);mesh(Bx(.22,.26,.1),M(0xffd34d),lid,0,.05,.99);
const gold=mesh(S(.35),M(0xffc61f),g,0,.75,0,1.7,.45,1);
const beam=mesh(new T.CylinderGeometry(.55,.55,9,12,1,true),new T.MeshBasicMaterial({color:t.c,transparent:true,opacity:.3,side:T.DoubleSide,depthWrite:false}),sc,x,4.5,z);
const sp=label('',x,2.8,z,3.4),col=[x,z,.85*k];circles.push(col);return{i,t,x,z,g,col,lid,gold,beam,sp}});
const left=c=>{const at=st.opened[c.i];return at?Math.max(0,Math.min(c.t.min*60,c.t.min*60-(Date.now()-at)/1000)):0};
const clock=sec=>{sec=Math.ceil(sec);return fa(Math.floor(sec/60))+':'+(sec%60<10?fa(0):'')+fa(sec%60)};
/* garden */
const CROPS={carrot:{n:'هویج',cost:2,min:3},berry:{n:'توت‌فرنگی',cost:4,min:8}};
function tick(){for(const c of chests){const w=left(c),gone=w>0&&Date.now()-st.opened[c.i]>120000;if(gone!==!!c.gone){c.gone=gone;c.g.visible=c.sp.visible=!gone;c.col[0]=gone?9999:c.x}c.sp.set(w?c.t.name+' · '+clock(w):c.t.name+' · '+fa(c.t.coins)+' سکه',w?'#d9d5e0':'#fff6c9');c.lid.rotation.x=w?-1.6:0;c.gold.visible=c.beam.visible=!w}
for(const p of plots){const d=st.plots[p.i];let stage='',txt='';
if(d){const w=Math.max(0,CROPS[d.k].min*60-(Date.now()-d.at)/1000);stage=d.k+(w>CROPS[d.k].min*30?1:w>0?2:3);txt=w?clock(w):'آماده!'}
p.sp.visible=!!d;if(d)p.sp.set(txt,stage.endsWith('3')?'#fff6c9':'#ffffff');
if(stage!==p.stage){p.stage=stage;while(p.g.children.length)p.g.remove(p.g.children[0]);if(!d)continue;const n=+stage.slice(-1);
for(let i=0;i<6;i++){const x=(i%3)*.8-.8,z=i<3?-.6:.6;mesh(S(.18+n*.07),M(0x4fa04a),p.g,x,.2+n*.08,z);if(n===3)mesh(S(.17),M(ITEMS[d.k].c),p.g,x,.55,z+.2)}}}}
/* coins on the ground */
const coinG=Cy(.45,.45,.12,20),coins=[];
[[5,5],[-5,6],[0,18],[0,28],[0,48],[18,0],[30,0],[-18,0],[-52,0],[0,-20],[0,-52],[34,40],[-34,40],[44,20],[-44,-20],[40,-40],[-20,40],[70,0],[-70,0],[0,70]].forEach(p=>{const c=mesh(coinG,M(0xffc61f),sc,p[0],1,p[1]);c.rotation.x=PI/2;coins.push(c)});
/* ball */
const ball=grp(sc,-60,.45,-58);mesh(S(.45),M(0xffffff),ball);for(const v of[[0,1,0],[1,0,0],[-1,0,0],[0,0,1],[0,0,-1],[0,-1,0]])mesh(S(.16),M(0x222222),ball,v[0]*.34,v[1]*.34,v[2]*.34);
const bv={x:0,z:0};
/* animals */
function animal(kind,color,x,z,name,talk){const g=grp(sc,x,0,z),m=M(color),dark=M(0x231a1c),b=grp(g,0,0,0);
mesh(S(.55),m,b,0,.82,0,1,1.08,.9);mesh(S(.36),M(0xfff3e4),b,0,.76,.27,1,1.1,.7);mesh(S(.66),m,b,0,1.86,0,1.06,.96,.98);
const white=M(0xffffff),blush=M(0xff8fa3);
for(const s of[-1,1]){mesh(S(.135),dark,b,s*.25,1.92,.56,1,1.25,.6);mesh(S(.052),white,b,s*.29,1.99,.645);mesh(S(.024),white,b,s*.21,1.86,.648);mesh(S(.11),blush,b,s*.43,1.7,.48,1.2,.65,.45);mesh(S(.2),m,b,s*.24,.22,.08,1,1,1.3);mesh(S(.085),M(0xfff3e4),b,s*.24,.2,.33,1,.7,.6);mesh(S(.16),m,b,s*.56,.98,.05,.8,1.5,.8);
if(kind==='rabbit'){mesh(S(.17),m,b,s*.25,2.75,0,.8,2.7,.6).rotation.z=-s*.13;mesh(S(.1),blush,b,s*.26,2.76,.09,.7,3,.4).rotation.z=-s*.13}else if(kind==='dog'){mesh(S(.23),dark,b,s*.62,1.98,.02,.55,1.7,.75).rotation.z=s*.25}else if(kind==='cat'){mesh(new T.ConeGeometry(.25,.46,4),m,b,s*.37,2.46,0).rotation.z=-s*.35;mesh(new T.ConeGeometry(.13,.28,4),blush,b,s*.36,2.45,.09).rotation.z=-s*.35;for(const k of[-.06,.06])mesh(Bx(.34,.014,.014),dark,b,s*.5,1.68+k,.55).rotation.z=s*k*2}else{mesh(S(.23),m,b,s*.47,2.4,0,1,1,.6);mesh(S(.12),blush,b,s*.47,2.4,.11,1,1,.4)}}
mesh(S(.21),M(0xfff3e4),b,0,1.66,.56,1.2,.8,.7);mesh(S(.065),kind==='dog'?dark:blush,b,0,1.73,.71,1.2,.9,.8);mesh(new T.TorusGeometry(.07,.016,6,12,PI),dark,b,0,1.64,.72).rotation.z=PI;
if(kind==='rabbit'||kind==='bear')mesh(S(kind==='rabbit'?.24:.15),kind==='rabbit'?white:m,b,0,.62,-.55);else{const tl=mesh(Cy(.07,.11,.85,8),m,b,0,1,-.68);tl.rotation.x=-.8;mesh(S(.1),kind==='dog'?dark:m,b,0,1.32,-.98)}
g.traverse(o=>{if(o.isMesh)o.castShadow=true});if(name)label(name,0,3.4,0,1.8,g);
return{g,b,x,z,tx:x,tz:z,hx:x,hz:z,name,talk,wait:1,i:0}}
const pals=[animal('cat',0xf2a14b,5,9,'پیشی',['سلام! رستوران پیک و گارسون لازم دارد.','من عاشق فواره‌ام.','شب‌ها کرم‌های شب‌تاب می‌آیند.']),
animal('rabbit',0xf1ece8,-55,48,'خرگوشک',['هویج سه دقیقه‌ای آماده می‌شود!','توت‌فرنگی گران‌تر فروخته می‌شود.']),
animal('bear',0x9a6a45,45,48,'خرسی',['وقتی چوب‌پنبه تکان خورد زود بکش!','ماهی را بخور یا بفروش.']),
animal('cat',0x8d8d99,24,15,'خاکستری',['بیا دوز بازی کنیم. برو سر میز!','تیراندازی شرق شهر است.'])];
const waiter=animal('rabbit',0xfff0d0,-20,-17.5,'گارسون',[]);
const guest=animal('bear',0xc98f62,0,0,'مشتری',[]);guest.g.visible=false;
function plate(p,color){const g=grp(p,0,0,0);mesh(Cy(.45,.35,.08,20),M(0xffffff),g);mesh(S(.25),M(color),g,0,.1,0,1.2,.7,1.2);return g}
const beacon=mesh(new T.CylinderGeometry(1.3,1.3,9,20,1,true),new T.MeshBasicMaterial({color:0xffe14d,transparent:true,opacity:.35,side:T.DoubleSide,depthWrite:false}),sc,0,4.5,0);beacon.visible=false;
/* bicycle */
const bike=grp(me.hero,0,0,0);for(const z of[-.75,.75]){const w=mesh(new T.TorusGeometry(.48,.07,8,24),M(0x22222a),bike,0,.55,z);w.rotation.y=PI/2}
for(const[y,z,l,a]of[[.85,0,1.5,0],[.75,-.4,.9,.8],[.75,.4,.9,-.8],[1.2,.68,1,-.25]]){const b=mesh(Bx(.09,.09,l),M(0xe0453a),bike,0,y,z);b.rotation.x=a}
mesh(Bx(.3,.1,.5),M(0x22222a),bike,0,1.6,-.27);mesh(Bx(.07,.8,.07),M(0x22222a),bike,0,1.18,-.27);mesh(Bx(.09,.42,.09),M(0xe0453a),bike,0,.66,.14);mesh(Bx(.07,.3,.07),M(0x22222a),bike,0,1.72,.55);
bike.name='bike';const CRANK={y:.46,z:.14,r:.2};for(const[i,z]of[[0,-.75],[1,.75]]){const w=grp(bike,0,.55,z);w.name='wheel'+i;for(const a of[0,PI/4,PI/2,PI*3/4])mesh(Bx(.025,.9,.025),M(0xc7ccd6),w).rotation.x=a}
{const c=grp(bike,0,CRANK.y,CRANK.z);c.name='crank';mesh(Cy(.13,.13,.05,18),M(0xc7ccd6),c).rotation.z=PI/2;for(const[i,x,k]of[[0,.19,1],[1,-.19,-1]]){mesh(Bx(.04,CRANK.r,.06),M(0x3a3a44),c,x*.7,k*CRANK.r/2,0);const p=grp(c,x,k*CRANK.r,0);p.name='pedal'+i;mesh(Bx(.2,.06,.26),M(0x22222a),p)}}
/* legs follow the pedals: two-bone reach from the hip to each pedal */
function cycle(rig,P,s){const a=.69,b=.85,hy=1.55+P.ay,hz=-.2;for(let i=0;i<2;i++){const f=s+i*PI,dz=CRANK.z+CRANK.r*Math.sin(f)-.04-hz,dy=hy-(CRANK.y+CRANK.r*Math.cos(f)+.03),d=Math.min(a+b-.01,Math.hypot(dz,dy)),bend=Math.acos(Math.max(-1,Math.min(1,(d*d-a*a-b*b)/(2*a*b))));
P.lx[i]=-(Math.atan2(dz,dy)+Math.atan2(b*Math.sin(bend),a+b*Math.cos(bend)));P.kn[i]=bend;P.ax[i]=-.5;P.ex[i]=-1.25;P.az[i]=i?-.06:.06}
const bk=rig.hero.getObjectByName?.('bike');if(!bk)return;const c=bk.getObjectByName('crank');if(c)c.rotation.x=s;for(let i=0;i<2;i++){const p=bk.getObjectByName('pedal'+i),w=bk.getObjectByName('wheel'+i);if(p)p.rotation.x=-s;if(w)w.rotation.x=s*1.7}}
mesh(Bx(.9,.08,.08),M(0x22222a),bike,0,1.87,.55);bike.visible=false;
/* jobs: st.job is a home index for delivery; waiter work lives in wjob */
let wjob=null,order=null,held=null;
function ui(){$('coins').textContent='سکه: '+fa(st.coins);
let t='';if(st.job>=0)t='غذا را به '+homes[st.job].name+' ببر';else if(order)t=order.phase==='go'?'برو سر میز '+fa(order.t.i+1)+' بنشین':order.phase==='wait'&&now-order.at<order.f.s_?order.f.n+' تا '+clock(order.f.s_-(now-order.at))+' آماده می‌شود':'گارسون در راه است';else if(wjob)t='پشت پیشخوان: '+fa(wjob.n)+' از ۵ مشتری';
$('task').textContent=t;const d=st.job>=0?homes[st.job]:order&&order.phase==='go'?order.t.seat:wjob&&wjob.t?wjob.t:null;beacon.visible=!!d;if(d)beacon.position.set(d.x,4.5,d.z);
me.parcel.visible=st.job>=0||!!wjob;dress(me,st.col)}
let enShown=-1;
function energyUI(){const e=Math.round(st.energy);if(e===enShown)return;enShown=e;$('entext').textContent='انرژی: '+fa(e)+' از '+fa(EMAX);$('fill').style.width=e+'%';$('fill').style.background=e>60?'#3fb56b':e>30?'#f2a21f':'#e0493c'}
function freeTable(){return tables[Math.floor(Math.random()*tables.length)]}
function placeGuest(){wjob.t=freeTable();guest.g.visible=true;guest.g.position.set(wjob.t.other.x,.35,wjob.t.other.z);guest.g.rotation.y=-PI/2}
function orderFood(f){if(st.coins<f.p)return say('برای '+f.n+' '+fa(f.p)+' سکه لازم داری');if(st.energy>EMAX-1)return say('سیر هستی!');st.coins-=f.p;order={f,t:freeTable(),phase:'go'};st.pending=f.p;say('سفارش ثبت شد. برو سر میز '+fa(order.t.i+1),4);ui();save()}
function sit(){order.phase='wait';order.at=now;mode='sit';heading=PI/2;st.x=order.t.seat.x;st.z=order.t.seat.z;waiter.g.position.set(-20,0,-17.5);say('نشستی. '+order.f.n+' تا '+clock(order.f.s_)+' دیگر آماده می‌شود',4);ui()}
function standUp(){gain(order.f.p);st.pending=0;if(order.plate)waiter.g.remove(order.plate);order=null;mode='';say('سفارش لغو شد و پولت برگشت');ui()}
function restaurantTick(dt){if(!order||order.phase==='go'||(order.phase==='wait'&&now-order.at<order.f.s_)){if(order&&order.phase==='wait'){const s=Math.ceil(order.f.s_-(now-order.at));if(s!==order.shown){order.shown=s;ui()}}const g=waiter.g.position;g.x+=(-20-g.x)*dt*2;g.z+=(-17.5-g.z)*dt*2;return}
const t=order.t,g=waiter.g.position,dx=t.x-g.x,dz=t.z-1.6-g.z,d=Math.hypot(dx,dz);
if(order.phase==='wait'){if(!order.plate){order.plate=dish(waiter.g,MENU.indexOf(order.f));order.plate.position.set(0,1.25,.75)}
if(d>.15){g.x+=dx/d*Math.min(d,3.4*dt);g.z+=dz/d*Math.min(d,3.4*dt);waiter.g.rotation.y=Math.atan2(dx,dz);waiter.b.position.y=Math.abs(Math.sin(now*9))*.12}
else{waiter.g.remove(order.plate);order.plate=dish(sc,MENU.indexOf(order.f));order.plate.scale.setScalar(1.15);st.pending=0;order.plate.position.set(t.x-.55,1.36,t.z);order.phase='eat';order.at=now;say(order.f.n+' رسید. نوش جان!')}}
else{waiter.b.position.y=0;const c=now-order.at;order.plate.children[1].scale.setScalar(Math.max(.05,1-c/8));
if(c>8){sc.remove(order.plate);feed(order.f.e);order=null;mode='cheer';mt=now;say('هورااا! خیلی خوشمزه بود',3);did('eat');ui()}}}
function eat(k){const it=ITEMS[k];if(!st.bag[k])return;if(mode==='sit'||mode==='eat')return say('بعد از تمام شدن کار بخور');if(it.raw)return say(it.n+' را خام نمی‌خورند. روی اجاق خانه بپز',4);if(st.energy>EMAX-1)return say('سیر هستی! انرژی پر است');
st.bag[k]--;feed(it.e);held=it;me.food.children[0].material=M(it.c);handFood(k);mode='eat';mt=now;say(it.n+': '+fa(it.e)+' انرژی');save()}
function action(){
const near=(o,r=2.6)=>Math.hypot(st.x-o.x,st.z-o.z)<r;
if(mode==='fish')return null;if(mode==='sit')return order&&order.phase==='wait'?['بلند شدن',standUp]:null;if(mode==='table'||mode==='cook')return null;
{const u=homeAct();if(u)return u}
if(near(coop,4.5))return['تخم‌مرغ',takeEggs];
{const h=myHomes[myN()];if(st.furn.stove&&near(h.stove,1.8))return['پختن',()=>openCook(h)]}
if(order&&order.phase==='go'&&near(order.t.seat,2.4))return['نشستن',sit];
if(st.job>=0&&near(homes[st.job]))return['تحویل غذا',()=>{st.job=-1;gain(25);mode='cheer';mt=now;say('آفرین! ۲۵ سکه');did('deliver');ui()}];
if(wjob&&wjob.t&&near(wjob.t,3))return['پذیرایی',()=>{wjob.n++;gain(6);did('serve');if(wjob.n>=3){wjob=null;guest.g.visible=false;mode='cheer';mt=now;say('کار گارسونی تمام شد!')}else{placeGuest();say('۶ سکه! مشتری بعدی')}ui()}];
if(near(rest,3.5))return['منوی رستوران',openRestaurant];
if(near(market,3.5))return['خرید',openMarket];
if(near(clothes))return['لباس‌فروشی',openClothes];
if(near(bikeShop))return['دوچرخه',buyBike];
if(near(dock))return['ماهیگیری',openFishing];
if(near(range,4))return['تیراندازی',openShooting];
if(near(penalty,3))return['پنالتی',openPenalty];
if(near(gameTable,3.6))return['بازی‌ها',()=>openGames()];
for(const h of myHomes){if(near(h.bed,2.2))return['خواب',()=>sleep(h)];if(near(h.door,2.4))return['خرید وسایل',()=>openFurniture(h)]}
for(const p of plots)if(near(p,1.9)){const d=st.plots[p.i];if(!d)return['کاشتن',()=>openPlant(p)];if(p.stage.endsWith('3'))return['برداشت',()=>{st.bag[d.k]=(st.bag[d.k]||0)+3;st.plots[p.i]=null;say('۳ '+CROPS[d.k].n+' رفت توی کوله');did('harvest');tick()}];return null}
for(const c of chests)if(!c.gone&&near(c,2.8))return['باز کردن',()=>{const w=left(c);if(w)return say('این صندوقچه '+clock(w)+' دیگر پر می‌شود');st.opened[c.i]=Date.now();gain(c.t.coins);say(fa(c.t.coins)+' سکه از صندوقچه‌ی '+c.t.name+'!');did('chest');tick()}];
for(const p of pals)if(near(p,2.6))return['گفت‌وگو',()=>{say(p.name+': '+p.talk[p.i++%p.talk.length],4);p.wait=4;p.g.rotation.y=Math.atan2(st.x-p.x,st.z-p.z)}];
if(near(clinic))return['معاینه',()=>{if(st.energy<50){st.energy=50;say('دکتر: کمی استراحت کردی. انرژی ۵۰')}else say('دکتر: حالت خیلی خوب است!')}];
if(near(bank))return['موجودی',()=>say('بانک: '+fa(st.coins)+' سکه داری')];
return null}
function sleep(h){const can=Date.now()-st.sleptAt>240000;if(can){st.sleptAt=Date.now();st.energy=Math.min(EMAX,st.energy+35)}mode='sleep';mt=now;riding=false;st.x=h.x-5.8;st.z=h.z+1.35;heading=PI;say(can?'یک چرت خوب... ۳۵ انرژی':'تازه خوابیده بودی؛ برای انرژی بیشتر غذا بخور',3)}
/* shared pose for me and friends */
function pose(rig,m,c,moving,w,air){const P={ay:0,lx:[0,0],kn:[0,0],ax:[0,0],az:[.13,-.13],ex:[-.12,-.12],hx:0};let mo=0,happy=0;rig.food.visible=false;
if(m==='bike'){P.ay=.14;cycle(rig,P,w*.6)}
else if(m==='sit'||m==='sitEat'||m==='lounge'){P.lx=[-1.5,-1.5];P.kn=[1.5,1.5];P.ay=-.6;P.ax=[-.3,-.3];P.ex=[-1,-1];if(m==='sitEat'){const u=Math.abs(Math.sin(c*3.5));P.ax[1]=-.4-.8*u;P.ex[1]=-1-.7*u;mo=u>.6}}
else if(moving&&!air){for(let i=0;i<2;i++){const s=Math.sin(w+i*PI);P.lx[i]=s*.6;P.kn[i]=Math.max(0,-Math.cos(w+i*PI));P.ax[i]=-s*.55;P.ex[i]=-.45}P.ay=(Math.abs(Math.cos(w))-1)*.07}
else if(air){const up=air>=(rig.lastAir||0),k=Math.min(1,air/1.2);if(up){P.lx=[-.95*k,-.55*k];P.kn=[1.5*k,1.1*k];P.ax=[-1.7*k,-1.45*k];P.ex=[-.5,-.5];P.az=[.35,-.35]}else{P.lx=[-.4*k,.12*k];P.kn=[.55*k,.3*k];P.ax=[-.5,-.5];P.ex=[-.35,-.35];P.az=[.13+.9*k,-.13-.9*k]}}
else P.ay=Math.sin(now*1.8)*.006;
if(!air&&rig.lastAir>.25)rig.landAt=now;rig.lastAir=air;const land_=now-(rig.landAt??-9);if(land_<.22&&!moving&&(m===''||m==='run')){const k=Math.sin(land_/.22*PI);P.ay-=.2*k;P.lx=[-.55*k,-.55*k];P.kn=[1.05*k,1.05*k];P.az=[.13+.3*k,-.13-.3*k]}
if(rig.nod){rig.head.rotation.x=0;rig.nod=false}
if(m==='eat'){rig.food.visible=true;const u=(c%.9)/.9,lift=Math.min(1,c/.35),away=u<.3?0:Math.sin((u-.3)/.7*PI),bites=Math.floor(c/.9);P.ax[1]=(-1.22+.42*away)*lift;P.ex[1]=-.12-(1.6-.45*away)*lift;P.az[1]=-.13+(.55-.2*away)*lift;P.ax[0]=-.35*lift;P.ex[0]=-.9*lift;rig.food.scale.setScalar(Math.max(.35,1-bites*.2));rig.head.rotation.x=u<.3&&c>.35?.2:.02+Math.sin(c*12)*.025;rig.nod=true;mo=u>.3&&Math.sin(c*14)>0}
if(m==='cheer'){const j=Math.abs(Math.sin(c*4.5));happy=mo=1;P.ay=j*.5;P.az=[2.6,-2.6];P.ex=[-.15,-.15];P.kn=[j*.5,j*.5];P.lx=[-j*.25,-j*.25]}
if(m==='sleep'){happy=1;const b=Math.sin(now*1.6)*.015;P.ay=1.22+b;P.lx=[0,0];P.kn=[.05,.05];P.az=[.1,-.1];P.ex=[-.15,-.15];P.ax=[0,0];P.hx=.12}
rig.body.rotation.x=m==='sleep'?-PI/2:m==='run'?.2:0;rig.disc.visible=m!=='sleep';
if(m==='run'&&moving&&!air){for(let i=0;i<2;i++){const s=Math.sin(w+i*PI);P.lx[i]=s*.95;P.kn[i]=Math.max(0,-Math.cos(w+i*PI))*1.7;P.ax[i]=-s*1.1;P.ex[i]=-1.35}P.ay=Math.abs(Math.cos(w))*.16-.08}
if(m==='fish'){P.ax=[-.95,-1.05];P.ex=[-.75,-.55];P.az=[-.25,.2];P.ay=Math.sin(now*1.8)*.006}
if(m==='cook'){P.ax=[-.5,-.9-Math.sin(c*7)*.2];P.ex=[-.9,-.9];P.hx=.2}
if(m==='table'){P.lx=[-1.5,-1.5];P.kn=[1.5,1.5];P.ay=-.62;P.ax=[-.55,-.55];P.ex=[-1.1,-1.1];P.az=[.1,-.1];
const u=rig.reach?(now-rig.reach)/.9:2;if(u<1){const k=Math.sin(u*PI);P.ax[1]=-.55-.95*k;P.ex[1]=-1.1+.95*k;P.az[1]=-.1+.25*k}}
if(m==='carry'){P.ax=[-.75,-.75];P.ex=[-.95,-.95];P.az=[-.12,.12]}
rig.body.position.y=P.ay+air;rig.body.position.z=m==='bike'?-.2:0;if(rig.torso)rig.torso.rotation.x=m==='bike'?.3:0;rig.disc.scale.setScalar(Math.max(.4,1-air*.2));
[rig.LL,rig.LR].forEach((l,i)=>{l.h.rotation.x=P.lx[i];l.k.rotation.x=P.kn[i]});
[rig.AL,rig.AR].forEach((a,i)=>{a.sh.rotation.set(P.ax[i],0,P.az[i]);a.el.rotation.x=P.ex[i]});
const shut=happy||now%3.6<.13,key=shut?(mo?'h':'b'):(mo?'o':'n');if(rig.fm.map!==faces[key])rig.fm.map=faces[key]}
