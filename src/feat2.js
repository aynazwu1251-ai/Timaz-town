/* ---------- phone camera, two-seat rowing boat, cooking together ---------- */
let photo=null,roll=0;
function takePhoto(front){close_();mode='cheer';mt=now;say('📸 لبخند بزن...');setTimeout(()=>safe(()=>{
const p=cam.position.clone(),q=cam.quaternion.clone(),f=cam.fov,msg=$('msg').textContent;
if(front){cam.position.set(st.x+Math.sin(heading)*6.5,3.6+py,st.z+Math.cos(heading)*6.5);cam.lookAt(st.x,2.2,st.z);cam.fov=55;cam.updateProjectionMatrix()}
rd.render(sc,cam);photo=rd.domElement.toDataURL('image/jpeg',.9);
cam.position.copy(p);cam.quaternion.copy(q);cam.fov=f;cam.updateProjectionMatrix();tone(1400,.08,.2,'square');showPhoto()}),900)}
function showPhoto(){const b=panel('📸 عکس تو');const i=el('img');i.src=photo;i.style.width='100%';i.style.borderRadius='12px';b.append(i);
const a=el('a','ذخیره در گوشی ⬇️','save');a.href=photo;a.download='taymaz-'+(++roll)+'.jpg';b.append(a);note(b,'اگر ذخیره نشد، انگشتت را روی عکس نگه دار.')}
APPS.cam=b=>{note(b,'برای عکس دونفره، کنار دوستت بایست.');btn(b,'🤳 عکس از روبه‌رو',()=>takePhoto(true),'w');btn(b,'🖼️ عکس از همین زاویه',()=>takePhoto(false),'w')};
/* ---- boat ---- */
function boatModel(p){const g=grp(p,0,0,0),w=F(0x9a5a3a,25),d=F(0x6b3f27,20),r=F(0xe0453a,40);mesh(Bx(1.7,.14,2.8),d,g,0,.2,0);for(const s of[-1,1]){mesh(Bx(.14,.55,2.8),w,g,s*.88,.45,0);mesh(Bx(.18,.12,2.9),r,g,s*.9,.74,0)}
mesh(Bx(1.9,.55,.16),w,g,0,.45,-1.42);const bow=mesh(new T.ConeGeometry(1.25,1.1,4),w,g,0,.45,1.9);bow.rotation.x=PI/2;bow.rotation.y=PI/4;bow.scale.set(1.05,1,.32);for(const z of[-.8,.5])mesh(Bx(1.7,.1,.35),d,g,0,.55,z);
g.oars=[-1,1].map(s=>{const o=grp(g,s*.95,.72,.1);mesh(Cy(.045,.045,1.7,6),d,o,s*.6,-.1,0).rotation.z=PI/2-s*.25;mesh(Bx(.5,.05,.28),w,o,s*1.45,-.32,0);return o});return g}
const MOOR=[61.4,59],boat=boatModel(sc);boat.position.set(MOOR[0],0,MOOR[1]);const boatPos={x:MOOR[0],z:MOOR[1],r:0};
let boatFish=0,boatDriver=null;
function boardBoat(){mode='boat';riding=false;running=false;runUI();st.x=boatPos.x;st.z=boatPos.z;heading=boatPos.r;py=0;say('🚣 با دسته‌ی حرکت پارو بزن')}
function leaveBoat(){mode='';boatFish=0;boatDriver=null;st.x=58;st.z=56;py=0}
function castBoat(){if(boatFish)return say('قلاب توی آب است، صبر کن...');if(st.energy<=EMIN)return say('خسته‌ای. اول چیزی بخور');boatFish=now+3+Math.random()*4;say('🎣 قلاب را انداختی...')}
TICKS.push(dt=>{const rowing=mode==='boat';
if(rowing){const ix=joy.x+((keys.KeyD||keys.ArrowRight)?1:0)-((keys.KeyA||keys.ArrowLeft)?1:0),iy=joy.y+((keys.KeyS||keys.ArrowDown)?1:0)-((keys.KeyW||keys.ArrowUp)?1:0),m=Math.min(1,Math.hypot(ix,iy));
if(m>.12&&!panelOpen){const s=Math.sin(st.cam),c=Math.cos(st.cam),mx=c*ix+s*iy,mz=-s*ix+c*iy,l=Math.hypot(mx,mz)||1;let x=boatPos.x+mx/l*m*3.6*dt,z=boatPos.z+mz/l*m*3.6*dt;
const d=Math.hypot(x-58,z-56);if(d>7.8){x=58+(x-58)/d*7.8;z=56+(z-56)/d*7.8}if(x<60&&Math.abs(z-56)<2.4)z=z<56?53.6:58.4;boatPos.x=x;boatPos.z=z;boatPos.r=Math.atan2(mx,mz);boat.oars.forEach(o=>o.rotation.y=Math.sin(now*5)*.55)}
st.x=boatPos.x;st.z=boatPos.z;heading=boatPos.r}
else if(mode==='boatride'){const p=online?.peers.get(boatDriver);if(!p||p.m!=='boat')leaveBoat();else{st.x=p.x-Math.sin(p.r)*.85;st.z=p.z-Math.cos(p.r)*.85;heading=p.r}}
else boatFish=0;
if(boatFish&&now>boatFish){boatFish=0;const gold=Math.random()<.3;st.bag.fish=(st.bag.fish||0)+1;st.energy=Math.max(EMIN,st.energy-2);if(gold)st.coins+=8;did('fish');splash(st.x+1.5,st.z);catchSpecies(gold)}
let friendRows=false;if(online)for(const p of online.peers.values()){if(p.m==='boat'&&!p.rig.boat)p.rig.boat=boatModel(p.rig.hero);if(p.rig.boat)p.rig.boat.visible=p.m==='boat';if(p.m==='boat')friendRows=true}
boat.visible=!friendRows;boat.position.set(boatPos.x,Math.sin(now*1.7)*.03,boatPos.z);boat.rotation.y=boatPos.r});
const _poseB=pose;pose=(rig,m,c,moving,w,air)=>{const b=m==='boat'||m==='boatride';_poseB(rig,b?'sit':m,c,b?false:moving,w,air);if(b){rig.body.position.y+=.15;if(m==='boatride')rig.body.position.z=-.85}else if(rig.body.position.z===-.85)rig.body.position.z=0};
const _actB=action;action=()=>{let a=_actB();
if(mode==='boat'){extraActs=[['🏝️ پیاده شدن',leaveBoat]];return['🎣 ماهیگیری',castBoat]}
if(mode==='boatride'){extraActs=[['🏝️ پیاده شدن',leaveBoat]];return['🎣 ماهیگیری',castBoat]}
if(mode!==''||duel||driving||flying)return a;
let fr=null;if(online)for(const[id,p]of online.peers)if(p.m==='boat'&&Math.hypot(st.x-p.x,st.z-p.z)<5.5)fr=id;
const go=fr?['🚣 سوار قایق دوستت شو',()=>{boatDriver=fr;mode='boatride';riding=false}]:Math.hypot(st.x-58,st.z-56)<3&&st.x>55?['🚣 سوار قایق',boardBoat]:null;
if(!go)return a;if(a)extraActs.unshift(a);return go};
/* ---- cooking together: take turns, six steps ---- */
const DISH=[['پیاز خرد کن','🧅'],['پیاز را تفت بده','🍳'],['گوجه اضافه کن','🍅'],['برنج بریز','🍚'],['نمک بزن','🧂'],['دَم بگذار','🫕']];
let co=null;
function coView(){if(!co)return;const b=panel('👩‍🍳 آشپزی دونفره');
note(b,'مرحله‌ی '+fa(co.i+1)+' از '+fa(DISH.length)+' · اشتباه: '+fa(co.miss));const[n,ic]=DISH[co.i];
const quit=()=>btn(b,'خروج از آشپزی',()=>{if(co)net({t:'cook',to:co.peer,a:'quit'});co=null;close_()},'x');
if(co.i%2!==(co.host?0:1))return quit(),note(b,'⏳ نوبت دوستت است: '+n+' '+ic);
note(b,'نوبت تو: '+n).className='money';const opts=[ic,...DISH.map(d=>d[1]).filter(x=>x!==ic).sort(()=>Math.random()-.5).slice(0,2)].sort(()=>Math.random()-.5);
for(const o of opts){const e=btn(b,o,()=>{if(!co)return;const ok=o===ic;net({t:'cook',to:co.peer,a:'step',i:co.i,ok:ok?1:0});coStep(ok)},'w');e.style.fontSize='30px'}quit()}
function coStep(ok){if(!ok){co.miss++;tone(180,.2,.15,'square');return coView()}co.i++;tone(660,.15,.15,'triangle',0,990);if(co.i<DISH.length)return coView();
const miss=co.miss;co=null;const pay=Date.now()-(st.coAt||0)>600000?Math.max(10,40-miss*5):0;if(pay){st.coAt=Date.now();st.coins+=pay}feed(40);ui();save();
const b=panel('🍽️ غذا آماده شد!');note(b,'دونفره پختید و خوردید. ۴۰ انرژی'+(pay?' و '+fa(pay)+' سکه':' (جایزه‌ی سکه هر ۱۰ دقیقه یک‌بار)'))}
function openCoCook(){const b=panel('👩‍🍳 آشپزی دونفره');note(b,'نوبتی آشپزی کنید؛ هرچه کم‌اشتباه‌تر، جایزه بیشتر (تا ۴۰ سکه).');
if(!online||!online.peers.size)return note(b,'برای این بازی دوستت باید توی اتاق باشد.');for(const[id,p]of online.peers)btn(b,'دعوت از '+p.name,()=>{co={peer:id,host:true,i:0,miss:0,wait:true};net({t:'cook',to:id,a:'inv'});close_();say('دعوت فرستاده شد')},'w')}
const _rcC=receive;receive=d=>{if(online&&d.from&&d.t==='cook'){const p=online.peers.get(d.from);if(!p)return;
if(d.a==='inv'){if(duel||match)return;const b=panel('👩‍🍳 دعوت به آشپزی');note(b,p.name+' می‌خواهد با هم غذا بپزید.');btn(b,'قبول',()=>{co={peer:d.from,host:false,i:0,miss:0};net({t:'cook',to:d.from,a:'acc'});coView()},'w');btn(b,'نه',close_,'x');return}
if(!co||co.peer!==d.from)return;if(d.a==='acc'&&co.wait){co.wait=false;coView()}else if(d.a==='step'&&d.i===co.i)coStep(!!d.ok);else if(d.a==='quit'){co=null;close_();say(p.name+' از آشپزی بیرون رفت')}return}_rcC(d)};
const _funC=openFun;openFun=()=>{_funC();btn($('panel'),'👩‍🍳 آشپزی دونفره',openCoCook,'w')};$('bFun').onclick=openFun;
const _homeC=APPS.home;APPS.home=b=>{_homeC(b);icons(b,[['📸','دوربین','#2f8fae',()=>show('cam')],['📘','ماهی‌ها','#2f9e6a',openAlbum]])};
