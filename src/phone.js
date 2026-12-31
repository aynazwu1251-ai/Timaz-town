/* ---------- the phone: graphic screen, battery, chargers, apps ---------- */
Object.assign(st,{batt:100,chargers:{},charging:'',bank:100,track:0});
const CHARGERS=[['basic','شارژر معمولی',40,'در خانه، حدود ۳ دقیقه'],['fast','شارژر سریع',100,'در خانه، حدود ۱ دقیقه'],['bank','پاوربانک',80,'بیرون از خانه، یک بار شارژ کامل']];
const atHome=()=>{const h=home_();return Math.abs(st.x-h.x)<8&&Math.abs(st.z-h.z)<6};
let screen='home',draft='',pbar=null,lowWarned=false,snapping=0;
const dead=()=>st.batt<=0;
const status=()=>{const d=new Date();return d.toLocaleTimeString('fa-IR',{hour:'2-digit',minute:'2-digit'})+'   '+(st.charging?'⚡':st.batt<=20?'🪫':'🔋')+' '+fa(Math.ceil(st.batt))+'٪'};
function show(app){const b=panel('',()=>{phoneOpen=false});screen=app;phoneOpen=true;$('veil').className='ph';
pbar=el('div',status(),'pbar'+(st.batt<=20?' low':''));b.append(pbar);
if(dead()){note(b,'🪫 باتری خالی است.').className='dead';note(b,'پیامک‌ها می‌مانند تا گوشی را شارژ کنی.');plugButtons(b);return}
if(app!=='home')btn(b,'‹ برگشت',()=>show('home'),'back');
APPS[app](b)}
function plugButtons(b){const c=st.chargers;
if(st.charging){btn(b,'🔌 جدا کردن شارژر',()=>{st.charging='';save();show(screen)},'w');return}
if(c.basic||c.fast)btn(b,'⚡ وصل به شارژر',()=>{if(!atHome())return say('شارژر فقط در خانه‌ی خودت کار می‌کند');st.charging=c.fast?'fast':'basic';save();say('گوشی به شارژ زده شد. از خانه بیرون نرو');show(screen)},'w');
if(c.bank)btn(b,'🔋 وصل به پاوربانک ('+fa(Math.round(st.bank))+'٪)',()=>{if(st.bank<=0)return say('پاوربانک خالی است. در خانه شارژ می‌شود');st.charging='bank';save();show(screen)},'w');
if(!c.basic&&!c.fast&&!c.bank)note(b,'شارژر نداری. از سوپرمارکت بخر.')}
function icons(b,list){const g=el('div',undefined,'apps');b.append(g);for(const[i,n,c,fn]of list){const e=el('button','','',fn),p=el('i',i);p.style.background=c;e.append(p,el('span',n));g.append(e)}}
const TRACKN=['آرام','شاد','شبانه','خاموش'];
const APPS={
home(b){icons(b,[['💬','پیامک'+(st.unread?' ('+fa(st.unread)+')':''),'#35c46a',()=>show('sms')],['🗺️','نقشه','#3fa9f5',()=>{close_();$('map').onclick()}],['📷','دوربین','#6b6f80',()=>{close_();takePhoto()}],
['🎵','موسیقی','#e8508f',()=>show('music')],['🏦','بانک','#f2a21f',()=>show('money')],['🛵','سفارش','#e0533c',()=>{close_();openOrder()}],['🔋','باتری','#7b46b4',()=>show('power')]])},
sms(b){st.unread=0;badge();if(!st.sms.length)note(b,'پیامکی نداری.');for(const m of st.sms.slice(-10)){const e=note(b,m.t);e.className='sms '+m.f}
if(!online||!online.peers.size)return note(b,'برای پیامک دادن، دوستت باید در اتاق آنلاین باشد.');
const i=el('input');i.placeholder='پیامک به دوستت';i.maxLength=120;i.value=draft;i.oninput=()=>draft=i.value;b.append(i);btn(b,'ارسال ✉️',()=>{const t=i.value.trim();draft='';if(t)sendSms(t)},'w');for(const t of['کجایی؟','بیا خانه‌ی من','بریم دوئل 🎯'])btn(b,t,()=>sendSms(t))},
music(b){TRACKN.forEach((n,i)=>btn(b,(st.track===i?'✓ ':'')+'🎵 '+n,()=>{st.track=i;wake();save();show('music')},'w'));if(!soundOn)note(b,'صدای بازی خاموش است؛ از «بیشتر» روشنش کن.')},
money(b){note(b,'موجودی تو: '+fa(st.coins)+' سکه').className='money';if(!online||!online.peers.size)return note(b,'برای فرستادن سکه، دوستت باید آنلاین باشد.');
for(const[id,p]of online.peers){note(b,'فرستادن به '+p.name);for(const n of[5,20,50])btn(b,fa(n)+' سکه',()=>{if(st.coins<n)return say('سکه کافی نیست');st.coins-=n;gain(0);net({t:'gift',to:id,c:n});addSms('sys','🏦 '+fa(n)+' سکه برای '+p.name+' فرستادی');show('money')})}},
power(b){const m=el('div',undefined,'cell'),f=el('div');f.style.width=st.batt+'%';f.style.background=st.batt<=20?'#e0393c':'#3fb56b';m.append(f);b.append(m);note(b,fa(Math.ceil(st.batt))+'٪ '+(st.charging?'· در حال شارژ':''));plugButtons(b);note(b,'هرچه گوشی باز بماند، باتری تندتر خالی می‌شود.')}};
openPhone=()=>{const typing=document.activeElement?.tagName==='INPUT';show(screen);if(typing)$('panel').querySelector?.('input')?.focus()};
$('bPhone').onclick=()=>show(st.unread?'sms':'home');
const _ring=ring;ring=()=>{if(!dead())_ring()};
/* chargers are sold in the supermarket */
const _market=openMarket;openMarket=()=>{_market();const b=$('panel');note(b,'📱 لوازم گوشی:');const g=cards(b);for(const[k,n,p,d]of CHARGERS)card(g,k==='bank'?'🔋':k==='fast'?'🚀':'🔌',n,st.chargers[k]?'✓ داری':fa(p)+' سکه · '+d,()=>{if(st.chargers[k])return;if(st.coins<p)return say('سکه کافی نیست');st.coins-=p;st.chargers[k]=1;gain(0);say(n+' خریدی!');openMarket()})};
/* camera: a picture of me, and my friend if close */
function takePhoto(){if(duel||mode==='sit'||mode==='table')return say('الان نمی‌شود');riding=false;mode='wave';mt=now;snapping=now+.7;say('لبخند بزن! 📸',1)}
const _cam=lifeCam;lifeCam=()=>{_cam();if(!snapping)return;let fx=st.x,fz=st.z,far=6.5;if(online)for(const p of online.peers.values())if(Math.hypot(p.x-st.x,p.z-st.z)<6){fx=(st.x+p.x)/2;fz=(st.z+p.z)/2;far=9}
cam.position.set(fx+Math.sin(heading)*far,3.6,fz+Math.cos(heading)*far);cam.lookAt(fx,2,fz)};
function snap(){if(!snapping||now<snapping)return;snapping=0;let url='';try{url=cv.toDataURL('image/jpeg',.85)}catch(e){}
if(typeof url!=='string'||url.length<100)return say('عکس گرفته نشد');st.batt=Math.max(0,st.batt-2);const b=panel('📸 عکس تو'),img=el('img');img.src=url;img.style.width='100%';img.style.borderRadius='12px';b.append(img);
const a=el('a','⬇️ ذخیره‌ی عکس','save');a.href=url;a.download='taymaz-photo.jpg';b.append(a);note(b,'اگر دکمه کار نکرد، انگشتت را روی عکس نگه دار.')}
function phoneTick(dt){
if(st.charging){const k=st.charging;if(k!=='bank'&&!st.docked&&!atHome()){st.charging='';say('از خانه بیرون رفتی؛ شارژر جدا شد')}
else if(k==='bank'){const n=Math.min(dt*100/180,st.bank,100-st.batt);st.bank-=n;st.batt+=n;if(st.bank<=0||st.batt>=100){st.charging='';say(st.batt>=100?'گوشی پر شد 🔋':'پاوربانک خالی شد')}}
else{st.batt=Math.min(100,st.batt+dt*100/(k==='fast'?60:180));if(st.batt>=100){st.charging='';say('گوشی پر شد 🔋')}}}
else st.batt=Math.max(0,st.batt-dt*(100/5400)*(phoneOpen?2:1));
if(st.chargers.bank&&st.charging!=='bank'&&(st.chargers.basic||st.chargers.fast)&&atHome())st.bank=Math.min(100,st.bank+dt*100/180);
if(st.batt<=20&&!st.charging&&!lowWarned){lowWarned=true;say('🪫 باتری گوشی کم است',4)}else if(st.batt>30)lowWarned=false;
if(phoneOpen&&pbar){const t=status();if(pbar.textContent!==t)pbar.textContent=t;if(dead()&&!st.charging&&!pbar.wasDead){pbar.wasDead=true;show(screen)}}
const e=$('bPhone'),t=dead()?'🪫':(st.charging?'⚡':st.batt<=20?'🪫':'📱')+(st.unread&&!dead()?fa(st.unread):'');if(e.textContent!==t)e.textContent=t}
