/* ---------- running, big map, guide arrow ---------- */
let running=false,bigOpen=false,goSeat=null;
function runUI(){$('run').style.background=running?'#e0493c':'#2f9e6a';$('run').setAttribute('aria-pressed',running)}
$('run').onpointerdown=e=>{e?.preventDefault?.();if(!running&&st.energy<=20)return say('خسته‌ای. اول چیزی بخور');running=!running;riding=false;runUI();say(running?'دویدن: انرژی تندتر مصرف می‌شود':'راه رفتن',2)};
const POI=[...places.map(p=>[p.bx,p.bz,p.name,'#d9483b']),...homes.map((h,i)=>[h.bx,h.bz,'خانه‌ی '+fa(i+1),'#c98a3a']),...myHomes.map((h,i)=>[h.x,h.z,'خانه‌ی تو '+fa(i+1),'#7b46b4']),
[0,0,'میدان','#5ec4ee'],[51,56,'ماهیگیری','#2f7fd6'],[60,-55,'تیراندازی','#2f7fd6'],[-52,-48,'پنالتی','#2f7fd6'],[-62,-62,'فوتبال','#3f8a58'],[18,18,'میز بازی','#2f9e6a'],[-60,58,'باغچه','#8a5a36'],[-32,66,'مرغدانی','#d9604a']];
const bc=$('bigc').getContext('2d'),BK=900/208,BX=v=>450+v*BK;
function drawBig(){bc.fillStyle='#8ccb6a';bc.fillRect(0,0,900,900);bc.fillStyle='#777b86';for(const q of roads)bc.fillRect(BX(q[0]-q[2]/2),BX(q[1]-q[3]/2),q[2]*BK,q[3]*BK);
circle(bc,BX(58),BX(56),9.6*BK,'#4fb3e6');bc.textAlign='center';bc.textBaseline='top';bc.direction='rtl';bc.font='bold 21px Tahoma,sans-serif';bc.lineJoin='round';
const names=[],taken=[];const dot=(x,z,n,c,r=9,first)=>{circle(bc,BX(x),BX(z),r+3,'#fff');circle(bc,BX(x),BX(z),r,c);taken.push([BX(x)-r,BX(z)-r,2*r,2*r]);if(n)names[first?'unshift':'push']({x:BX(x),y:BX(z),r,n})};
for(const p of POI)dot(p[0],p[1],p[2],p[3]);for(const c of chests)if(!c.gone)dot(c.x,c.z,'صندوق',left(c)?'#999':'#ffc61f',8);
if(online)for(const p of online.peers.values())dot(p.x,p.z,p.name,'#ff4fa0',11,1);dot(st.x,st.z,'تو','#2b2140',13,1);const ts=taskSpot();if(ts)dot(ts.x,ts.z,'کار','#0fa89a',14,1);if(st.way)dot(st.way.x,st.way.z,'مقصد','#ff1f4b',14,1);
if(hunt){const[x,z]=SPOTS[hunt.i];bc.strokeStyle='#e0121f';bc.lineWidth=11;bc.lineCap='round';for(const s of[-1,1]){bc.beginPath();bc.moveTo(BX(x)-20,BX(z)-20*s);bc.lineTo(BX(x)+20,BX(z)+20*s);bc.stroke()}names.unshift({x:BX(x),y:BX(z),r:22,n:'گنج'})}
bc.font='bold 17px Tahoma,sans-serif';for(const q of names){const w=(+bc.measureText(q.n).width||60)+8,hh=22;for(const[dx,dy]of[[0,q.r+3],[0,-q.r-hh-3],[q.r+w/2+3,-hh/2],[-q.r-w/2-3,-hh/2],[0,q.r+hh+4],[0,-q.r-2*hh-4],[q.r+w/2,q.r],[-q.r-w/2,q.r]]){
const x=Math.max(w/2,Math.min(900-w/2,q.x+dx)),y=q.y+dy;if(taken.some(t=>x-w/2<t[0]+t[2]&&x+w/2>t[0]&&y<t[1]+t[3]&&y+hh>t[1]))continue;taken.push([x-w/2,y,w,hh]);bc.lineWidth=4;bc.strokeStyle='#fff';bc.strokeText(q.n,x,y);bc.fillStyle='#2b2140';bc.fillText(q.n,x,y);break}}}
$('map').onclick=()=>{bigOpen=true;joy.x=joy.y=0;$('big').style.display='flex';drawBig()};
const shutBig=()=>{bigOpen=false;$('big').style.display='none'};$('bigX').onclick=shutBig;
$('wayOff').onclick=()=>{st.way=null;drawBig()};
$('bigc').onclick=e=>{const r=$('bigc').getBoundingClientRect();let x=((e.clientX-r.left)*900/r.width-450)/BK,z=((e.clientY-r.top)*900/r.height-450)/BK;
for(const p of POI)if(Math.hypot(p[0]-x,p[1]-z)<5){x=p[0];z=p[1];break}
st.way={x,z};drawBig();say('مقصد علامت خورد. فلش بالای سرت را دنبال کن',4);setTimeout(shutBig,600)};
const arrow=grp(sc,0,0,0),arrowM=new T.MeshBasicMaterial({color:0xff2f55,depthTest:false});
{const tip=mesh(new T.ConeGeometry(.42,.8,4),arrowM,arrow,0,0,.55);tip.rotation.x=PI/2;mesh(Bx(.22,.14,.8),arrowM,arrow,0,0,-.2);tip.renderOrder=9}arrow.visible=false;
const flag=mesh(new T.CylinderGeometry(1.1,1.1,12,16,1,true),new T.MeshBasicMaterial({color:0xff2f55,transparent:true,opacity:.3,side:T.DoubleSide,depthWrite:false}),sc,0,6,0);flag.visible=false;
/* ---------- eggs, stove, delivery ---------- */
const hens=[0,1,2].map(i=>{const g=grp(sc,-30+i*1.5,0,64+i);mesh(S(.34),M(i===1?0xd9a05a:0xffffff),g,0,.45,0,1,1,1.2);mesh(S(.2),M(0xffffff),g,0,.82,.3);mesh(new T.ConeGeometry(.07,.18,6),M(0xffa01f),g,0,.8,.52).rotation.x=PI/2;mesh(S(.07),M(0xe0453a),g,0,1.02,.3);for(const s of[-.11,.11]){mesh(Cy(.025,.025,.2,6),M(0xffa01f),g,s,.1,0);mesh(S(.03),M(0x222222),g,s,.87,.47)}return{g,i}});
const eggs=()=>Math.min(6,Math.floor((Date.now()-(st.eggAt||0))/90000));
const nest=[0,1,2,3,4,5].map(i=>mesh(S(.16),M(0xf6ead2),sc,-30.5+(i%3)*.45,.2,68+Math.floor(i/3)*.45,1,1.3,1));
function takeEggs(){const n=eggs();if(!n)return say('هنوز تخمی نیست. هر ۹۰ ثانیه یکی');st.bag.egg=(st.bag.egg||0)+n;st.eggAt=Date.now();say(fa(n)+' تخم‌مرغ برداشتی');save()}
let cooking=null;const pan=grp(sc,0,-9,0);mesh(Cy(.36,.3,.1,20),M(0x2a2a30),pan);mesh(Bx(.6,.06,.1),M(0x2a2a30),pan,-.55,0,0);const inPan=mesh(S(.2),own(0xffffff),pan,0,.08,0,1.2,.45,1);
const smoke=[0,1,2,3].map(()=>mesh(S(.14),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.5}),sc,0,-9,0));
function openCook(h){const b=panel('اجاق'),g=cards(b);for(const[raw,out]of[['fish','grill'],['egg','omelet']])card(g,ITEMS[out].i,ITEMS[out].n,ITEMS[raw].n+': '+fa(st.bag[raw]||0),()=>{if(!st.bag[raw])return say('اول '+ITEMS[raw].n+' لازم داری');st.bag[raw]--;close_();riding=false;running=false;runUI();
cooking={out,at:now};mode='cook';st.x=h.stove.x+.1;st.z=h.stove.z;heading=PI/2;pan.position.set(h.stove.x+1.2,1.28,h.stove.z);inPan.material.color.setHex(ITEMS[raw].c);say('دارد می‌پزد...',5)})}
const courier=animal('rabbit',0xffe2b8,22,-14,'پیک',[]);courier.g.visible=false;{const b2=bike.clone();b2.visible=true;courier.g.add(b2)}
const FEE=1;
function order_(k,price,secs){if(st.deliv)return say('یک سفارش در راه است');if(st.coins<price+FEE)return say('با پول پیک '+fa(price+FEE)+' سکه لازم داری');st.coins-=price+FEE;st.deliv={k,at:Date.now(),dur:secs};gain(0);close_();say(ITEMS[k].n+' سفارش داده شد. پیک می‌آورد دم خانه‌ات',4)}
function openOrder(){const b=panel('سفارش به خانه');if(st.deliv){note(b,ITEMS[st.deliv.k].n+' در راه است: '+clock(Math.max(0,st.deliv.dur-(Date.now()-st.deliv.at)/1000)));return}
note(b,'پول غذا + '+fa(FEE)+' سکه پیک. سکه‌ی تو: '+fa(st.coins));note(b,'رستوران');let g=cards(b);MENU.forEach((f,i)=>card(g,dishShot(i),f.n,fa(f.p)+' + '+fa(FEE),()=>order_('d'+i,f.p,f.s_)));
note(b,'سوپرمارکت');g=cards(b);for(const k in ITEMS)if(ITEMS[k].p)card(g,ITEMS[k].i,ITEMS[k].n,fa(ITEMS[k].p)+' + '+fa(FEE),()=>order_(k,ITEMS[k].p,45))}
$('bOrder').onclick=openOrder;
function courierTick(){const d=st.deliv;if(!d){courier.g.visible=false;return}const h=myHomes[myN()];
const path=[[22,-14],[22,-3],[4,-3],[4,40],[h.x,40],[h.x,h.z-3]],u=(Date.now()-d.at)/1000/d.dur;
if(u>=1){st.bag[d.k]=(st.bag[d.k]||0)+1;st.deliv=null;say('پیک رسید! '+ITEMS[d.k].n+' توی کوله‌ات است',5);save();return}
const len=path.slice(1).map((p,i)=>Math.hypot(p[0]-path[i][0],p[1]-path[i][1])),total=len.reduce((a,b)=>a+b,0),ride=Math.min(total,14*d.dur);
let s=total-Math.min(ride,(1-u)*d.dur*14),i=0;courier.g.visible=(1-u)*d.dur*14<=total;while(i<len.length-1&&s>len[i])s-=len[i++];
const a=path[i],c=path[i+1],k=len[i]?Math.min(1,s/len[i]):0;courier.g.position.set(a[0]+(c[0]-a[0])*k,0,a[1]+(c[1]-a[1])*k);courier.g.rotation.y=Math.atan2(c[0]-a[0],c[1]-a[1])}
/* ---------- the game table ---------- */
const SEATS=[{x:15.75,z:18,h:PI/2},{x:20.25,z:18,h:-PI/2}];
const pieces=grp(sc,18,1.3,18);let seatNo=0,hand=null,pending=[];
const rival=animal('cat',0x8d8d99,24,22,'',[]);rival.g.visible=false;let rivalGo=null;
const paw=mesh(S(.2),M(0x8d8d99),sc,0,-9,0);
function sitTable(n,cpu){while(pieces.children.length)pieces.remove(pieces.children[0]);pending=[];seatNo=n;riding=false;running=false;runUI();py=0;mode='table';goSeat=SEATS[n];
const m=match;if(m&&m.g!=='rps'){mesh(Bx(1.9,.04,1.9),M(0xfff4dc),pieces,0,.01,0);const k=m.g==='ttt'?3:6;for(let i=1;i<k;i++){const v=-.9+i*1.8/k;mesh(Bx(.025,.02,1.8),M(0x6b4a32),pieces,v,.04,0);mesh(Bx(1.8,.02,.025),M(0x6b4a32),pieces,0,.04,v)}}
rival.g.visible=cpu;if(cpu){rival.g.position.set(24,0,22);rivalGo={x:20.25,z:18}}}
function leaveTable(){goSeat=null;hand=null;paw.position.y=-9;me.reach=0;if(mode==='table'){mode='';st.x=seatNo?21.8:14.2;st.z=18}if(rival.g.visible)rivalGo={x:24,z:22,bye:true};while(pieces.children.length)pieces.remove(pieces.children[0])}
const cellPos=i=>({x:(i%3-1)*.6,z:(Math.floor(i/3)-1)*.6});
/* side 0: shots at me (near my seat), side 1: my shots */
const pegPos=(i,side)=>({x:(i%6-2.5)*.3,z:(Math.floor(i/6)-2.5)*.3});
function moveHand(mine,pos,place){const rig=mine?me:online&&match?.peer?online.peers.get(match.peer)?.rig:null;if(rig)rig.reach=now;else if(!mine)hand={t:now,x:18+pos.x,z:18+pos.z};pending.push({at:now+.45,place,m:match})}
function putMark(i,who){const p=cellPos(i),g=grp(pieces,p.x,.1,p.z);if(who==='×')for(const a of[PI/4,-PI/4])mesh(Bx(.44,.09,.09),M(0xe0453a),g).rotation.y=a;else mesh(new T.TorusGeometry(.17,.05,8,22),M(0x2f7fd6),g).rotation.x=PI/2}
function putPeg(i,side,hit){const p=pegPos(i,side);mesh(Cy(.07,.07,hit?.3:.14,10),M(hit?0xe0453a:side?0xffffff:0x777b86),pieces,p.x+(side?.04:-.04),hit?.17:.09,p.z)}
function showRPS(a,b){for(const[c,mine]of[[a,true],[b,false]]){const x=(mine===(seatNo===0))?-.65:.65;moveHand(mine,{x,z:0},()=>{const old=pieces.getObjectByName('r'+x);if(old)pieces.remove(old);const g=grp(pieces,x,.2,0);g.name='r'+x;
if(c===0)mesh(new T.IcosahedronGeometry(.34,0),M(0x9a9aa4),g);else if(c===1)mesh(Bx(.55,.04,.7),M(0xffffff),g);else for(const s of[-1,1]){mesh(Bx(.75,.05,.09),M(0xc7ccd6),g).rotation.y=s*.4;mesh(new T.TorusGeometry(.12,.035,8,16),M(0xe0453a),g,-.4,0,s*.2).rotation.x=PI/2}})}}
/* ---------- per frame ---------- */
function extras(dt){
for(let i=pending.length-1;i>=0;i--)if(now>=pending[i].at){const p=pending.splice(i,1)[0];if(p.m===match&&match)p.place()}
if(goSeat){const dx=goSeat.x-st.x,dz=goSeat.z-st.z,d=Math.hypot(dx,dz);if(d>.25){const s=Math.min(d,9*dt);st.x+=dx/d*s;st.z+=dz/d*s;heading=Math.atan2(dx,dz)}else{st.x=goSeat.x;st.z=goSeat.z;heading=goSeat.h;goSeat=null}}
if(rivalGo){const g=rival.g.position,dx=rivalGo.x-g.x,dz=rivalGo.z-g.z,d=Math.hypot(dx,dz);if(d>.2){const s=Math.min(d,4*dt);g.x+=dx/d*s;g.z+=dz/d*s;g.y=Math.abs(Math.sin(now*9))*.14;rival.g.rotation.y=Math.atan2(dx,dz)}else{if(rivalGo.bye)rival.g.visible=false;else{g.y=.25;rival.g.rotation.y=-PI/2}rivalGo=null}}
if(hand){const u=(now-hand.t)/.9;if(u>=1){hand=null;paw.position.y=-9}else{const k=Math.sin(u*PI);paw.position.set(19.7+(hand.x-19.7)*k,1.5+Math.sin(u*PI)*.45,18+(hand.z-18)*k)}}
if(cooking){const u=now-cooking.at;smoke.forEach((s,i)=>{const k=(now*.7+i/4)%1;s.position.set(pan.position.x+Math.sin(i*3+now)*.2,1.4+k*1.5,pan.position.z+Math.cos(i*2)*.15);s.scale.setScalar(.5+k)});
if(u>3)inPan.material.color.setHex(ITEMS[cooking.out].c);
if(u>6){st.bag[cooking.out]=(st.bag[cooking.out]||0)+1;say(ITEMS[cooking.out].n+' آماده شد! توی کوله است',4);cooking=null;mode='';pan.position.y=-9;for(const s of smoke)s.position.y=-9;save()}}
courierTick();
{const n=eggs();nest.forEach((e,i)=>e.visible=i<n)}
for(const h of hens){const a=now*.35+h.i*2.1;h.g.position.set(-30+Math.cos(a)*(1.5+h.i*.5),0,64.5+Math.sin(a)*1.3);h.g.rotation.y=Math.atan2(-Math.sin(a),Math.cos(a));h.g.rotation.x=Math.max(0,Math.sin(now*3+h.i*2))*.25}
for(const h of myHomes){const inBed=o=>o&&Math.hypot(o.x-(h.x-5.8),o.z-(h.z+1.35))<.6;let on=mode==='sleep'&&inBed(st);if(online)for(const p of online.peers.values())if(p.m==='sleep'&&inBed(p))on=true;h.blanket.visible=on}
/* guide arrow: the marked spot first, otherwise the current job */
const t=st.way||taskSpot()||(beacon.visible?beacon.position:null);if(st.way&&Math.hypot(st.x-st.way.x,st.z-st.way.z)<3.5){st.way=null;say('به مقصد رسیدی!')}
flag.visible=!!st.way;if(st.way)flag.position.set(st.way.x,6,st.way.z);
arrow.visible=!!t&&mode===''&&Math.hypot(t.x-st.x,t.z-st.z)>3;if(arrow.visible){arrow.position.set(st.x,4.5+py+Math.sin(now*5)*.12,st.z);arrow.rotation.y=Math.atan2(t.x-st.x,t.z-st.z)}}
