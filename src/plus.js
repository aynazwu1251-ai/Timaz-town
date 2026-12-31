/* ---------- server bank (unique cards, works offline friends) and detailed skins ---------- */
Object.assign(st,{regd:false,regName:'',paid:[]});
const CARD_PRICE=250;
async function bankApi(op,data){const r=await fetch('/api/bank/'+op,{method:'POST',body:JSON.stringify({sid:st.sid,name:st.name,...data})});if(!r.ok)throw 0;return r.json()}
const ERR={taken:'این شماره قبلاً ثبت شده است.',unknown:'چنین شماره کارتی ثبت نشده است.',self:'این کارت خودت است.',full:'صندوق گیرنده پر است.',none:'کارت تو هنوز ثبت نشده. کمی صبر کن.'};
const randomCard=()=>'6037'+Array.from(crypto.getRandomValues(new Uint8Array(12)),v=>v%10).join('');
let bankBusy=false,zeroTried=false;const ZERO='0000000000000000';
async function register(card){const r=await bankApi('register',{card});if(r.card){st.card=r.card;st.regd=true;st.regName=st.name;save()}return r}
async function bankSync(){if(!SERVER||!st.mbank||!st.sid||bankBusy)return;bankBusy=true;try{
if(!st.regd||st.regName!==st.name){const r=await register(st.card||randomCard());if(r.error==='taken'&&!st.regd)await register(randomCard())}
if(st.name==='تایماز'&&st.card!==ZERO&&!zeroTried){zeroTried=true;const r=await register(ZERO);if(r.card)addSms('sys','🏦 شماره کارت ویژه‌ی تایماز برایت ثبت شد: '+cardText(ZERO))}
const {items}=await bankApi('inbox',{});if(items&&items.length){for(const x of items){if(st.paid.includes(x.id)||!Number.isInteger(x.c)||x.c<1)continue;st.paid.push(x.id);gain(x.c);addSms('sys','🏦 '+fa(x.c)+' سکه از '+String(x.from)+' به کارتت واریز شد')}
while(st.paid.length>250)st.paid.shift();save();await bankApi('ack',{ids:items.map(x=>x.id)})}}catch(e){}bankBusy=false}
let paying=false;
async function transfer(card,n){if(paying||!st.mbank||card.length!==16||!Number.isInteger(n)||n<1)return;const fee=feeOf(n),total=n+fee;if(st.coins<total)return say('موجودی کافی نیست');
paying=true;st.coins-=total;gain(0);let r=null;try{r=await bankApi('pay',{card,amount:n,tx:newItemId()+newItemId()})}catch(e){}
if(r&&r.ok){addSms('sys','🏦 '+fa(n)+' سکه به '+r.name+' انتقال یافت. کارمزد: '+fa(fee));say('انتقال انجام شد ✅')}else{gain(total);say((r&&ERR[r.error])||'انتقال انجام نشد. اینترنت را بررسی کن',4)}paying=false;if(phoneOpen)show('money')}
function cardForm(b){note(b,'✨ شماره کارت دلخواه (۱۶ رقم) — '+fa(CARD_PRICE)+' سکه');const i=el('input');i.placeholder='۱۶ رقم دلخواه';i.inputMode='numeric';i.dir='ltr';i.maxLength=19;const info=el('p','');b.append(i,info);
btn(b,'ثبت کارت اختصاصی',async()=>{const c=digits(i.value);if(c.length!==16)return void(info.textContent='شماره باید ۱۶ رقم باشد.');if(c===st.card)return void(info.textContent='همین الان کارت توست.');if(st.coins<CARD_PRICE)return void(info.textContent='۲۵۰ سکه لازم داری.');
info.textContent='در حال بررسی...';st.coins-=CARD_PRICE;gain(0);try{const r=await register(c);if(r.card){info.textContent='ثبت شد ✅ '+cardText(r.card);addSms('sys','🏦 کارت تازه‌ی تو: '+cardText(r.card));return}info.textContent=ERR[r.error]||'ثبت نشد.'}catch(e){info.textContent='ثبت نشد. اینترنت را بررسی کن.'}gain(CARD_PRICE)},'w')}
openBank=()=>{const b=panel('🏦 بانک');note(b,'موجودی: '+fa(st.coins)+' سکه');if(!SERVER)return note(b,'همراه‌بانک فقط روی لینک بازی (سرور) کار می‌کند.');
if(st.mbank){note(b,'شماره کارت تو:');note(b,cardText(st.card)).className='money';return cardForm(b)}
note(b,'با همراه‌بانک، شماره کارت می‌گیری و از گوشی پول منتقل می‌کنی.');btn(b,'فعال کردن همراه‌بانک — ۲۰ سکه',async()=>{if(st.coins<20)return say('۲۰ سکه لازم داری');if(bankBusy)return;bankBusy=true;try{let r=await register(randomCard());if(!r.card)r=await register(randomCard());if(!r.card)throw 0;st.coins-=20;st.mbank=true;gain(0);addSms('sys','🏦 همراه‌بانک فعال شد. کارت: '+cardText(st.card));openBank()}catch(e){say('فعال نشد. اینترنت را بررسی کن')}bankBusy=false},'w')};
APPS.money=b=>{note(b,'موجودی: '+fa(st.coins)+' سکه').className='money';if(!SERVER)return note(b,'همراه‌بانک فقط روی لینک بازی کار می‌کند.');if(!st.mbank)return note(b,'همراه‌بانک فعال نیست. برو ساختمان بانک و فعالش کن (۲۰ سکه).');
const k=el('div',undefined,'bankcard');k.append(el('small','بانک تایماز'),el('b',cardText(st.card)),el('span',st.name));b.append(k);btn(b,'کپی شماره کارت',()=>navigator.clipboard?.writeText(st.card).then(()=>say('کپی شد'),()=>{}));
const c=el('input');c.placeholder='شماره کارت مقصد';c.inputMode='numeric';c.dir='ltr';c.value=payCard;const a=el('input');a.placeholder='مبلغ (سکه)';a.inputMode='numeric';a.value=paySum;const info=el('p','');let found='',asked='';
const text=()=>{const n=+digits(a.value);info.textContent=(found?found:'')+(n>0?' · کارمزد: '+fa(feeOf(n))+' · جمع: '+fa(n+feeOf(n)):'')};
const check=async()=>{payCard=c.value;paySum=a.value;const card=digits(c.value);if(card.length!==16){found='';asked='';return text()}if(card!==asked){asked=card;found='در حال بررسی...';text();try{const r=await bankApi('lookup',{card});if(asked!==card)return;found=r.name?'به نام: '+r.name:ERR[r.error]||'پیدا نشد'}catch(e){found='بررسی نشد';asked=''}}text()};
c.oninput=a.oninput=check;b.append(c,a,info);check();btn(b,'انتقال وجه',()=>{const n=+digits(a.value),card=digits(c.value);if(card.length!==16)return say('شماره کارت ۱۶ رقم است');paySum='';transfer(card,n)},'w');cardForm(b)};
let syncAt=0;function bankTick(){if(now>syncAt){syncAt=now+15;bankSync()}}
/* skins with real detail */
const _wearD=wear;wear=(rig,i)=>{_wearD(rig,i);const s=SKINS[rig.skin];
const pants={fast:0x23232e,fish:0x6b5a3a,chef:0x33333d,jump:0xd0d6e4,tireless:0x1b2f78,king:0x5a1440,fly:0x1f5f74}[s.pw];const shoe={fast:0xff3b2f,jump:0x8a93a8,tireless:0xe0353f,king:0xffc61f,fly:0x5ad1e6}[s.pw];
for(const leg of[rig.LL,rig.LR])leg.h.traverse(o=>{if(!o.isMesh)return;o.userData=o.userData||{};const base=o.userData.base||(o.userData.base=o.material);o.material=pants!==undefined&&(base===jean||base===jean2)?F(pants,20):shoe!==undefined&&base===white?F(shoe,60):base});
const h=rig.acc[0],t=rig.acc[1],gold=F(0xffc61f,100),dark=F(0x1d1a24,90),wht=F(0xffffff,60);
const ball=(p,r,c,x,y,z,sx=1,sy=1,sz=1)=>mesh(S(r),typeof c==='number'?F(c,80):c,p,x,y,z,sx,sy,sz),box=(p,a,b,c,m,x,y,z)=>mesh(Bx(a,b,c),m,p,x,y,z),ring=(p,r,w,m,y,sz=1)=>{const o=mesh(new T.TorusGeometry(r,w,8,32),m,p,0,y,0,1,sz,1);o.rotation.x=PI/2;return o};
if(s.hat==='cap'){ball(h,.07,0xffffff,0,.62,-.02);ball(h,.11,0xffffff,0,.45,.5,1,1,.25);box(t,.5,.6,.22,F(0x3a7bd5,30),0,.32,-.34);for(const x of[-.2,.2])box(t,.07,.75,.05,dark,x,.42,.27)}
if(s.hat==='shades'){for(const x of[-.13,.13]){box(h,.24,.03,.03,gold,x,.035,.5);box(h,.04,.03,.02,wht,x-.04,0,.51)}ring(t,.2,.02,gold,.74,.8);ball(t,.06,gold,0,.62,.27);for(const x of[-.5,.5])ball(h,.09,0x2f9e6a,x,-.02,0,.5,1,1)}
if(s.pw==='fast'){for(const x of[-.11,.11])box(t,.07,.66,.02,wht,x,.38,.275);for(let k=0;k<3;k++){const z=mesh(new T.ConeGeometry(.07,.3,4),F(0xffd23d,90),t,0,.62-k*.14,.29,1,1,.3);z.rotation.z=(k%2?1:-1)*.7}ball(h,.09,0xffd23d,0,.27,.53,1,1,.3)}
if(s.pw==='fish'){box(t,.6,.42,.07,F(0x8a7a4a,15),0,.28,.27);for(const x of[-.18,.18])box(t,.2,.16,.05,F(0x6b5a3a),x,.2,.32);const rod=mesh(Cy(.018,.025,1.8,8),F(0x8a5a36),t,.34,.6,-.4);rod.rotation.z=-.5;ball(h,.06,0xe0353f,.55,.46,.3);ball(t,.09,0xff8a2a,-.2,.45,.31,1.5,.7,.3)}
if(s.pw==='chef'){box(t,.56,.7,.04,wht,0,.18,.29);for(let k=0;k<3;k++)for(const x of[-.09,.09])ball(t,.035,dark,x,.62-k*.15,.3);const sc_=mesh(new T.ConeGeometry(.16,.22,3),F(0xe0353f),t,0,.76,.28);sc_.rotation.x=PI;const sp=mesh(Cy(.022,.022,.6,8),F(0xc7ccd6,100),t,.42,.3,.1);ball(t,.09,0xc7ccd6,.42,.66,.1,1,1.3,.4)}
if(s.pw==='jump'){box(t,.52,.62,.28,F(0xd8dde8,100),0,.35,-.36);for(const x of[-.15,.15]){mesh(Cy(.1,.12,.5,14),F(0x8a93a8,100),t,x,.32,-.55);ball(t,.09,new T.MeshBasicMaterial({color:0x6fe0ff}),x,.05,-.55)}box(t,.3,.2,.05,dark,0,.45,.27);[0xe0353f,0x3fb56b,0xffd23d].forEach((c,k)=>ball(t,.03,c,-.08+k*.08,.45,.31));ring(h,.66,.03,gold,.02)}
if(s.pw==='tireless'){const e=mesh(new T.CircleGeometry(.17,5),F(0xffd23d,100),t,0,.5,.3);ball(t,.07,0xe0353f,0,.5,.3,1,1,.3);ring(t,.31,.045,F(0xffc61f,100),.06,.74);for(const x of[-.44,.44])ball(t,.13,0xe0353f,x,.74,0,1,.6,1)}
if(s.pw==='king'){ring(t,.24,.07,wht,.8,.8);for(let k=0;k<8;k++)ball(t,.025,dark,Math.cos(k*.8)*.24,.83,Math.sin(k*.8)*.19);ball(t,.07,0xe0353f,0,.58,.3);ring(t,.31,.04,gold,.08,.74);for(const x of[-.44,.44])ball(t,.14,0xffc61f,x,.74,0,1,.55,1);box(t,.05,1.2,.05,gold,-.34,.2,-.38);box(t,.05,1.2,.05,gold,.34,.2,-.38);
const hand=grp(rig.AR.hd,0,0,0);rig.acc.push(hand);mesh(Cy(.032,.032,1.5,8),gold,hand,0,.2,.08);mesh(S(.13),new T.MeshBasicMaterial({color:0xff4d6a}),hand,0,1.04,.08);mesh(new T.TorusGeometry(.13,.028,8,16),gold,hand,0,.93,.08).rotation.x=PI/2;for(const a of[0,PI/2])mesh(Bx(.035,.2,.035),gold,hand,0,1.22,.08).rotation.z=a}
if(s.pw==='fly'){ball(t,.1,new T.MeshBasicMaterial({color:0x9ff0ff}),0,.5,.29,1,1.3,.4);ring(h,.3,.035,new T.MeshBasicMaterial({color:0xfff27a}),.82);ring(t,.3,.035,wht,.06,.74)}
for(const g of rig.acc)g.traverse(o=>{if(o.isMesh)o.castShadow=true})};
/* pictures of each skin for the shop and wardrobe */
const skinPics={};
function skinShot(i){if(skinPics[i])return skinPics[i];try{const r=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});r.setSize(200,260,false);
SKINS.forEach((s,k)=>{const scene=new T.Scene();scene.add(new T.HemisphereLight(0xffffff,0x88776a,.75));const d=new T.DirectionalLight(0xffffff,.55);d.position.set(2,4,4);scene.add(d);const rig=makeHero();rig.lastCol=st.col;wear(rig,k);scene.add(rig.hero);rig.hero.rotation.y=.45;
const c=new T.PerspectiveCamera(30,200/260,.1,30);c.position.set(0,2.4,8.6);c.lookAt(0,2,0);r.render(scene,c);const u=r.domElement.toDataURL();if(typeof u==='string'&&u.length>100)skinPics[k]=u});r.dispose();r.forceContextLoss?.()}catch(e){}return skinPics[i]||'🧍'}
skinButtons=(b,shop)=>{const g=cards(b);SKINS.forEach((s,i)=>{const have=st.skins.includes(i);if(!shop&&!have)return;card(g,skinShot(i),s.n,(s.d?'⚡'+s.d+' · ':'')+(st.skin===i?'✓ پوشیده‌ای':have?'بپوش':fa(s.p)+' سکه'),()=>{
if(!st.skins.includes(i)){if(st.coins<s.p)return say(fa(s.p)+' سکه لازم داری');st.coins-=s.p;st.skins.push(i);gain(0);say('مبارک! '+s.n)}useSkin(i);(shop?openClothes:wardrobe)()})})};
