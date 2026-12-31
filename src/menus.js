/* ---------- panels ---------- */
let closer=null,panelOpen=false;
function el(tag,text,cls,fn){const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;if(fn)e.onclick=fn;return e}
function close_(){if(closer){const f=closer;closer=null;f()}panelOpen=false;$('veil').style.display='none';$('veil').className=''}
function panel(title,onClose){close_();closer=onClose||null;panelOpen=true;joy.x=joy.y=0;const p=$('panel');p.innerHTML='';p.append(el('h3',title));
const body=el('div');p.append(body,el('button','بستن','x w',close_));$('veil').style.display='flex';return body}
const note=(b,t)=>{const e=el('p',t);b.append(e);return e};
const btn=(b,t,fn,cls)=>{const e=el('button',t,cls,fn);b.append(e);return e};
function row(b,text,label_,fn){const r=el('div',undefined,'row');r.append(el('span',text),el('button',label_,'',fn));b.append(r)}
function openRestaurant(){const b=panel('رستوران');
if(st.job<0&&!wjob&&!order){btn(b,'کار پیک: بردن غذا (۲۵ سکه)',()=>{st.job=Math.floor(Math.random()*homes.length);close_();ui();say('غذا را به '+homes[st.job].name+' ببر')},'w');
btn(b,'کار گارسونی: ۵ مشتری (هر کدام ۸ سکه)',()=>{close_();startShift()},'w')}
if(order||st.job>=0||wjob)return note(b,'اول کار یا سفارش فعلی را تمام کن.');
note(b,'سکه‌ی تو: '+fa(st.coins));const g=cards(b);for(const f of MENU)card(g,dishShot(MENU.indexOf(f)),f.n,fa(f.p)+' سکه · سیری +'+fa(f.e)+' · '+clock(f.s_),()=>{close_();orderFood(f)})}
const cards=b=>{const g=el('div',undefined,'cards');b.append(g);return g};
function card(g,icon,name,sub,fn){const e=el('button','','',fn);let pic;if(String(icon).startsWith('data:')){pic=el('img');pic.src=icon;pic.alt=name}else pic=el('i',icon);e.append(pic,el('div',name),el('div',sub));g.append(e)}
function openMarket(){const b=panel('سوپرمارکت'),info=note(b,'سکه‌ی تو: '+fa(st.coins)),g=cards(b);
for(const k in ITEMS){const it=ITEMS[k];if(!it.p)continue;card(g,it.i,it.n,fa(it.p)+' سکه'+foodInfo(k),()=>{if(st.coins<it.p){info.textContent='سکه کافی نیست.';return}st.coins-=it.p;st.bag[k]=(st.bag[k]||0)+1;info.textContent=it.n+' رفت توی کوله. سکه‌ی تو: '+fa(st.coins);did('shop');ui()})}}
function openBag(){const b=panel('کوله‌پشتی');let any=0;for(const k in ITEMS){const n=st.bag[k],it=ITEMS[k];if(!n)continue;any=1;
const r=el('div',undefined,'row'),acts=el('span');r.append(el('span',(it.i||'')+' '+it.n+' × '+fa(n)),acts);
acts.append(el('button','بخور','',()=>{close_();eat(k)}));if(it.s)acts.append(el('button','بفروش '+fa(it.s),'',()=>{st.bag[k]--;gain(it.s);openBag()}));b.append(r)}
if(!any)note(b,'کوله خالی است. از سوپرمارکت خرید کن.')}
function openClothes(){const b=panel('رنگ پافر (۲۰ سکه)');COLORS.forEach((c,i)=>{const e=btn(b,c[2],()=>{if(i===st.col)return;if(st.coins<20)return say('۲۰ سکه لازم داری');st.coins-=20;st.col=i;gain(0);close_();say('مبارک!')});e.style.background='#'+c[0].toString(16).padStart(6,'0')})}
function buyBike(){if(st.bike)return say('دوچرخه داری. دکمه‌ی «دوچرخه» را بزن');if(st.coins<30)return say('دوچرخه ۳۰ سکه است');st.coins-=30;st.bike=true;gain(0);say('دوچرخه خریدی! دکمه‌ی «دوچرخه» را بزن',4)}
function applyFurn(home,list){for(const k in home.f)home.f[k].visible=!!list[k]}
function showHomes(){furnBoxes.length=0;const mine=myN();for(const h of myHomes){let list={},name='';
if(h.n===mine){list=st.furn;name=st.name}else if(online)for(const p of online.peers.values())if(p.h===h.n){list=p.furn||{};name=p.name}
if(!online&&h.n!==mine)name='';applyFurn(h,list);for(const k in FBOX)if(list[k])furnBoxes.push([h.x+FBOX[k][0],h.z+FBOX[k][1],FBOX[k][2],FBOX[k][3]]);h.sign.set(name?'خانه‌ی '+name:'خانه‌ی '+fa(h.n+1))}}
function openPlant(p){const b=panel('چه بکاریم؟');for(const k in CROPS){const c=CROPS[k];row(b,c.n+' · '+fa(c.min)+' دقیقه',fa(c.cost)+' سکه',()=>{if(st.coins<c.cost)return say('سکه کافی نیست');st.coins-=c.cost;st.plots[p.i]={k,at:Date.now()};gain(0);tick();close_()})}}
function openMissions(){const b=panel('ماموریت‌های امروز');for(const m of missions()){const d=MISSIONS[m.k];note(b,(m.done?'✓ ':'')+d[0]+' · '+fa(Math.min(m.v,d[1]))+' از '+fa(d[1])+' · ۲۰ سکه')}note(b,'فردا ماموریت‌های تازه می‌آید.')}
/* ---------- mini games ---------- */
function won(n,msg){if(n){st.coins+=n;ui()}did('win');save();say(msg||('بردی! '+fa(n)+' سکه'))}
function arena(title,h,draw,tap){let raf;const b=panel(title,()=>cancelAnimationFrame(raf)),info=note(b,''),c=el('canvas');c.width=320;c.height=h;b.append(c);const g=c.getContext('2d');
c.onpointerdown=e=>{const r=c.getBoundingClientRect();tap((e.clientX-r.left)*320/r.width,(e.clientY-r.top)*h/r.height)};
const loop=ms=>{draw(g,ms/1000,info);raf=requestAnimationFrame(loop)};raf=requestAnimationFrame(loop);return{b,info}}
const circle=(g,x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
function openShooting(){let start=0,score=0,done=false,t=0;const tg=[0,1,2].map(i=>({x:60+i*90,y:60+i*80,v:(i%2?-1:1)*(70+i*30)}));let last=0;
arena('تیراندازی به سیبل',300,(g,time,info)=>{t=time;if(!start)start=time;const dt=Math.min(.05,time-(last||time));last=time;const rest_=Math.max(0,20-(time-start));
g.clearRect(0,0,320,300);for(const a of tg){a.x+=a.v*dt;if(a.x<28||a.x>292){a.v*=-1;a.x=Math.max(28,Math.min(292,a.x))}circle(g,a.x,a.y,26,'#fff');circle(g,a.x,a.y,18,'#e0453a');circle(g,a.x,a.y,9,'#fff')}
info.textContent='امتیاز '+fa(score)+' · زمان '+fa(Math.ceil(rest_));if(!rest_&&!done){done=true;const n=Math.min(10,Math.floor(score/2));if(score>=8)won(n);else{gain(n);say(fa(n)+' سکه گرفتی')}}},
(x,y)=>{if(done)return;for(const a of tg)if(Math.hypot(a.x-x,a.y-y)<28){score++;a.y=40+Math.random()*220;a.x=30+Math.random()*260;a.v*=1.06}})}
function openPenalty(){let shots=0,goals=0,ballA=null,keeper=160,t0=0;
arena('پنالتی: جای شوت را بزن',260,(g,t,info)=>{t0=t;g.fillStyle='#5fb34f';g.fillRect(0,0,320,260);g.strokeStyle='#fff';g.lineWidth=5;g.strokeRect(50,30,220,100);
if(!ballA)keeper=160+Math.sin(t*(2+shots*.3))*80;
let bx=160,by=225;if(ballA){const u=Math.min(1,(t-ballA.t)/.45);bx=160+(ballA.x-160)*u;by=225+(ballA.y-225)*u;keeper=ballA.k;
if(u>=1&&!ballA.done){ballA.done=true;const inGoal=ballA.x>55&&ballA.x<265&&ballA.y>33&&ballA.y<130,saved=Math.abs(ballA.x-ballA.k)<34&&ballA.y>55;ballA.res=inGoal&&!saved?'گل!':saved?'دروازه‌بان گرفت':'بیرون رفت';if(inGoal&&!saved){goals++;gain(2)}shots++;if(shots===5&&goals>=3)won(0,'پنالتی را بردی!')}
if(t-ballA.t>1.4&&shots<5)ballA=null}
g.fillStyle='#ff7d1f';g.fillRect(keeper-16,70,32,60);circle(g,keeper,60,14,'#ffd6bb');circle(g,bx,by,12,'#fff');circle(g,bx,by,5,'#222');
info.textContent=(ballA&&ballA.res?ballA.res+' · ':'')+'گل '+fa(goals)+' · شوت '+fa(shots)+' از ۵ (هر گل ۲ سکه)'},
(x,y)=>{if(!ballA&&shots<5&&y<190)ballA={x:x+(Math.random()*24-12),y,t:t0,k:keeper+(x>keeper?1:-1)*Math.random()*30}})}
/* two player games: vs computer, or a friend in the room */
let match=null;
const GAMES={ttt:'دوز',rps:'سنگ کاغذ قیچی',ship:'نبرد کشتی‌ها'};
let stake=0;const STAKES=[0,5,10,20];
function openGames(){if(match)return;const b=panel('میز بازی');
note(b,stake?'شرطی: هر دو '+fa(stake)+' سکه می‌گذارید و برنده همه را می‌برد':'سرگرمی: بدون سکه');
for(const v of STAKES){const e=btn(b,v?fa(v)+' سکه':'سرگرمی',()=>{stake=v;openGames()});if(v!==stake)e.style.background='#8a8499'}
note(b,'سکه‌ی تو: '+fa(st.coins));
const friends=online?[...online.peers]:[];
for(const g in GAMES){note(b,GAMES[g]);btn(b,'با خاکستری',()=>{if(st.coins<stake)return say('سکه کافی نیست');startGame(g,null,true,stake)});
for(const[id,p]of friends)btn(b,'با '+p.name,()=>{if(st.coins<stake)return say('سکه کافی نیست');net({t:'inv',to:id,g,s:stake});close_();say('دعوت فرستاده شد')})}
if(!friends.length)note(b,'برای بازی با دوست، اول دکمه‌ی «آنلاین» را بزن.')}
function startGame(g,peer,first,bet=0){const m={g,peer,turn:first,over:false,bet,first};
st.coins-=bet;gain(0);
if(g==='ttt'){m.cells=Array(9).fill('');m.me=first?'×':'○';m.op=first?'○':'×'}
if(g==='rps'){m.mine=null;m.theirs=null;m.score=[0,0]}
if(g==='ship'){m.ships=[];m.shots={};m.hits={};m.ready=false;m.opReady=!peer;m.dir=0;if(!peer)m.enemy=randomFleet()}
drawGame(m);sitTable(peer?(first?0:1):0,!peer)}
function drawGame(m){const b=panel(GAMES[m.g]+(m.peer?' · '+(online?.peers.get(m.peer)?.name||''):' · خاکستری'),()=>{if(match!==m)return;
if(!m.over){if(m.peer)net({t:'quit',to:m.peer});if(m.bet)say('بازی را ول کردی و '+fa(m.bet)+' سکه را باختی')}match=null;leaveTable()});
$('veil').className='low';match=m;m.body=b;if(m.bet)note(b,'جایزه‌ی روی میز: '+fa(m.bet*2)+' سکه');const inner=el('div');b.append(inner);m.body=inner;({ttt:drawTTT,rps:drawRPS,ship:drawShip})[m.g](m,inner)}
function redraw(m){if(match!==m)return;m.body.innerHTML='';({ttt:drawTTT,rps:drawRPS,ship:drawShip})[m.g](m,m.body)}
function finish(m,res){if(m.over)return;m.over=true;const pot=m.bet*2;
if(res==='win'){won(pot,pot?'بردی! '+fa(pot)+' سکه مال تو شد':'بردی!')}else{if(res==='draw'&&m.bet)gain(m.bet);say(res==='lose'?'این بار باختی':'مساوی شد')}}
function again(m,b){if(m.over)btn(b,'دوباره',()=>{if(st.coins<m.bet)return say('سکه کافی نیست');if(m.peer){net({t:'inv',to:m.peer,g:m.g,s:m.bet});close_();say('دعوت دوباره فرستاده شد')}else{close_();startGame(m.g,null,true,m.bet)}},'w')}
const LINES=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
const winner=c=>{for(const l of LINES)if(c[l[0]]&&c[l[0]]===c[l[1]]&&c[l[1]]===c[l[2]])return c[l[0]];return c.every(x=>x)?'=':''};
function tttMove(m,i,who){if(m.over||m.cells[i])return;m.cells[i]=who;moveHand(who===m.me,cellPos(i),()=>putMark(i,who));m.turn=who!==m.me;const w=winner(m.cells);if(w)finish(m,w==='='?'draw':w===m.me?'win':'lose');redraw(m)}
function aiTTT(m){const free=m.cells.map((c,i)=>c?-1:i).filter(i=>i>=0);
const find=s=>free.find(i=>{const c=m.cells.slice();c[i]=s;return winner(c)===s});
let i=find(m.op);if(i===undefined&&Math.random()<.8)i=find(m.me);if(i===undefined)i=!m.cells[4]&&Math.random()<.6?4:free[Math.floor(Math.random()*free.length)];tttMove(m,i,m.op)}
function drawTTT(m,b){note(b,m.over?'تمام شد':m.turn?'نوبت تو ('+m.me+')':'نوبت حریف');const g=el('div',undefined,'grid');g.style.gridTemplateColumns='repeat(3,64px)';
m.cells.forEach((c,i)=>{const e=el('button',c,'',()=>{if(!m.turn||m.over||m.cells[i])return;if(m.peer)net({t:'mv',to:m.peer,i});tttMove(m,i,m.me);if(!m.peer&&!m.over)setTimeout(()=>{if(match===m)aiTTT(m)},500)});e.style.width=e.style.height='64px';e.style.fontSize='32px';g.append(e)});b.append(g);again(m,b)}
const RPS=['سنگ','کاغذ','قیچی'];
function rpsCheck(m){if(m.mine===null||m.theirs===null)return redraw(m);const r=(m.mine-m.theirs+3)%3;m.last='تو: '+RPS[m.mine]+' · حریف: '+RPS[m.theirs]+' · '+(r===0?'مساوی':r===1?'این دست برای تو':'این دست برای حریف');
showRPS(m.mine,m.theirs,m);if(r===1)m.score[0]++;if(r===2)m.score[1]++;m.mine=m.theirs=null;if(m.score[0]===3)finish(m,'win');else if(m.score[1]===3)finish(m,'lose');redraw(m)}
function drawRPS(m,b){note(b,'تو '+fa(m.score[0])+' - '+fa(m.score[1])+' حریف (تا ۳)');if(m.last)note(b,m.last);
if(!m.over){if(m.mine!==null)note(b,'منتظر انتخاب حریف...');else RPS.forEach((n,i)=>btn(b,n,()=>{m.mine=i;if(m.peer)net({t:'mv',to:m.peer,i});else m.theirs=Math.floor(Math.random()*3);rpsCheck(m)}))}again(m,b)}
const N=6,SIZES=[3,2,2,1];
function fit(ships,x,y,len,dir){const cells=[];for(let k=0;k<len;k++){const cx=x+(dir?0:k),cy=y+(dir?k:0);if(cx>=N||cy>=N||ships.some(s=>s.includes(cy*N+cx)))return null;cells.push(cy*N+cx)}return cells}
function randomFleet(){const s=[];for(const len of SIZES){let c=null;while(!c)c=fit(s,Math.floor(Math.random()*N),Math.floor(Math.random()*N),len,Math.random()<.5);s.push(c)}return s}
const sunkAll=(ships,hit)=>ships.every(s=>s.every(i=>hit[i]));
function board(b,cell){const g=el('div',undefined,'grid');g.style.gridTemplateColumns='repeat(6,42px)';for(let i=0;i<N*N;i++){const[t,bg,fn]=cell(i);const e=el('button',t,'',fn);if(bg)e.style.background=bg;g.append(e)}b.append(g)}
/* a shot lands on my fleet */
function incoming(m,i){const hit=m.ships.some(s=>s.includes(i));m.hits[i]=hit?2:1;return{hit,lost:sunkAll(m.ships,Object.fromEntries(Object.entries(m.hits).filter(e=>e[1]===2)))}}
function aiShot(m){if(match!==m||m.over)return;const open=[...Array(N*N).keys()].filter(i=>!m.hits[i]);
const nextTo=open.filter(i=>[i%N?i-1:-1,i%N<N-1?i+1:-1,i-N,i+N].some(j=>m.hits[j]===2));const pool=nextTo.length&&Math.random()<.75?nextTo:open;
const at=pool[Math.floor(Math.random()*pool.length)],r=incoming(m,at);moveHand(false,pegPos(at,0,m),p=>putPeg(at,0,r.hit,m));m.turn=true;if(r.lost)finish(m,'lose');redraw(m)}
function shoot(m,i){if(!m.turn||m.over||m.shots[i]||!m.opReady)return;m.turn=false;
if(m.peer){m.shots[i]=3;net({t:'mv',to:m.peer,i})}else{const hit=m.enemy.some(s=>s.includes(i));m.shots[i]=hit?2:1;moveHand(true,pegPos(i,1,m),()=>putPeg(i,1,hit,m));if(sunkAll(m.enemy,Object.fromEntries(Object.entries(m.shots).filter(e=>e[1]===2))))finish(m,'win');else setTimeout(()=>aiShot(m),600)}redraw(m)}
function drawShip(m,b){const mineCell=i=>{const s=m.ships.some(x=>x.includes(i)),h=m.hits[i];return[h===2?'✹':h===1?'•':'',h===2?'#f6a5a5':s?'#7a86a0':'',null]};
if(!m.ready){const len=SIZES[m.ships.length];
if(len){note(b,'کشتی '+fa(len)+' خانه‌ای را قایم کن: روی خانه‌ی شروع بزن');btn(b,m.dir?'جهت: عمودی':'جهت: افقی',()=>{m.dir^=1;redraw(m)});btn(b,'چیدن تصادفی',()=>{m.ships=randomFleet();redraw(m)})}
else{btn(b,'آماده‌ام',()=>{m.ready=true;if(m.peer)net({t:'ready',to:m.peer});redraw(m)},'w');btn(b,'از نو',()=>{m.ships=[];redraw(m)})}
board(b,i=>{const c=mineCell(i);c[2]=()=>{if(!len)return;const f=fit(m.ships,i%N,Math.floor(i/N),len,m.dir);if(f){m.ships.push(f);redraw(m)}};return c});return}
if(!m.opReady)return note(b,'منتظر چیدن کشتی‌های حریف...');
note(b,m.over?'تمام شد':m.turn?'نوبت شلیک تو':'حریف دارد هدف می‌گیرد...');
board(b,i=>{const s=m.shots[i];return[s===2?'✹':s===1?'•':s===3?'…':'',s===2?'#f6a5a5':'',()=>shoot(m,i)]});note(b,'ناوگان تو');board(b,mineCell);again(m,b)}
