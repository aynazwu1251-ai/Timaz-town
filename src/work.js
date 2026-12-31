/* ---------- mobile bank, helper jobs, dropping items, penalty kicks ---------- */
Object.assign(st,{card:'',mbank:false,task:null,ground:[]});
/* bank card */
const cardText=c=>c.replace(/(\d{4})(?=\d)/g,'$1 ');
const digits=t=>String(t).replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/\D/g,'');
const feeOf=n=>Math.floor(n*4/100);
function openBank(){const b=panel('🏦 بانک');note(b,'موجودی: '+fa(st.coins)+' سکه');
if(st.mbank){note(b,'همراه‌بانک فعال است. شماره کارت تو:');note(b,cardText(st.card)).className='money';return}
note(b,'با همراه‌بانک، شماره کارت می‌گیری و از گوشی پول منتقل می‌کنی.');btn(b,'فعال کردن همراه‌بانک — ۲۰ سکه',()=>{if(st.coins<20)return say('۲۰ سکه لازم داری');st.coins-=20;st.mbank=true;st.card='6037'+Array.from(crypto.getRandomValues(new Uint8Array(12)),v=>v%10).join('');gain(0);addSms('sys','🏦 همراه‌بانک فعال شد. کارت: '+cardText(st.card));openBank()},'w')}
const owner=c=>{if(online)for(const[id,p]of online.peers)if(p.card===c)return{id,name:p.name};return null};
let payCard='',paySum='';
function pay(card,n){const o=owner(card);if(!st.mbank||!o||!Number.isInteger(n)||n<1)return false;const total=n+feeOf(n);if(st.coins<total){say('موجودی کافی نیست');return false}
st.coins-=total;gain(0);net({t:'pay',to:o.id,c:n,card});addSms('sys','🏦 '+fa(n)+' سکه به '+o.name+' انتقال یافت. کارمزد: '+fa(feeOf(n)));return true}
APPS.money=b=>{note(b,'موجودی: '+fa(st.coins)+' سکه').className='money';if(!st.mbank)return note(b,'همراه‌بانک فعال نیست. برو ساختمان بانک و فعالش کن (۲۰ سکه).');
const k=el('div',undefined,'bankcard');k.append(el('small','بانک تایماز'),el('b',cardText(st.card)),el('span',st.name));b.append(k);
btn(b,'کپی شماره کارت',()=>navigator.clipboard?.writeText(st.card).then(()=>say('کپی شد'),()=>{}));
const c=el('input');c.placeholder='شماره کارت مقصد';c.inputMode='numeric';c.dir='ltr';c.value=payCard;const a=el('input');a.placeholder='مبلغ (سکه)';a.inputMode='numeric';a.value=paySum;const info=el('p','');
const check=()=>{payCard=c.value;paySum=a.value;const card=digits(c.value),n=+digits(a.value),o=owner(card);info.textContent=card.length<16?'':!o?'صاحب کارت پیدا نشد (باید در اتاق آنلاین باشد).':'به نام: '+o.name+(n>0?' · کارمزد: '+fa(feeOf(n))+' · جمع: '+fa(n+feeOf(n)):'')};
c.oninput=a.oninput=check;b.append(c,a,info);check();btn(b,'انتقال وجه',()=>{if(pay(digits(c.value),+digits(a.value))){paySum='';show('money')}else check()},'w')};
/* dropping items on the ground */
const newItemId=()=>Math.random().toString(36).slice(2,8);
function itemModel(k,x,z){const g=grp(sc,x,0,z),it=ITEMS[k];
mesh(new T.TorusGeometry(.55,.04,8,28),new T.MeshBasicMaterial({color:0xfff27a}),g,0,.08,0).rotation.x=PI/2;const m=grp(g,0,.5,0);
if(k==='fish'||k==='grill')fishModel(m,it.c).scale.setScalar(.6);
else if(k==='egg')mesh(S(.22),F(0xf6ead2,60),m,0,0,0,1,1.3,1);
else if(k==='cup'||k==='water'||k==='milk'||k==='juice'){mesh(Cy(.2,.14,.48,16),new T.MeshPhongMaterial({color:0xeef8ff,transparent:true,opacity:.55,shininess:100}),m);if(k!=='cup')mesh(Cy(.17,.13,.36,16),F(it.c,60),m,0,-.04,0)}
else if(/^d\d$/.test(k))dish(m,+k[1]).scale.setScalar(.8);
else if(k==='apple'||k==='tomato'){mesh(S(.25),F(it.c,70),m);mesh(Cy(.02,.02,.14,6),F(0x5a3b1c),m,0,.29,0)}
else{mesh(Bx(.46,.34,.46),F(it.c,30),m);mesh(Bx(.5,.1,.5),F(0xffffff,30),m,0,.02,0)}
const s=label('',0,1.35,0,1.8,g);s.set((it.i||'')+' '+it.n);return{g,m}}
const shown=new Map(),theirs=[];
function syncItem(e){net({t:'drop',id:e.id,k:e.k,x:e.x,z:e.z})}
function drop(k){if(!(st.bag[k]>0)||!ITEMS[k])return;if(mode==='sit'||mode==='table'||mode==='sleep'||duel)return say('الان نمی‌شود');if(st.ground.length>=20)return say('زیاد چیز روی زمین گذاشته‌ای. اول بعضی را بردار');
st.bag[k]--;const e={id:newItemId(),k,x:+(st.x+Math.sin(heading)*1.3).toFixed(2),z:+(st.z+Math.cos(heading)*1.3).toFixed(2)};st.ground.push(e);syncItem(e);save();say(ITEMS[k].n+' را روی زمین گذاشتی')}
function pickUp(e){const i=st.ground.indexOf(e);if(i<0)return;st.ground.splice(i,1);st.bag[e.k]=(st.bag[e.k]||0)+1;net({t:'gone',id:e.id});save();say(ITEMS[e.k].n+' رفت توی کوله')}
openBag=()=>{const b=panel('🎒 کوله‌پشتی');let any=0;for(const k in ITEMS){const n=st.bag[k],it=ITEMS[k];if(!n)continue;any=1;const r=el('div',undefined,'row'),acts=el('span');r.append(el('span',(it.i||'')+' '+it.n+' × '+fa(n)+foodInfo(k)),acts);
acts.append(el('button','بخور','',()=>{close_();eat(k)}));if(it.s)acts.append(el('button','بفروش '+fa(it.s),'',()=>{st.bag[k]--;gain(it.s);openBag()}));acts.append(el('button','بنداز','drop',()=>{close_();drop(k)}));b.append(r)}
if(!any)note(b,'کوله خالی است. از سوپرمارکت خرید کن.')};
$('bBag').onclick=openBag;
/* helper jobs from the phone */
const HELPERS=[['dog',0xc98a4b,'سگ کوچولو','🐶'],['cat',0xf2a14b,'گربه','🐱'],['rabbit',0xf1ece8,'خرگوش','🐰'],['bear',0x9a6a45,'خرس','🐻']].map(([kind,color,n,i])=>{const a=animal(kind,color,0,0,'',[]);a.g.visible=false;label(i+' کمک می‌خواهم!',0,3.4,0,2.6,a.g);return{a,n,i}});
const who=t=>HELPERS[t?.a]||HELPERS[0];
const mark=grp(sc,0,0,0);mesh(new T.CylinderGeometry(1.2,1.2,12,20,1,true),new T.MeshBasicMaterial({color:0x14e0cc,transparent:true,opacity:.35,side:T.DoubleSide,depthWrite:false}),mark,0,6,0);mark.visible=false;const markTag=label('',0,5.2,0,3.4,mark);let bye=null,marked='';
const PLACES_=[[10,14],[-30,6],[30,-30],[-55,30],[55,30],[-28,-48],[28,48],[66,-12],[-66,8],[8,66],[-12,-68],[50,-48]];
let offer=null;
function makeOffer(){const r=a=>Math.floor(Math.random()*a),type=['fish','egg','send','fetch'][r(4)],[x,z]=PLACES_[r(PLACES_.length)],house_=r(homes.length),n=type==='fish'?1+r(3):type==='egg'?1+r(4):1;
let far=Math.hypot(x,z-9);if(type==='send'||type==='fetch')far+=Math.hypot(homes[house_].x-x,homes[house_].z-z);
const reward=Math.round(8+far*.2+(type==='fish'?n*9:type==='egg'?n*5:type==='fetch'?8:4));return{a:r(HELPERS.length),type,x,z,house:house_,n,got:0,reward,far:Math.round(far),stage:'meet'}}
const taskText=t=>t.type==='fish'?fa(t.n)+' ماهی خام بیاور':t.type==='egg'?fa(t.n)+' تخم‌مرغ بیاور':t.type==='send'?'بسته‌ی '+who(t).n+' را به '+homes[t.house].name+' برسان':'از '+homes[t.house].name+' بسته بگیر و برای '+who(t).n+' بیاور';
const hard=t=>t.reward<30?'آسان':t.reward<55?'متوسط':'سخت';
APPS.help=b=>{const t=st.task;if(t){note(b,'کار فعلی: '+(t.stage==='meet'?'برو پیش '+who(t).n:taskText(t)+(t.n>1?' ('+fa(t.got)+' از '+fa(t.n)+')':'')));note(b,'دستمزد: '+fa(t.reward)+' سکه');btn(b,'🧭 مسیر را نشان بده',()=>{st.way=null;close_();say('فلش و ستون فیروزه‌ای مقصد را نشان می‌دهند')},'w');btn(b,'لغو کار',()=>{st.task=null;st.way=null;save();show('help')},'x');return}
offer=offer||makeOffer();note(b,'📍 '+who(offer).i+' '+who(offer).n+' کمک می‌خواهد.');note(b,taskText(offer));note(b,'فاصله: '+fa(offer.far)+' متر · '+hard(offer)+' · '+fa(offer.reward)+' سکه').className='money';
btn(b,'✅ قبول می‌کنم',()=>{st.task=offer;offer=null;st.way=null;save();close_();say('برو پیش '+who(st.task).n+'. فلش راه را نشان می‌دهد')},'w');btn(b,'یک کار دیگر',()=>{offer=makeOffer();show('help')},'w')};
const _home=APPS.home;APPS.home=b=>{_home(b);icons(b,[['🐾','خدمات‌رسانی','#2bb7b0',()=>show('help')]])};
/* where to go right now: the helper, the delivery house, or where the wanted thing is found */
function taskInfo(){const t=st.task;if(!t)return null;const h=homes[t.house],me_={x:t.x,z:t.z};
if(t.stage==='meet')return[me_,'📍 کمک‌خواه'];
if(t.stage==='back')return[me_,'↩️ بسته را بده'];
if(t.type==='send')return[h,'📦 محل تحویل'];
if(t.type==='fetch')return[h,'📦 بسته را بگیر'];
if((st.bag[t.type]||0)>=t.n-t.got)return[me_,'⬇️ اینجا بنداز'];
return t.type==='fish'?[dock,'🎣 اینجا ماهی بگیر']:[coop,'🥚 تخم‌مرغ بردار']}
function taskSpot(){const i=taskInfo();return i?{x:i[0].x,z:i[0].z}:null}
function reward(){const t=st.task,h=who(t);st.task=null;st.way=null;bye={h,x:t.x,z:t.z,until:now+2.5};st.coins+=t.reward;ui();mode='cheer';mt=now;addSms('sys',h.i+' ممنون! '+fa(t.reward)+' سکه دستمزدت واریز شد');say(h.i+' ممنون! '+fa(t.reward)+' سکه',4);save()}
function meet(){const t=st.task,h=who(t),b=panel(h.i+' '+h.n);note(b,taskText(t)+'.');note(b,'دستمزد: '+fa(t.reward)+' سکه');if(t.type==='fish'||t.type==='egg')note(b,'از کوله‌پشتی «بنداز» را بزن و کنار من بگذار.');
btn(b,t.type==='send'?'بسته را می‌گیرم':'باشه!',()=>{t.stage='go';st.way=null;save();close_()},'w')}
/* the helper collects what is dropped beside it */
function collect(){const t=st.task;if(!t||t.stage!=='go'||(t.type!=='fish'&&t.type!=='egg'))return;for(let i=st.ground.length-1;i>=0&&t.got<t.n;i--){const e=st.ground[i];if(e.k===t.type&&Math.hypot(e.x-t.x,e.z-t.z)<4){st.ground.splice(i,1);net({t:'gone',id:e.id});t.got++;say(who(t).i+' گرفتم! '+fa(t.got)+' از '+fa(t.n));save()}}if(t.got>=t.n)reward()}
const _act3=action;action=()=>{if(duel)return null;const near=(x,z,r)=>Math.hypot(st.x-x,st.z-z)<r;
if(mode===''){const t=st.task;if(t){const h=homes[t.house];
if(t.stage==='meet'&&near(t.x,t.z,3))return['گفت‌وگو',meet];
if(t.stage==='go'&&t.type==='send'&&near(h.x,h.z,3))return['تحویل بسته',reward];
if(t.stage==='go'&&t.type==='fetch'&&near(h.x,h.z,3))return['گرفتن بسته',()=>{t.stage='back';st.way=null;save();say('بسته را گرفتی. برای '+who(t).n+' ببر')}];
if(t.stage==='back'&&near(t.x,t.z,3))return['تحویل بسته',reward]}
const e=st.ground.find(e=>near(e.x,e.z,1.6));if(e)return['برداشتن',()=>pickUp(e)];
const o=theirs.find(e=>near(e.x,e.z,1.6));if(o)return['برداشتن',()=>net({t:'take',to:o.from,id:o.id})];
if(near(bank.x,bank.z,2.8))return['بانک',openBank]}
return _act3()};
const _rc4=receive;receive=d=>{if(online&&d.from){const p=online.peers.get(d.from);if(!p)return;
if(d.t==='pay'){if(st.mbank&&d.card===st.card&&Number.isInteger(d.c)&&d.c>0&&d.c<=100000){gain(d.c);addSms('sys','🏦 '+fa(d.c)+' سکه از '+p.name+' به کارتت واریز شد')}return}
if(d.t==='drop'){if(ITEMS[d.k]&&Number.isFinite(d.x)&&Number.isFinite(d.z)&&theirs.length<40&&!theirs.some(e=>e.id===d.id))theirs.push({id:d.id,k:d.k,x:d.x,z:d.z,from:d.from});return}
if(d.t==='gone'){const i=theirs.findIndex(e=>e.id===d.id&&e.from===d.from);if(i>=0)theirs.splice(i,1);return}
if(d.t==='take'){const i=st.ground.findIndex(e=>e.id===d.id);if(i>=0){const e=st.ground.splice(i,1)[0];net({t:'give',to:d.from,id:e.id,k:e.k});net({t:'gone',id:e.id});save()}return}
if(d.t==='give'){const i=theirs.findIndex(e=>e.id===d.id&&e.from===d.from);if(i>=0){theirs.splice(i,1);if(ITEMS[d.k]){st.bag[d.k]=(st.bag[d.k]||0)+1;save();say(ITEMS[d.k].n+' رفت توی کوله')}}return}}
_rc4(d);
if(online&&d.t==='join')for(const e of st.ground)syncItem(e);
if(online&&d.t==='welcome')for(const e of st.ground)syncItem(e);
if(online&&d.t==='pos'){const p=online.peers.get(d.from);if(p)p.card=digits(d.cd||'')}};
function workTick(){if(!online&&theirs.length)theirs.length=0;else if(online)for(let i=theirs.length-1;i>=0;i--)if(!online.peers.has(theirs[i].from))theirs.splice(i,1);
const all=st.ground.concat(theirs),ids=new Set(all.map(e=>e.id));
for(const e of all)if(ITEMS[e.k]&&!shown.has(e.id))shown.set(e.id,itemModel(e.k,e.x,e.z));
for(const[id,o]of shown)if(!ids.has(id)){sc.remove(o.g);shown.delete(id)}else{o.m.rotation.y=now*1.2;o.m.position.y=.55+Math.sin(now*2.5)*.08}
const t=st.task;if(bye&&now>bye.until)bye=null;for(const h of HELPERS){const at=t&&who(t)===h?t:bye&&bye.h===h?bye:null;h.a.g.visible=!!at;if(at){h.a.g.position.set(at.x,0,at.z);h.a.g.rotation.y=Math.atan2(st.x-at.x,st.z-at.z);h.a.b.position.y=Math.abs(Math.sin(now*(at===bye?9:2)))*(at===bye?.45:.08)}}
if(t)collect();const i=taskInfo();mark.visible=!!i;if(i){mark.position.set(i[0].x,0,i[0].z);if(marked!==i[1]){marked=i[1];markTag.set(marked)}}else marked=''}
/* penalty kick: draw the shot with your finger */
const BALL0={x:160,y:372},GOAL={l:40,r:280,t:70,b:190};
function makeShot(path){const a=BALL0,z=path[path.length-1],dx=z.x-a.x,dy=z.y-a.y,len=Math.hypot(dx,dy);if(path.length<2||len<60||dy>-40)return null;
let bend=0,L=0,prev=a;for(const p of path){const d=((p.x-a.x)*dy-(p.y-a.y)*dx)/len;if(Math.abs(d)>Math.abs(bend))bend=d;L+=Math.hypot(p.x-prev.x,p.y-prev.y);prev=p}
const ms=Math.max(60,z.t-path[0].t),power=Math.min(1,Math.max(0,(L/ms-.25)/1.4)),dur=1.05-power*.68;
const wild=power>.85?(power-.85)*260:0,end={x:z.x+(Math.random()-.5)*wild,y:z.y-Math.random()*wild*.8};
bend=Math.max(-90,Math.min(90,bend));const nx=dy/len,ny=-dx/len,ctrl={x:(a.x+end.x)/2+nx*bend*2,y:(a.y+end.y)/2+ny*bend*2};
/* the keeper first reads the straight line, then corrects late, so curve fools him */
const wrong=Math.random()<.08+power*.25+Math.abs(bend)/300,err=(Math.random()-.5)*(30+power*70);
const guess={x:(wrong?320-end.x:end.x+nx*bend*1.5)+err,y:end.y+(Math.random()-.5)*(20+power*50)};return{end,ctrl,dur,power,bend,guess,wrong,q:.7+Math.random()*.9}}
function keeperAt(s,u){const reach=100*(s.q||1)*Math.max(0,u*s.dur-.2),aim=u<.7||s.wrong?s.guess:s.end,tx=Math.max(GOAL.l+18,Math.min(GOAL.r-18,aim.x)),ty=Math.max(GOAL.t+22,Math.min(GOAL.b-40,aim.y)),dx=tx-160,dy=ty-145,d=Math.hypot(dx,dy)||1,k=Math.min(1,reach/d);return{x:160+dx*k,y:145+dy*k,lean:Math.max(-1.2,Math.min(1.2,dx/70))*k}}
function judge(s){const e=s.end,k=keeperAt(s,1),post=(Math.abs(e.x-GOAL.l)<9||Math.abs(e.x-GOAL.r)<9)&&e.y>GOAL.t-9&&e.y<GOAL.b||Math.abs(e.y-GOAL.t)<9&&e.x>GOAL.l&&e.x<GOAL.r;
if(post)return'post';if(e.x<GOAL.l||e.x>GOAL.r||e.y<GOAL.t||e.y>GOAL.b+6)return'out';const hand={x:k.x+Math.sin(k.lean)*30,y:k.y-Math.cos(k.lean)*26};
const d=Math.min(Math.hypot(e.x-k.x,e.y-k.y),Math.hypot(e.x-hand.x,e.y-hand.y));return d<34-s.power*14?'save':'goal'}
openPenalty=()=>{let shots=0,goals=0,path=null,trail=[],shot=null,t0=0,res='',raf=0,clock_=0;
const b=panel('⚽ پنالتی',()=>cancelAnimationFrame(raf)),info=note(b,''),c=el('canvas');c.width=320;c.height=420;c.style.touchAction='none';b.append(c);const g=c.getContext('2d');
const at=e=>{const r=c.getBoundingClientRect();return{x:(e.clientX-r.left)*320/r.width,y:(e.clientY-r.top)*420/r.height,t:e.timeStamp||clock_*1000}};
c.onpointerdown=e=>{if(shot||shots>=5)return;const p=at(e);if(Math.hypot(p.x-BALL0.x,p.y-BALL0.y)>50)return;path=[p];trail=path;c.setPointerCapture?.(e.pointerId)};
c.onpointermove=e=>{if(path&&path.length<300)path.push(at(e))};
c.onpointerup=c.onpointercancel=e=>{if(!path)return;path.push(at(e));shot=makeShot(path);if(!shot)trail=[];else{shots++;t0=clock_;res=''}path=null};
const line=(x1,y1,x2,y2,w,col)=>{g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke()};
const draw=ms=>{clock_=ms/1000;const sky_=g.createLinearGradient(0,0,0,90);sky_.addColorStop(0,'#16204a');sky_.addColorStop(1,'#3b4f8c');g.fillStyle=sky_;g.fillRect(0,0,320,90);
for(let i=0;i<150;i++)circle(g,(i*47)%320,22+(i%5)*11+Math.sin(clock_*3+i)*(res==='goal'?3:.6),4,['#ffd23d','#ff6f61','#6fd3ff','#ffffff','#b58cff'][i%5]);
for(let i=0;i<9;i++){g.fillStyle=i%2?'#4ca446':'#5bb552';g.fillRect(0,90+i*37,320,37)}
line(0,GOAL.b+3,320,GOAL.b+3,3,'#fff');g.strokeStyle='#fff';g.lineWidth=3;g.strokeRect(20,GOAL.b+3,280,110);circle(g,BALL0.x,BALL0.y+10,3,'#fff');
g.fillStyle='#0003';g.fillRect(GOAL.l,GOAL.t,240,120);for(let x=GOAL.l;x<=GOAL.r;x+=16)line(x,GOAL.t,x,GOAL.b,1,'#ffffff55');for(let y=GOAL.t;y<=GOAL.b;y+=15)line(GOAL.l,y,GOAL.r,y,1,'#ffffff55');
line(GOAL.l,GOAL.b,GOAL.l,GOAL.t,7,'#fff');line(GOAL.r,GOAL.b,GOAL.r,GOAL.t,7,'#fff');line(GOAL.l,GOAL.t,GOAL.r,GOAL.t,7,'#fff');
let u=shot?Math.min(1,(clock_-t0)/shot.dur):0;const k=shot?keeperAt(shot,u):{x:160+Math.sin(clock_*2)*4,y:145+Math.abs(Math.sin(clock_*5))*3,lean:0};
g.save();g.translate(k.x,k.y);g.rotate(k.lean);for(const s of[-1,1]){line(s*9,18,s*15,46,9,'#22223a');line(s*13,-12,s*(shot?22:30),shot?-40:-4,8,'#ff9a1f');circle(g,s*(shot?23:32),shot?-45:0,8,'#eafff0')}g.fillStyle='#ff9a1f';g.fillRect(-15,-20,30,40);g.fillStyle='#22223a';g.fillRect(-15,14,30,9);circle(g,0,-32,13,'#ffd6bb');g.fillStyle='#2b1a12';g.fillRect(-13,-46,26,9);g.restore();
for(let i=1;i<trail.length;i++)line(trail[i-1].x,trail[i-1].y,trail[i].x,trail[i].y,2+i/trail.length*5,'#ffe14d');
let bx=BALL0.x,by=BALL0.y,r=14;if(shot){const v=1-u;bx=v*v*BALL0.x+2*v*u*shot.ctrl.x+u*u*shot.end.x;by=v*v*BALL0.y+2*v*u*shot.ctrl.y+u*u*shot.end.y;r=14-u*5;
if(u>=1&&!res){res=judge(shot);if(res==='goal'){goals++;tone(523,.4,.15,'triangle',0,1047)}else tone(200,.3,.15,'square',0,90);if(shots>=5){const n=goals*2;if(goals>=3)won(n);else gain(n);save()}}
if(res==='save'){bx=k.x;by=k.y-6}
for(let i=1;i<5&&shot.power>.6&&u<1;i++)circle(g,bx-(shot.end.x-BALL0.x)*i*.02,by-(shot.end.y-BALL0.y)*i*.02,r-i*2,'#ffffff30')}
circle(g,bx,by+r*.2,r,'#0003');circle(g,bx,by,r,'#fff');for(let i=0;i<5;i++){const a=i*1.256+(shot&&u<1?clock_*12*Math.sign(shot.bend||1):0);circle(g,bx+Math.cos(a)*r*.6,by+Math.sin(a)*r*.6,r*.2,'#222')}circle(g,bx,by,r*.28,'#222');
if(res){g.font='bold 34px Tahoma';g.textAlign='center';g.fillStyle='#fff';g.strokeStyle='#2b2140';g.lineWidth=5;const t={goal:'گل! 🎉',save:'گلر گرفت! 🧤',out:'بیرون!',post:'تیرک!'}[res];g.strokeText(t,160,250);g.fillText(t,160,250)}
if(shot&&clock_-t0>shot.dur+1.3&&shots<5){shot=null;trail=[];res=''}
info.textContent=(shots<5?'از توپ بکش و رها کن · ':'تمام شد · ')+'گل '+fa(goals)+' · شوت '+fa(shots)+' از ۵';raf=requestAnimationFrame(draw)};raf=requestAnimationFrame(draw)};
