/* ---------- crash guard, unsticking, home corner (charger, tap, bin), warmth, orders, drinks ---------- */
let lastErr='';
function oops(e){console.error(e);const m=String(e&&e.message||e).slice(0,90);if(m!==lastErr){lastErr=m;say('⚠️ خطا: '+m,6)}}
const safe=f=>{try{f()}catch(e){oops(e)}};
const TICKS=[];
Object.assign(st,{warm:100,hat:false,hatOn:false,docked:false,chat:[],wheelAt:0,bet:null});
/* the homes were rebuilt bigger: saved furniture offsets from the old layout are dropped once */
TICKS.push(()=>{const d=st.furn._d;if(d&&!d.v3){d.pos={};d.v3=1;showHomes();save()}});
/* if a mode lost its owner, give control back */
TICKS.push(()=>{if(mode==='sit'&&!order)mode='';if(mode==='cook'&&!cooking)mode='';if(mode==='table'&&!match)leaveTable();if(mode==='fish'&&!fsh)mode='';if(mode==='rest'&&!rest_)mode='';if(mode==='piano'&&!panelOpen)mode='';
if(panelOpen&&$('veil').style.display==='none')panelOpen=false;if(mode==='fall'&&now-mt>2.6)mode='';if(mode==='hit'&&now-mt>.6)mode=''});
function dropTouch(){joy.id=null;joy.x=joy.y=0;$('knob').style.transform=''}
addEventListener('pointerup',e=>{if(typeof joy!=='undefined'&&e.pointerId===joy.id)dropTouch()},true);
addEventListener('blur',()=>{if(typeof joy!=='undefined'){dropTouch();look=null}});
/* drinks */
Object.assign(ITEMS,{soda:{n:'نوشابه',p:6,e:8,c:0x7a2a18,i:'🥤'},coffee:{n:'قهوه',p:7,e:14,c:0x5a361f,i:'☕'},bottle:{n:'آب معدنی',p:3,e:0,c:0x9fdcff,i:'🍶'}});
Object.assign(ICON,{soda:'🥤',coffee:'☕',bottle:'🍶'});
Object.assign(WET,{soda:25,coffee:15,bottle:45});
const DRINKS={water:0xbfe8ff,soda:0xd9343a,coffee:0xffffff,bottle:0x9fdcff,milk:0xffffff,juice:0xff9a2a};
const wetOf=k=>k==='water'?40:WET[k]||0;
function foodInfo(k){const it=ITEMS[k];if(!it)return'';return(it.e?' · سیری +'+fa(it.e):'')+(wetOf(k)?' · آب +'+fa(wetOf(k)):'')}
function cupInHand(k){const h=me.food;while(h.children.length>2)h.remove(h.children[2]);if(h.children[0])h.children[0].visible=h.children[1].visible=false;const g=grp(h,0,0,0);
mesh(Cy(.11,.085,.26,16),F(DRINKS[k],90),g);mesh(Cy(.112,.112,.02,16),F(0xffffff,60),g,0,.14,0);if(k==='coffee'){mesh(Cy(.098,.098,.01,16),F(0x5a361f),g,0,.155,0);mesh(new T.TorusGeometry(.06,.018,8,14),F(0xffffff),g,.13,0,0)}else mesh(Cy(.012,.012,.22,6),F(0xff5c8a),g,.03,.22,0).rotation.z=-.3}
const _hfD=handFood;handFood=k=>{_hfD(k);if(DRINKS[k]!==undefined)cupInHand(k);else{const h=me.food;if(h.children[0]&&!/^d[0-5]$/.test(k)){h.children[0].visible=h.children[1].visible=true}}};
const _eatD=eat;eat=k=>{if(DRINKS[k]!==undefined){if(!st.bag[k])return;if(mode==='sit'||mode==='eat'||mode==='fall')return say('الان نمی‌شود');st.bag[k]--;if(k==='water')st.bag.cup=(st.bag.cup||0)+1;
drinkUp(wetOf(k));feed(ITEMS[k].e||0);cupInHand(k);mode='eat';mt=now;tone(420,.35,.14,'sine',.5,780);save();return say(ITEMS[k].i+' '+ITEMS[k].n+foodInfo(k),3)}_eatD(k)};
const _restD=openRestaurant;openRestaurant=()=>{_restD();const b=$('panel');note(b,'🥤 نوشیدنی (می‌رود توی کوله):');const g=cards(b);for(const k of['bottle','soda','juice','milk','coffee'])card(g,ITEMS[k].i,ITEMS[k].n,fa(ITEMS[k].p)+' سکه'+foodInfo(k),()=>{if(st.coins<ITEMS[k].p)return say('سکه کافی نیست');st.coins-=ITEMS[k].p;st.bag[k]=(st.bag[k]||0)+1;gain(0);say(ITEMS[k].n+' رفت توی کوله')})};
/* group order: many things, one courier fee */
let cart={};
const priceOf=k=>/^d\d$/.test(k)?MENU[+k[1]].p:ITEMS[k].p;
openOrder=()=>{const b=panel('🛵 سفارش به خانه');if(st.deliv){const d=st.deliv;note(b,(d.here?'پیک دم در است: ':'در راه است: ')+Object.entries(d.items||{[d.k]:1}).map(([k,n])=>ITEMS[k].n+' × '+fa(n)).join('، '));if(!d.here)note(b,clock(Math.max(0,d.dur-(Date.now()-d.at)/1000)));return}
const keys__=Object.keys(cart),sum=keys__.reduce((a,k)=>a+priceOf(k)*cart[k],0);
note(b,'هرچند چیز می‌خواهی انتخاب کن؛ پول پیک فقط یک بار: '+fa(FEE)+' سکه. سکه‌ی تو: '+fa(st.coins));
if(keys__.length){note(b,'🧺 '+keys__.map(k=>ITEMS[k].n+' × '+fa(cart[k])).join('، ')+' — جمع با پیک: '+fa(sum+FEE)).className='money';
btn(b,'✅ سفارش بده',()=>{if(st.coins<sum+FEE)return say('سکه کافی نیست');st.coins-=sum+FEE;const items={...cart};st.deliv={k:Object.keys(items)[0],items,at:Date.now(),dur:Math.max(...Object.keys(items).map(k=>/^d\d$/.test(k)?MENU[+k[1]].s_:40))};cart={};gain(0);close_();say('سفارش ثبت شد. پیک می‌آورد دم خانه‌ات',4)},'w');
btn(b,'خالی کردن سبد',()=>{cart={};openOrder()},'x')}
const add=k=>()=>{cart[k]=(cart[k]||0)+1;openOrder()};
note(b,'رستوران');let g=cards(b);MENU.forEach((f,i)=>card(g,dishShot(i),f.n,fa(f.p)+' سکه · سیری +'+fa(f.e),add('d'+i)));
note(b,'سوپرمارکت و نوشیدنی');g=cards(b);for(const k in ITEMS)if(ITEMS[k].p)card(g,ITEMS[k].i,ITEMS[k].n,fa(ITEMS[k].p)+' سکه'+foodInfo(k),add(k))};
$('bOrder').onclick=openOrder;
takeDelivery=()=>{const d=st.deliv;if(!d||!d.here)return;const items=d.items||{[d.k]:1};for(const k in items)st.bag[k]=(st.bag[k]||0)+items[k];st.deliv=null;courier.g.visible=false;mode='cheer';mt=now;say('سفارش را تحویل گرفتی!');save()};
/* ---- the home corner: purifier, phone charger, rubbish bin ---- */
FURN.push(['tap','دستگاه تصفیه آب',40]);FIC.tap='🚰';HOME0.tap=[4,-5.4];FBOX.tap=[4,-5.4,.45,.35];
const DOCK=[2.2,-5.45],BIN=[6,-5.45];
function binModel(p,x,z){const g=grp(p,x,0,z);mesh(Cy(.34,.27,.85,18),F(0x3f9e6a,40),g,0,.43,0);mesh(Cy(.38,.38,.1,18),F(0x2a6a48,40),g,0,.9,0);mesh(Bx(.18,.06,.1),F(0x2a6a48),g,0,.99,0);for(const a of[-.6,0,.6])mesh(Bx(.05,.6,.05),F(0x2a6a48),g,Math.sin(a)*.32,.45,Math.cos(a)*.31);return g}
const water_=[],docks=myHomes.map(h=>{const{x,z}=h;
const t=h.f.tap=grp(sc,x,0,z);t.visible=false;mesh(Bx(.8,1.1,.55),F(0xf2f4f8,90),t,4,.55,-5.45);mesh(Bx(.6,.7,.4),F(0x5ad1e6,100),t,4,1.45,-5.5);mesh(Bx(.5,.45,.05),new T.MeshPhongMaterial({color:0x9fe6ff,transparent:true,opacity:.6,shininess:140}),t,4,1.45,-5.28);
mesh(Cy(.035,.035,.32,8),F(0xc7ccd6,120),t,4,1.02,-5.08).rotation.x=PI/2;mesh(Cy(.035,.035,.16,8),F(0xc7ccd6,120),t,4,.95,-4.93);mesh(Cy(.09,.075,.2,14),new T.MeshPhongMaterial({color:0xdff4ff,transparent:true,opacity:.6}),t,4,.62,-4.95);mesh(Bx(.4,.05,.3),F(0x8a909c),t,4,.5,-4.98);
const stream=mesh(Cy(.022,.022,.34,8),new T.MeshBasicMaterial({color:0x9fdcff,transparent:true,opacity:.8}),t,4,.74,-4.93);stream.visible=false;water_.push(stream);
const g=grp(sc,x+DOCK[0],0,z+DOCK[1]);mesh(Bx(1,.85,.55),F(0x8a5a36,20),g,0,.43,0);mesh(Bx(1.1,.08,.65),F(0xfff4dc),g,0,.9,0);mesh(Bx(.45,.14,.3),F(0x2b2b36,60),g,0,1,0);mesh(Cy(.015,.015,.7,6),F(0x222222),g,.45,.6,-.2);
const phone=grp(g,0,1.35,-.03);phone.rotation.x=-.2;mesh(Bx(.36,.66,.06),F(0x17141f,90),phone);const scr=mesh(Bx(.31,.58,.01),new T.MeshBasicMaterial({color:0x6fd3ff}),phone,0,0,.035);
const tag=label('🔌 شارژر',0,2.15,0,1.5,g);binModel(sc,x+BIN[0],z+BIN[1]);return{g,phone,scr,tag}});
for(const[x,z]of[[27.5,-13],[6.5,8],[-13,-6]]){binModel(sc,x,z);circles.push([x,z,.4])}
const townBins=[[27.5,-13],[6.5,8],[-13,-6]];
function openBin(){const b=panel('🗑️ سطل آشغال');let any=0;for(const k in st.bag){const n=st.bag[k],it=ITEMS[k];if(!(n>0)||!it)continue;any=1;const r=el('div',undefined,'row'),a=el('span');r.append(el('span',(it.i||'')+' '+it.n+' × '+fa(n)),a);
a.append(el('button','یکی','drop',()=>{st.bag[k]--;tone(180,.15,.18,'square',0,90);save();openBin()}),el('button','همه','x',()=>{st.bag[k]=0;delete st.age[k];tone(150,.25,.2,'square',0,70);save();openBin()}));b.append(r)}
if(!any)note(b,'چیزی برای دور ریختن نداری.')}
let tapUntil=0;
function openTap(){const b=panel('🚰 آب تصفیه');note(b,'آب بدن: '+fa(Math.round(st.water))+' از '+fa(100));
btn(b,'💧 آب بخور',()=>{drinkUp(45);tapUntil=now+2.5;cupInHand('water');mode='eat';mt=now;tone(420,.4,.15,'sine',.4,800);save();close_();say('چه آب زلالی!')},'w');
const n=st.bag.cup||0;if(n)btn(b,'🥤 پر کردن '+fa(n)+' لیوان از شیر',()=>{st.bag.water=(st.bag.water||0)+n;st.bag.cup=0;tapUntil=now+3;tone(300,1.2,.1,'sine',0,900);save();close_();say(fa(n)+' لیوان آب رفت توی کوله')},'w');else note(b,'لیوان خالی نداری؛ از سوپرمارکت بخر.')}
function dockPhone(){if(st.docked){st.docked=false;st.charging='';save();return say('📱 گوشی را از روی شارژر برداشتی ('+fa(Math.ceil(st.batt))+'٪)')}
const c=st.chargers;if(!c.fast&&!c.basic)return say('اول از سوپرمارکت شارژر بخر',4);st.docked=true;st.charging=st.batt<100?(c.fast?'fast':'basic'):'';save();say('🔌 گوشی را روی شارژر گذاشتی. وقتی خواستی برو، برش دار',4)}
const _showD=show;show=app=>{if(st.docked)return say('📱 گوشی روی شارژرِ خانه است. برو برش دار');_showD(app)};
TICKS.push(()=>{const mine=home_(),run=now<tapUntil;docks.forEach((d,i)=>{const own_=myHomes[i]===mine;d.phone.visible=own_&&st.docked;if(d.phone.visible)d.scr.material.color.setHex(st.batt>=100?0x6fe08a:0x6fd3ff);d.tag.visible=own_&&Math.hypot(st.x-d.g.position.x,st.z-d.g.position.z)<6;if(d.tag.visible)d.tag.set(st.docked?'🔌 '+fa(Math.ceil(st.batt))+'٪':'🔌 شارژر');water_[i].visible=own_&&run})});
/* ---- warmth, woolly hat and the fireplace ---- */
function beanie(rig,on){if(!on){if(rig.beanie)rig.beanie.visible=false;return}if(!rig.beanie){const g=rig.beanie=grp(rig.head,0,0,0),red=F(0xd9483b,10),wh=F(0xfff6ee,10);
mesh(new T.SphereGeometry(.62,24,12,0,PI*2,0,PI/2.1),red,g,0,.17,-.03,1.04,.95,1.04);mesh(new T.TorusGeometry(.61,.085,10,32),wh,g,0,.25,-.03).rotation.x=PI/2;mesh(S(.16),wh,g,0,.82,-.03)}rig.beanie.visible=true}
function buyHat(){if(st.hat){st.hatOn=!st.hatOn;save();return say(st.hatOn?'🧶 کلاه را سرت گذاشتی':'کلاه را برداشتی')}if(st.coins<30)return say('کلاه گرم ۳۰ سکه است');st.coins-=30;st.hat=st.hatOn=true;gain(0);say('🧶 کلاه گرم خریدی و پوشیدی!')}
const hatLabel=()=>st.hat?(st.hatOn?'🧶 برداشتن کلاه':'🧶 گذاشتن کلاه'):'🧶 کلاه گرم — ۳۰ سکه';
const _clothesD=openClothes;openClothes=()=>{_clothesD();btn($('panel'),hatLabel(),()=>{buyHat();close_()},'w')};
const _wardD=wardrobe;wardrobe=()=>{_wardD();if(st.hat)btn($('panel'),hatLabel(),()=>{buyHat();close_()},'w')};
USE.fire=['گرم شدن',()=>{const p=itemPos('fire');mode='lounge';riding=false;st.x=p.x;st.z=p.z-1.35;heading=0;say('🔥 چه گرمای خوبی!')}];
const inHome=()=>{const h=home_();return Math.abs(st.x-h.x)<8&&Math.abs(st.z-h.z)<6};
let warmShown=-1,coldSaid=false;
TICKS.push(dt=>{let d=0;const nearFire=st.furn.fire&&(()=>{const p=itemPos('fire');return Math.hypot(st.x-p.x,st.z-p.z)<2.8})();
if(nearFire)d=8;else if(inHome())d=.6;else if(mode==='bathing')d=1;else if(!duel&&!driving){const w=weather();d=st.hatOn?0:-(w==='snow'?.45:w==='rain'?.3:night>.4?.25:.1)}
st.warm=Math.max(0,Math.min(100,(st.warm??100)+d*dt));const n=Math.round(st.warm);if(n!==warmShown){warmShown=n;$('hfill').style.width=n+'%';$('htext').textContent='گرما: '+fa(n)}
if(n<=20&&!coldSaid){coldSaid=true;say('🥶 تایماز سردش شده! کلاه بپوش یا کنار شومینه گرم شو',5)}else if(n>40)coldSaid=false;
beanie(me,st.hatOn);if(me.body.position.x)me.body.position.x=0;if(n<=20&&mode===''){me.body.position.x=Math.sin(now*45)*.025;me.AL.sh.rotation.set(-.5,0,-.35);me.AR.sh.rotation.set(-.5,0,.35);me.AL.el.rotation.x=me.AR.el.rotation.x=-1.9}
if(online)for(const p of online.peers.values())beanie(p.rig,p.hat)});
/* ---- the blanket is pulled up over the sleeper ---- */
TICKS.push(dt=>{for(const h of myHomes){h.pull=h.blanket.visible?Math.min(1,(h.pull||0)+dt/1.8):0;const k=h.pull*h.pull*(3-2*h.pull);h.blanket.scale.z=.08+.92*k}});
/* ---- every nearby thing gets its own button ---- */
let extraActs=[],actKey='';
function homeList(){const h=home_(),out=[],add=(x,z,r,a)=>{const d=Math.hypot(st.x-x,st.z-z);if(d<r&&a)out.push({d:d/r,a})};
for(const k in SPOT)if(st.furn[k]){const o=offs(k),a=k==='sofa'?['لم دادن',()=>{mode='lounge';riding=false;st.x=h.x+.4+o[0];st.z=h.z+3.3+o[1];heading=PI}]:USE[k];add(h.x+SPOT[k][0]+o[0],h.z+SPOT[k][1]+o[1],1.3,a)}
if(st.furn.stove)add(h.stove.x,h.stove.z,1.5,['پختن',()=>openCook(h)]);
for(const k in st.broken)if(BREAK[k]&&st.furn[k]&&!st.repairs.some(r=>r.k===k)){const p=itemPos(k);add(p.x,p.z,2.1,['🔧 تعمیرکار',openRepair])}
add(h.bed.x,h.bed.z,2,['خواب',()=>sleep(h)]);
add(h.x+DOCK[0],h.z-4.6,1.3,[st.docked?'برداشتن گوشی':'گوشی روی شارژر',dockPhone]);
if(st.furn.tap){const o=offs('tap');add(h.x+4+o[0],h.z-4.6+o[1],1.3,['🚰 آب',openTap])}
add(h.x+BIN[0],h.z-4.6,1.2,['🗑️ سطل',openBin]);
return out.sort((a,b)=>a.d-b.d).map(o=>o.a)}
const _actD=action;action=()=>{extraActs=[];let first=null;
if(mode===''&&!duel&&!driving&&inHome()){const l=homeList();if(l.length){first=l[0];extraActs=l.slice(1,4)}}
if(!first){first=_actD();if(!first&&mode===''&&!duel&&townBins.some(([x,z])=>Math.hypot(st.x-x,st.z-z)<2))first=['🗑️ سطل',openBin]}
const f=friendActs();if(f.length){if(!first)first=f.shift();extraActs.push(...f)}return first};
TICKS.push(()=>{const list=panelOpen?[]:extraActs,key=list.map(a=>a[0]).join('|');if(key!==actKey){actKey=key;const box=$('acts');box.innerHTML='';list.forEach((a,i)=>box.append(el('button',a[0],'',()=>{const c=extraActs[i];if(c&&mode!=='eat'){c[1]();save()}})))}});
