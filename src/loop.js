/* ---------- input ---------- */
const joy={id:null,x:0,y:0},keys={};let look=null,pitch=.38;
function jm(e){const r=$('joy').getBoundingClientRect();let x=(e.clientX-r.left-58)/44,y=(e.clientY-r.top-58)/44;const l=Math.hypot(x,y);if(l>1){x/=l;y/=l}joy.x=x;joy.y=y;$('knob').style.transform=`translate(${x*40}px,${y*40}px)`}
$('joy').onpointerdown=e=>{joy.id=e.pointerId;$('joy').setPointerCapture(e.pointerId);jm(e)};
$('joy').onpointermove=e=>{if(e.pointerId===joy.id)jm(e)};
$('joy').onpointerup=$('joy').onpointercancel=()=>{joy.id=null;joy.x=joy.y=0;$('knob').style.transform=''};
cv.onpointerdown=e=>{look={id:e.pointerId,x:e.clientX,y:e.clientY};cv.setPointerCapture(e.pointerId)};
cv.onpointermove=e=>{if(look&&e.pointerId===look.id){st.cam-=(e.clientX-look.x)*.012;pitch=Math.min(1.45,Math.max(-.45,pitch+(e.clientY-look.y)*.006));look.x=e.clientX;look.y=e.clientY}};
cv.onpointerup=cv.onpointercancel=()=>look=null;
let cur=null;
function jump(){if(driving||mode==='ride')return;if(mode==='lounge')mode='';if(mode==='sleep'){mode='';st.x+=1.9;st.z+=1.6}if(py<=0&&!riding&&(mode===''||mode==='cheer')){vy=power()==='jump'?13.5:8.5;mode='';st.tired+=.6}}
$('jump').onpointerdown=e=>{e.preventDefault();jump()};
$('act').onclick=()=>{if(cur&&mode!=='eat'){cur[1]();save()}};
$('bBag').onclick=openBag;$('bMis').onclick=openMissions;$('bNet').onclick=openOnline;$('bChat').onclick=openChat;
$('bBike').onclick=()=>{if(!st.bike)return say('اول از دوچرخه‌فروشی بخر (۳۰ سکه)');if(mode==='sit')return;riding=!riding;mode='';say(riding?'سوار دوچرخه شدی':'پیاده شدی')};
const taps=new Map();addEventListener('pointerdown',e=>{if(e.pointerType==='touch'&&!e.isPrimary)taps.set(e.pointerId,[e.clientX,e.clientY])},true);
addEventListener('pointerup',e=>{const p=taps.get(e.pointerId);if(!p)return;taps.delete(e.pointerId);const b=e.target.closest?.('button');if(b&&Math.hypot(e.clientX-p[0],e.clientY-p[1])<20)b.click()},true);
addEventListener('pointercancel',e=>taps.delete(e.pointerId),true);
addEventListener('keydown',e=>{if(e.target.tagName==='INPUT')return;keys[e.code]=1;if(e.code==='Space')jump()});addEventListener('keyup',e=>keys[e.code]=0);
function size(){rd.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()}
addEventListener('resize',size);
function collide(o,r){
for(const c of circles){const dx=o.x-c[0],dz=o.z-c[1],m=c[2]+r;if(Math.abs(dx)<m&&Math.abs(dz)<m){const d=Math.hypot(dx,dz);if(d<m&&d>0){o.x=c[0]+dx/d*m;o.z=c[1]+dz/d*m}}}
for(const b of boxes.concat(furnBoxes)){const dx=o.x-b[0],dz=o.z-b[1],ox=b[2]+r-Math.abs(dx),oz=b[3]+r-Math.abs(dz);if(ox>0&&oz>0){if(ox<oz)o.x+=dx<0?-ox:ox;else o.z+=dz<0?-oz:oz}}
const px=o.x-58,pz=o.z-56,pd=Math.hypot(px,pz),pm=9.3+r;
if(pd<pm&&!(o.x<58.8&&Math.abs(o.z-56)<1.15)){if(o.x<58.8&&o.x>47&&Math.abs(o.z-56)<1.6)o.z=56+(o.z<56?-1.14:1.14);else{o.x=58+px/(pd||1)*pm;o.z=56+pz/(pd||1)*pm}}
o.x=Math.max(-LIM,Math.min(LIM,o.x));o.z=Math.max(-LIM,Math.min(LIM,o.z))}
/* minimap: north up, you in the middle */
const mg=$('map').getContext('2d');
function drawMap(){const k=2.1,X=x=>112+(x-st.x)*k,Z=z=>112+(z-st.z)*k,dot=(x,z,r,c,edge)=>{let a=X(x),b=Z(z);if(edge){a=Math.max(8,Math.min(216,a));b=Math.max(8,Math.min(216,b))}circle(mg,a,b,r,c)};
mg.fillStyle='#8ccb6a';mg.fillRect(0,0,224,224);mg.fillStyle='#777b86';for(const q of roads)mg.fillRect(X(q[0]-q[2]/2),Z(q[1]-q[3]/2),q[2]*k,q[3]*k);
dot(58,56,9*k,'#4fb3e6');for(const p of places)dot(p.bx,p.bz,6,'#d9483b');for(const h of myHomes)dot(h.x,h.z,8,'#7b46b4');
for(const p of[dock,range,penalty,gameTable,{x:-60,z:58}])dot(p.x,p.z,6,'#2f7fd6');for(const c of chests)if(!left(c))dot(c.x,c.z,6,'#ffc61f');
if(online)for(const p of online.peers.values())dot(p.x,p.z,8,'#ff4fa0',1);if(beacon.visible)dot(beacon.position.x,beacon.position.z,9,'#ffe14d',1);const ts=taskSpot();if(ts)dot(ts.x,ts.z,10,'#14e0cc',1);
if(hunt){const p=SPOTS[hunt.i],a=Math.max(14,Math.min(210,X(p[0]))),b=Math.max(14,Math.min(210,Z(p[1])));mg.strokeStyle='#e0252c';mg.lineWidth=7;mg.beginPath();mg.moveTo(a-10,b-10);mg.lineTo(a+10,b+10);mg.moveTo(a+10,b-10);mg.lineTo(a-10,b+10);mg.stroke()}
mg.save();mg.translate(112,112);mg.rotate(PI-heading);mg.fillStyle='#fff';mg.strokeStyle='#2b2140';mg.lineWidth=3;mg.beginPath();mg.moveTo(0,-13);mg.lineTo(9,10);mg.lineTo(-9,10);mg.closePath();mg.fill();mg.stroke();mg.restore()}
let last=0,sendT=0,mapT=0,lastSent='',sentAt=0;
function frame(ms){requestAnimationFrame(frame);try{step(ms)}catch(e){oops(e)}}
function step(ms){const dt=Math.min(.05,(ms-last)/1000||0);last=ms;now=ms/1000;
let ix=joy.x+((keys.KeyD||keys.ArrowRight)?1:0)-((keys.KeyA||keys.ArrowLeft)?1:0),iy=joy.y+((keys.KeyS||keys.ArrowDown)?1:0)-((keys.KeyW||keys.ArrowUp)?1:0);
let mag=Math.min(1,Math.hypot(ix,iy));if(mag<.12||panelOpen||mode==='eat'||mode==='sit'||mode==='table'||mode==='cook'||mode==='fish'||mode==='ride'||mode==='rest'||mode==='bathing'||mode==='piano'||mode==='fall'||mode==='bus'||mode==='boat'||mode==='boatride'||bigOpen||goSeat)mag=0;
if(running&&st.energy<=20){running=false;runUI();say('خسته‌ای، نمی‌توانی بدوی. چیزی بخور')}
if(mag){if(mode==='sleep'){st.x+=1.9;st.z+=1.6}if(mode==='cheer'||mode==='sleep'||mode==='lounge'||EMO.includes(mode))mode='';const s=Math.sin(st.cam),c=Math.cos(st.cam),mx=c*ix+s*iy,mz=-s*ix+c*iy,l=Math.hypot(mx,mz);
/* tired means slower, never stopped; the bike ignores energy */
const sp=(driving?19*mag:riding?14*mag:8*mag*(.4+.6*(st.energy-EMIN)/(EMAX-EMIN))*(running?1.75:1))*(power()==='fast'?1.3:1)*(!driving&&!riding&&st.water<=15?.6:1)*(!driving&&!riding&&st.warm<=20?.7:1);if(!riding&&!driving&&power()!=='tireless'&&!duel&&!flying)st.energy=Math.max(EMIN,st.energy-(running?1.7:.4)*mag*dt);
const V=duel?8.5*mag:flying?17*mag:sp;st.x+=mx/l*V*dt;st.z+=mz/l*V*dt;const want=Math.atan2(mx,mz);heading+=Math.atan2(Math.sin(want-heading),Math.cos(want-heading))*Math.min(1,dt*12);walk+=dt*(2+sp*(riding?.7:running?.8:1.07));if(!duel&&!flying)collide(st,driving?1.3:riding?.7:.45)}
if(flying){vy=0;py+=(6-py)*Math.min(1,dt*3)}else{vy-=22*dt;py=Math.max(0,py+vy*dt)}if(py===0&&vy<0)vy=0;
if(mode==='eat'&&now-mt>3){mode='cheer';mt=now;say('هورااا!',2)}else if(mode==='cheer'&&now-mt>2.2)mode=order&&order.phase!=='go'?'sit':'';else if(mode==='sleep'&&now-mt>9){mode='';st.x+=1.9;st.z+=1.6;morning();say('صبح بخیر!')}
safe(()=>extras(dt));safe(fishTick);safe(homeTick);safe(()=>lifeTick(dt));safe(()=>duelTick(dt));safe(()=>phoneTick(dt));safe(workTick);safe(bankTick);
const sitting=mode==='sit'&&order&&order.phase==='eat';
bike.visible=riding;me.hero.position.set(st.x,0,st.z);me.hero.rotation.y=heading;
const pm=netMode();pose(me,pm,sitting?now-order.at:now-mt,mag>0||!!goSeat,goSeat?now*8:walk,py);me.parcel.visible=pm==='carry';
safe(()=>restaurantTick(dt));
for(const p of pals){p.wait-=dt;const dx=p.tx-p.x,dz=p.tz-p.z,d=Math.hypot(dx,dz);
if(p.wait<=0){if(d<.3){p.wait=1+Math.random()*3;p.tx=p.hx+Math.random()*8-4;p.tz=p.hz+Math.random()*8-4}else{const o={x:p.x+dx/d*1.6*dt,z:p.z+dz/d*1.6*dt};collide(o,.5);p.x=o.x;p.z=o.z;p.g.rotation.y=Math.atan2(dx,dz);p.b.position.y=Math.abs(Math.sin(now*8))*.15;if(Math.random()<dt*.15)p.wait=1}}else p.b.position.y=0;p.g.position.set(p.x,0,p.z)}
if(online)for(const p of online.peers.values()){const h=p.rig.hero,dx=p.x-h.position.x,dz=p.z-h.position.z,d=Math.hypot(dx,dz),moving=d>.08,k=Math.min(1,dt*10);
h.position.x+=dx*k;h.position.z+=dz*k;h.rotation.y+=Math.atan2(Math.sin(p.r-h.rotation.y),Math.cos(p.r-h.rotation.y))*k;if(moving)p.walk+=dt*10;pose(p.rig,p.m,now-p.since,moving,p.walk,p.y);p.rig.parcel.visible=p.m==='carry';
if(!p.bike&&p.m==='bike'){p.bike=bike.clone();p.bike.visible=true;h.add(p.bike)}if(p.bike)p.bike.visible=p.m==='bike'}
const bd=Math.hypot(ball.position.x-st.x,ball.position.z-st.z);
if(bd<.95&&py<1){const k=mag?13:4,nx=(ball.position.x-st.x)/(bd||1),nz=(ball.position.z-st.z)/(bd||1);bv.x=nx*k;bv.z=nz*k}
const bo={x:ball.position.x+bv.x*dt,z:ball.position.z+bv.z*dt},tx=bo.x,tz=bo.z;collide(bo,.45);
if(Math.abs(bo.x-tx)>.001)bv.x*=-.7;if(Math.abs(bo.z-tz)>.001)bv.z*=-.7;
ball.rotation.z-=bv.x*dt*2;ball.rotation.x+=bv.z*dt*2;ball.position.x=bo.x;ball.position.z=bo.z;bv.x*=1-dt*1.3;bv.z*=1-dt*1.3;
for(const[ax,lo,hi,v]of[['x',-70.4,-49.6,'x'],['z',-64.8,-51.2,'z']]){const q=bo[ax];if(q<lo||q>hi){bo[ax]=Math.max(lo,Math.min(hi,q));ball.position[ax]=bo[ax];bv[v]*=-.7}}goalCool-=dt;if(goalCool<=0&&Math.abs(bo.z+58)<2.7&&(Math.abs(bo.x+70.5)<.7||Math.abs(bo.x+49.5)<.7)){goalCool=3;gain(5);say('گل! ۵ سکه');ball.position.set(-60,.45,-58);bv.x=bv.z=0}
for(const c of coins){c.rotation.z+=dt*3;if(c.visible){if(Math.hypot(c.position.x-st.x,c.position.z-st.z)<1){c.visible=false;c.userData.back=now+90;gain(1)}}else if(now>c.userData.back)c.visible=true}
jet.scale.set(1+Math.sin(now*6)*.08,1+Math.sin(now*4)*.25,1);beacon.rotation.y+=dt;safe(()=>daylight(now));safe(()=>moreTick(dt));safe(socialTick);safe(()=>houseTick(dt));
sun.position.set(st.x+12,26,st.z+14);sun.target.position.set(st.x,0,st.z);
energyUI();if(st.energy<=25&&!st.warned){st.warned=true;say('انرژی کم است و آهسته می‌روی. چیزی بخور',4)}else if(st.energy>40)st.warned=false;
cur=null;if(!panelOpen)safe(()=>cur=action());$('act').style.display=cur?'block':'none';if(cur&&$('act').textContent!==cur[0])$('act').textContent=cur[0];
for(const f of TICKS)safe(()=>f(dt));
if(msgT&&now>msgT){$('msg').textContent='';msgT=0}
if(online&&(sendT-=dt)<=0){sendT=.1;const s=JSON.stringify(snapshot());if(s!==lastSent||now-sentAt>4){lastSent=s;sentAt=now;ws&&ws.readyState===1&&ws.send(s)}}
if((mapT-=dt)<=0){mapT=.12;drawMap()}
const dist=10,cp=Math.cos(pitch);
cam.position.set(st.x+Math.sin(st.cam)*cp*dist,Math.max(.7,2.4+Math.sin(pitch)*dist),st.z+Math.cos(st.cam)*cp*dist);cam.lookAt(st.x,2.3+Math.max(0,.1-pitch)*11,st.z);sky.position.set(st.x,0,st.z);
if(mode==='table'&&!goSeat){cam.position.set(18,7.4,25.6);cam.lookAt(18,-.3,19.2)}
if(mode==='fish'){cam.position.set(58.1,6.2,66.5);cam.lookAt(60.7,.2,56.4)}
if(order&&order.phase==='eat'){const t=order.t;cam.position.set(t.x+.3,4.4,t.z+4.6);cam.lookAt(t.x-.8,1.55,t.z)}
safe(lifeCam);rd.render(sc,cam);safe(snap)}
function start(d){const s=d&&d.coins!==undefined?d:readLocal();
if(s)Object.assign(st,s);if(st.pending){st.coins+=st.pending;st.pending=0}st.energy=Math.max(EMIN,Math.min(EMAX,+st.energy||EMAX));st.opened=st.opened||{};st.bag=st.bag||{};st.furn=st.furn||{};st.plots=st.plots||[];
if(!st.sid)st.sid=newId();if(s){lastBody=body_()}ready=true;save();
moreInit();collide(st,.5);missions();ui();energyUI();tick();showHomes();size();setInterval(tick,1000);setInterval(save,2000);setInterval(push,15000);
const leaving=()=>{save();push(true)};addEventListener('pagehide',leaving);document.addEventListener?.('visibilitychange',()=>{if(document.hidden)leaving()});
navigator.storage?.persist?.().catch(()=>{});syncStart(!s);
say('به شهر تایماز خوش آمدی! خانه‌ات شمال شهر است.',5);requestAnimationFrame(frame)}
window.claude?.hot?.snapshot(()=>st);
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data??{});
