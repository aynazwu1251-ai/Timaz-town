/* ---------- speech bubbles, chat history, phone icon, slaps and shoves, lucky wheel, betting app ---------- */
const clockNow=at=>new Date(at).toLocaleTimeString('fa-IR',{hour:'2-digit',minute:'2-digit'});
function logChat(n,t){st.chat.push({n,t:String(t).slice(0,80),at:Date.now()});while(st.chat.length>40)st.chat.shift();save()}
function speak(rig,t){if(!rig.bub){rig.bub=label('',0,5.15,0,3.6,rig.hero)}rig.bub.set('💬 '+String(t).slice(0,40),'#fff6c9');rig.bub.visible=true;rig.bubAt=now+5}
const _netS=net;net=o=>{if((o.t==='say'||o.t==='sms')&&online&&online.peers.size&&!o.logged){o.logged=1;logChat(st.name,o.text)}_netS(o)};
const _rcS=receive;receive=d=>{if(online&&d.from){const p=online.peers.get(d.from);if(!p)return;
if(d.t==='say'||d.t==='sms'){const t=String(d.text).slice(0,80);speak(p.rig,t);logChat(p.name,t);if(d.t==='sms')say(p.name+': '+t,5)}
if(d.t==='hit'){if(Math.hypot(p.x-st.x,p.z-st.z)<6)struck(p,d.k);return}
if(d.t==='pos'){p.ph=d.ph===1;p.hat=d.ht===1}}
_rcS(d)};
const _chatS=openChat;openChat=()=>{_chatS();const b=$('panel');note(b,'🕘 تاریخچه‌ی پیام‌ها:');if(!st.chat.length)note(b,'هنوز پیامی رد و بدل نشده.');for(const m of st.chat.slice(-15).reverse())note(b,clockNow(m.at)+' · '+m.n+': '+m.t).className='sms '+(m.n===st.name?'me':'them')};
TICKS.push(()=>{if(!online)return;for(const p of online.peers.values()){const r=p.rig;if(r.bub)r.bub.visible=now<r.bubAt;
if(p.ph&&!r.phIcon){r.phIcon=label('📱',0,4.65,0,1.2,r.hero);r.phone=grp(r.AR.hd,0,-.08,.1);mesh(Bx(.17,.3,.035),F(0x17141f,90),r.phone);mesh(Bx(.14,.25,.005),new T.MeshBasicMaterial({color:0x9fe6ff}),r.phone,0,0,-.022)}
if(r.phIcon){r.phIcon.visible=r.phone.visible=!!p.ph;if(p.ph&&(p.m===''||p.m==='sit')){r.AR.sh.rotation.set(-.75,0,.2);r.AR.el.rotation.x=-1.6}}}});
/* ---- slap (a joke) and shove (interrupts what the friend was doing) ---- */
let strikeAt=0,safeUntil=0,slapAt=-9;
const dizzy=[];function starsOn(rig){if(!rig.stars){rig.stars=[0,1,2,3].map(()=>label('⭐',0,0,0,.7,rig.hero))}rig.starAt=now;if(!dizzy.includes(rig))dizzy.push(rig)}
function strike(id,k){const p=online?.peers.get(id);if(!p||now<strikeAt)return;strikeAt=now+2.5;heading=Math.atan2(p.x-st.x,p.z-st.z);riding=false;mode='hit';mt=now;net({t:'hit',to:id,k});
tone(k==='slap'?900:160,.12,.25,'square',.15,k==='slap'?200:60);starsOn(p.rig);say(k==='slap'?'✋ یک کشیده‌ی آبدار به '+p.name+'! 😂':'👊 '+p.name+' را هل دادی')}
function friendActs(){const out=[];if(!online||duel||driving||mode!=='')return out;for(const[id,p]of online.peers)if(Math.hypot(p.x-st.x,p.z-st.z)<2.8&&p.m!=='fall'&&p.m!=='gun'&&p.m!=='drive'&&p.m!=='ride'){out.push(['✋ کشیده',()=>strike(id,'slap')],['👊 هلش بده',()=>strike(id,'push')]);break}return out}
function interrupt(){
if(cooking){const need=RECIPES.find(r=>r[0]===cooking.out)?.[1]||[];for(const k of need)st.bag[k]=(st.bag[k]||0)+1;cooking=null;pan.position.y=-9;for(const s of smoke)s.position.y=-9;say('آشپزی به هم ریخت! مواد برگشت توی کوله، دوباره بپز',4)}
if(panelOpen)close_();if(mode==='sit'&&order)standUp();if(wjob)endShift('شیفت به هم خورد؛ دوباره شروع کن');if(race)stopRace();if(flying)land();riding=false;running=false;runUI()}
function struck(p,k){if(k==='slap'){slapAt=now;starsOn(me);tone(900,.12,.25,'square',0,200);try{navigator.vibrate?.(120)}catch(e){}return say('✋ '+p.name+' بهت کشیده زد! 😂 (فقط شوخی)',4)}
if(k!=='push'||now<safeUntil||duel||driving||mode==='ride'||mode==='table'||mode==='rest'||mode==='sleep'||order&&order.phase==='eat')return;safeUntil=now+8;interrupt();mode='fall';mt=now;py=0;starsOn(me);tone(120,.3,.3,'square',0,45);try{navigator.vibrate?.(250)}catch(e){}say('💫 '+p.name+' تو را انداخت!',3)}
const _poseS=pose;pose=(rig,m,c,moving,w,air)=>{if(m==='fall'){_poseS(rig,'',c,false,w,0);const down=Math.min(1,c/.3),up=Math.max(0,Math.min(1,(c-2.1)/.5)),k=down*(1-up);rig.body.rotation.x=-PI/2*k;rig.body.position.y=1.05*k;rig.AL.sh.rotation.set(0,0,1.4*k);rig.AR.sh.rotation.set(0,0,-1.4*k);rig.LL.h.rotation.x=-.35*k;return}
_poseS(rig,m==='hit'?'':m,c,moving,w,air);if(m==='hit'){const u=Math.min(1,c/.35);rig.AR.sh.rotation.set(-1.45,0,-1.3+1.9*u);rig.AR.el.rotation.x=-.25;rig.body.rotation.y=-.45+.9*u}};
TICKS.push(()=>{const u=now-slapAt;if(u<.7){me.head.rotation.y=Math.sin(Math.min(1,u/.5)*PI)*.9}else if(me.head.rotation.y)me.head.rotation.y=0;
for(let i=dizzy.length-1;i>=0;i--){const r=dizzy[i],a=now-r.starAt,on=a<1.8;r.stars.forEach((s,j)=>{s.visible=on;s.position.set(Math.cos(now*6+j*PI/2)*.75,3.55,Math.sin(now*6+j*PI/2)*.75)});if(!on)dizzy.splice(i,1)}});
/* ---- lucky wheel: free once every 24 hours ---- */
const PRIZES=[50,75,100,125,150,175,200,250],WHEEL_WAIT=86400000;
function openWheel(){let a=0,spin=null,raf=0;const b=panel('🎡 گردونه‌ی شانس',()=>cancelAnimationFrame(raf)),info=note(b,''),c=el('canvas');c.width=c.height=300;b.append(c);const g=c.getContext('2d'),N=PRIZES.length,seg=PI*2/N;
const wait=()=>Math.max(0,(st.wheelAt||0)+WHEEL_WAIT-Date.now());
const go=btn(b,'بچرخان!',()=>{if(spin||wait())return;const i=Math.floor(Math.random()*N);st.wheelAt=Date.now();st.coins+=PRIZES[i];save();spin={t:now,i,from:a,to:a-(a%(PI*2))+PI*2*6-(i+.5)*seg-PI/2}},'w');
const draw=()=>{if(spin){const u=Math.min(1,(now-spin.t)/4),e=1-Math.pow(1-u,3),na=spin.from+(spin.to-spin.from)*e;if(Math.floor(na/seg)!==Math.floor(a/seg))tone(900,.03,.08,'square');a=na;if(u>=1){ui();mode='cheer';mt=now;info.textContent='🎉 '+fa(PRIZES[spin.i])+' سکه بردی!';tone(784,.4,.2,'triangle',0,1568);spin=null}}
g.clearRect(0,0,300,300);for(let i=0;i<N;i++){g.fillStyle=['#e0533c','#f2a21f','#2f9e6a','#2f7fd6','#7b46b4','#d9569b','#2bb7b0','#c99a1c'][i];g.beginPath();g.moveTo(150,155);g.arc(150,155,135,a+i*seg,a+(i+1)*seg);g.fill();g.save();g.translate(150,155);g.rotate(a+(i+.5)*seg);g.fillStyle='#fff';g.font='bold 22px Tahoma';g.textAlign='center';g.textBaseline='middle';g.fillText(fa(PRIZES[i]),90,0);g.restore()}
circle(g,150,155,24,'#fff');circle(g,150,155,14,'#2b2140');g.fillStyle='#2b2140';g.beginPath();g.moveTo(136,4);g.lineTo(164,4);g.lineTo(150,40);g.fill();
const w=wait();if(!spin){go.textContent=w?'بعدی تا '+fa(Math.floor(w/3600000))+' ساعت و '+fa(Math.ceil(w%3600000/60000))+' دقیقه':'بچرخان! (رایگان)'}raf=requestAnimationFrame(draw)};draw()}
const _funS=openFun;openFun=()=>{_funS();const b=$('panel');btn(b,'🎡 گردونه‌ی شانس',openWheel,'w');btn(b,hatLabel(),()=>{buyHat();close_()},'w')};
/* ---- betting app: game coins only, at most 100 coins of stakes a day ---- */
const BET_MAX=100;let betAmt=10,betMsg='';
const betDay=()=>new Date().toDateString();
const betLeft=()=>{if(!st.bet||st.bet.day!==betDay())st.bet={day:betDay(),used:0};return BET_MAX-st.bet.used};
function betResult(delta,used,text){st.coins=Math.max(0,st.coins+delta);st.bet.used+=used;ui();save();betMsg=text+(delta>0?' · +'+fa(delta)+' سکه':delta<0?' · '+fa(-delta)+' سکه باختی':' · سکه‌ات برگشت');tone(delta>0?880:delta<0?180:440,.3,.18,'triangle',0,delta>0?1760:delta<0?90:440)}
function betHead(b,guide){note(b,'📘 '+guide);note(b,'سکه: '+fa(st.coins)+' · سهم امروز: '+fa(betLeft())+' از '+fa(BET_MAX));
const i=el('input');i.inputMode='numeric';i.placeholder='مبلغ شرط';i.value=betAmt;i.oninput=()=>betAmt=+digits(i.value)||0;b.append(i);if(betMsg)note(b,betMsg).className='money'}
function betStake(){const n=betAmt;if(!Number.isInteger(n)||n<1){say('مبلغ را وارد کن');return 0}if(n>betLeft()){say('امروز فقط '+fa(betLeft())+' سکه‌ی دیگر می‌توانی شرط ببندی',4);return 0}if(n>st.coins){say('سکه کافی نیست');return 0}return n}
const WIRES=[['زرد','#f2c21f',1.9,.5],['قرمز','#e0393c',2.4,.4],['آبی','#2f7fd6',2.8,.34]];
const BETS={betOE:['🔢','زوج یا فرد'],betBomb:['💣','خنثی کردن بمب'],betRPS:['✂️','سنگ کاغذ قیچی'],betCoin:['🪙','شیر یا خط']};
APPS.bet=b=>{betMsg='';note(b,'🎲 فقط سکه‌ی بازی · روزی حداکثر '+fa(BET_MAX)+' سکه شرط');note(b,'امروز مانده: '+fa(betLeft())+' سکه').className='money';for(const k in BETS)btn(b,BETS[k][0]+' '+BETS[k][1],()=>show(k),'w')};
APPS.betOE=b=>{betHead(b,'مبلغ را بزن و زوج یا فرد را حدس بزن. عددی از ۱ تا ۱۰۰ می‌آید. درست: دو برابر مبلغ به حسابت برمی‌گردد. غلط: مبلغ را می‌بازی.');
for(const[t,odd]of[['فرد',1],['زوج',0]])btn(b,t,()=>{const n=betStake();if(!n)return;const r=1+Math.floor(Math.random()*100),ok=r%2===odd;betResult(ok?n:-n,n,'عدد '+fa(r)+' آمد');show('betOE')},'w')};
APPS.betCoin=b=>{betHead(b,'شیر یا خط را انتخاب کن. درست: دو برابر مبلغ به حسابت برمی‌گردد. غلط: مبلغ را می‌بازی.');
for(const[t,v]of[['🦁 شیر',0],['➖ خط',1]])btn(b,t,()=>{const n=betStake();if(!n)return;const r=Math.random()<.5?0:1;betResult(r===v?n:-n,n,r?'➖ خط آمد':'🦁 شیر آمد');show('betCoin')},'w')};
APPS.betRPS=b=>{betHead(b,'با ربات سنگ کاغذ قیچی کن. برد: دو برابر مبلغ برمی‌گردد. مساوی: سکه‌ات برمی‌گردد و از سهم روزانه کم نمی‌شود. باخت: مبلغ را می‌بازی.');
['✊ سنگ','✋ کاغذ','✌️ قیچی'].forEach((t,i,all)=>btn(b,t,()=>{const n=betStake();if(!n)return;const r=Math.floor(Math.random()*3),res=(i-r+3)%3;betResult(res===1?n:res===2?-n:0,res?n:0,'ربات: '+all[r]);show('betRPS')},'w'))};
APPS.betBomb=b=>{betHead(b,'یک سیم را ببُر. اگر بمب خنثی شد، مبلغ ضربدر ضریب آن سیم به حسابت برمی‌گردد؛ اگر منفجر شد فقط مبلغ شرط را می‌بازی. شانس: زرد ۵۰٪، قرمز ۴۰٪، آبی ۳۴٪.');
const bomb=note(b,betMsg.includes('منفجر')?'💥':betMsg.includes('خنثی شد')?'😮‍💨💣':'💣');bomb.style.fontSize='54px';
for(const[n_,col,m,p]of WIRES){const e=btn(b,'✂️ سیم '+n_+' — ضریب '+fa(m),()=>{const n=betStake();if(!n)return;const ok=Math.random()<p;betResult(ok?Math.round(n*m)-n:-n,n,ok?'بمب خنثی شد':'بمب منفجر شد');show('betBomb')},'w');e.style.background=col}};
const _homeS=APPS.home;APPS.home=b=>{_homeS(b);icons(b,[['🎲','شرط‌بندی','#c0392b',()=>show('bet')],['🎡','گردونه','#d9569b',openWheel]])};
