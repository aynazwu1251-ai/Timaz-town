/* ---------- two player duel (toy blasters) ---------- */
const GUNS={pistol:{n:'کلت',dmg:14,cd:.65,sp:34,num:1,spread:.02,c:0xffe14d,len:.45},shotgun:{n:'شاتگان',dmg:6,cd:1.3,sp:28,num:6,spread:.16,c:0xff8a2a,len:.8,life:.45},
smg:{n:'مسلسل',dmg:5,cd:.22,sp:36,num:1,spread:.07,c:0x9fffa0,len:.7},laser:{n:'تفنگ لیزری',dmg:22,cd:1.2,sp:55,num:1,spread:0,c:0xff4df0,len:.85},
rpg:{n:'آر‌پی‌جی',dmg:80,cd:2,sp:19,num:1,spread:0,c:0xff5a2a,len:1.2,ammo:3,boom:3.2,epic:1},mini:{n:'مینی‌گان',dmg:6,cd:.1,sp:40,num:1,spread:.09,c:0x6fe0ff,len:1,ammo:45,epic:1},plasma:{n:'توپ پلاسما',dmg:40,cd:.9,sp:26,num:1,spread:0,c:0x8a5cff,len:.9,ammo:7,boom:2,epic:1}};
const AR={x:0,z:-200,w:13,d:13},HPMAX=300;let duel=null,firing=false;
const COVER=[[-5,-3,1.1,1.1],[5,3,1.1,1.1],[0,0,2.4,.5],[-6,6,.5,2],[6,-6,.5,2],[4,-9,1.2,.6],[-4,9,1.2,.6]];
{const G=grp(sc,AR.x,0,AR.z);flatT(30,30,TM_('stone',0xe8c99a),0,0,.02,4,G);for(const s of[-1,1]){mesh(Bx(27,1.6,.8),M(0x8a6a4a),G,0,.8,s*13.6);mesh(Bx(.8,1.6,27),M(0x8a6a4a),G,s*13.6,.8,0);
for(let i=-12;i<=12;i+=3){mesh(S(.55),M(0xc9a86a),G,i,1.75,s*13.6,1.5,.7,1);mesh(S(.55),M(0xc9a86a),G,s*13.6,1.75,i,1,.7,1.5)}}
for(const a of[-1,1])for(const b of[-1,1]){mesh(Cy(.14,.14,5,8),M(0x6b625c),G,a*13.2,2.5,b*13.2);mesh(Bx(1.6,.9,.06),M(a>0?0xe0453a:0x2f7fd6),G,a*13.2-a*.8,4.6,b*13.2)}
for(const[x,z,w,d]of COVER){mesh(uvScale(Bx(w*2,1.7,d*2),w,1),TM_('wood',0xc98f5a),G,x,.85,z);mesh(Bx(w*2+.1,.14,d*2+.1),M(0x6b4a32),G,x,1.74,z)}
for(const[x,z]of[[-10,0],[10,0],[0,8],[0,-8]]){mesh(Cy(.6,.6,1.2,14),M(0x3f8a58),G,x,.6,z);for(const y of[.3,.9])mesh(new T.TorusGeometry(.61,.05,6,20),M(0x2b2140),G,x,y,z).rotation.x=PI/2}
bake(G)}
const DBOX=COVER.concat([[-10,0,.6,.6],[10,0,.6,.6],[0,8,.6,.6],[0,-8,.6,.6]]).map(([x,z,w,d])=>[x+AR.x,z+AR.z,w,d]);
const inCover=(x,z)=>DBOX.some(b=>Math.abs(x-b[0])<b[2]&&Math.abs(z-b[1])<b[3])||Math.abs(x-AR.x)>AR.w||Math.abs(z-AR.z)>AR.d;
function gunOn(rig,w){if(rig.gunW===w&&rig.gun)return;if(rig.gun)rig.gun.parent?.remove(rig.gun);const k=GUNS[w]||GUNS.pistol,g=grp(rig.torso,.12,.42,.62),dk=F(0x2b2b36,90),col=F(k.c,70);
mesh(Bx(.14,.18,k.len),dk,g,0,0,k.len/2-.2);mesh(Bx(.1,.24,.12),dk,g,0,-.16,-.08);mesh(Bx(.15,.08,k.len*.6),col,g,0,.1,k.len*.25);
if(w==='shotgun')for(const s of[-.05,.05])mesh(Cy(.045,.045,.5,8),dk,g,s,.02,k.len).rotation.x=PI/2;
if(w==='rpg'){mesh(Cy(.13,.13,1.1,12),F(0x4a6b3a),g,0,.08,.3).rotation.x=PI/2;mesh(new T.ConeGeometry(.17,.34,12),col,g,0,.08,1.05).rotation.x=PI/2}
if(w==='mini')for(let i=0;i<6;i++)mesh(Cy(.028,.028,.75,6),dk,g,Math.cos(i)*.09,Math.sin(i)*.09,.75).rotation.x=PI/2;
if(w==='plasma'||w==='laser')for(let i=0;i<3;i++)mesh(new T.TorusGeometry(.11,.025,8,16),col,g,0,0,.2+i*.2);
rig.gun=g;rig.gunW=w}
const balls=[],booms=[];const BG=S(1);
function bullet(x,y,z,a,w,mine){const k=GUNS[w],m=mesh(BG,new T.MeshBasicMaterial({color:k.c}),sc,x,y,z),r=w==='rpg'?.3:w==='plasma'?.34:.11;m.scale.set(r,r,w==='laser'?1.3:r*2);m.rotation.y=a;balls.push({m,x,z,vx:Math.sin(a)*k.sp,vz:Math.cos(a)*k.sp,t:0,life:k.life||1.6,w,mine})}
function boom(x,z,r,c){const m=mesh(S(1),new T.MeshBasicMaterial({color:c,transparent:true,opacity:.7,depthWrite:false}),sc,x,1.2,z);booms.push({m,t:0,r})}
const foePos=()=>duel.bot?duel.bot.g.position:online?.peers.get(duel.id)?.rig.hero.position;
const myGun=()=>duel.epic||duel.w;
function fire(){const d=duel;if(!d||now<d.start||now<d.next||d.over)return;const w=myGun(),k=GUNS[w],foe=foePos();d.next=now+k.cd;
let a=st.cam+PI;if(foe){const want=Math.atan2(foe.x-st.x,foe.z-st.z),off=Math.atan2(Math.sin(want-a),Math.cos(want-a));if(Math.abs(off)<.12)a=want}
const list=[];for(let i=0;i<k.num;i++){const ang=a+(Math.random()-.5)*k.spread*2;list.push(+ang.toFixed(3));bullet(st.x+Math.sin(a)*1.2,1.95,st.z+Math.cos(a)*1.2,ang,w,true)}
if(!d.bot)net({t:'dshot',to:d.id,w,x:+st.x.toFixed(2),z:+st.z.toFixed(2),a:list});
const snd={pistol:[900,.09],shotgun:[220,.25],smg:[700,.05],laser:[1800,.3],rpg:[120,.6],mini:[500,.04],plasma:[300,.45]}[w];tone(snd[0],snd[1],.16,w==='laser'||w==='plasma'?'sawtooth':'square',0,snd[0]*.35);
if(k.ammo){if(--d.ammo<=0){d.epic=null;gunOn(me,d.w);say('تیر تفنگ ویژه تمام شد')}}}
function hurt(n){const d=duel;if(!d||d.over)return;const el_=now-d.start;d.hp=Math.max(el_<20?1:0,d.hp-n);boom(st.x,st.z,.7,0xff3030);if(!d.bot)net({t:'dhp',to:d.id,hp:d.hp});if(d.hp<=0){if(!d.bot)net({t:'dover',to:d.id});endDuel(false)}}
function hitFoe(n){const d=duel;if(d.bot){d.foe=Math.max(now-d.start<20?1:0,d.foe-n);if(d.foe<=0)endDuel(true)}else net({t:'dhit',to:d.id,n})}
function startDuel(id,w,host){if(duel)return;if(wjob)endShift();close_();leaveTable();if(typeof stopRace==='function')stopRace();
duel={id,w,host,hp:HPMAX,foe:HPMAX,start:now+3,next:0,epic:null,ammo:0,crates:[],crateAt:now+10,cid:0,over:false,back:{x:st.x,z:st.z,cam:st.cam},bot:null};
driving=false;riding=false;mode='';flying=false;py=0;const s=host?1:-1;st.x=AR.x;st.z=AR.z+11*s;st.cam=host?0:PI;heading=st.cam+PI;pitch=.3;gunOn(me,w);
if(!id){const rig=makeHero();dress(rig,2);gunOn(rig,w);rig.hero.position.set(AR.x,0,AR.z-11);duel.bot={rig,g:rig.hero,tx:AR.x,tz:AR.z-8,next:now+4,walk:0}}
$('duelhud').style.display=$('fire').style.display='block';say('آماده... '+GUNS[w].n+'! با کشیدن صفحه نشانه بگیر',4)}
function endDuel(win,quiet){const d=duel;if(!d)return;duel=null;firing=false;gunOn(me,d.w);me.gun.visible=false;for(const b of balls.splice(0))sc.remove(b.m);for(const c of d.crates)sc.remove(c.g);if(d.bot)sc.remove(d.bot.g);
st.x=d.back.x;st.z=d.back.z;st.cam=d.back.cam;pitch=.38;$('duelhud').style.display=$('fire').style.display='none';if(quiet)return say('دوئل تمام شد');
if(win){const n=d.bot?5:15;mode='cheer';mt=now;gain(n);if(!d.bot)did('win')}const b=panel(win?'🏆 بردی!':'باختی 😅');note(b,win?fa(d.bot?5:15)+' سکه جایزه گرفتی.':'دفعه‌ی بعد!')}
const quitDuel=()=>{if(duel&&!duel.bot)net({t:'dquit',to:duel.id});endDuel(false,true)};
$('dquit').onclick=quitDuel;
let aim=null;$('fire').onpointerdown=e=>{e.preventDefault?.();firing=true;aim={id:e.pointerId,x:e.clientX,y:e.clientY};try{$('fire').setPointerCapture(e.pointerId)}catch(_){}fire()};
$('fire').onpointermove=e=>{if(!aim||e.pointerId!==aim.id)return;st.cam-=(e.clientX-aim.x)*.009;pitch=Math.min(1.25,Math.max(-.12,pitch+(e.clientY-aim.y)*.004));aim.x=e.clientX;aim.y=e.clientY};
$('fire').onpointerup=$('fire').onpointercancel=$('fire').onlostpointercapture=()=>{firing=false;aim=null};
function addCrate(id,x,z,w){const g=grp(sc,x,14,z);mesh(Bx(1.1,1.1,1.1),F(0xffc61f,90),g,0,.55,0);for(const a of[-.56,.56]){mesh(Bx(.02,1.12,.18),F(0x8a1f5c),g,a,.55,0);mesh(Bx(.18,1.12,.02),F(0x8a1f5c),g,0,.55,a)}
const chute=mesh(new T.SphereGeometry(1.5,20,10,0,PI*2,0,PI/2),F(0xe0453a,40),g,0,2.6,0,1,.8,1);mesh(new T.CylinderGeometry(.5,.5,14,12,1,true),new T.MeshBasicMaterial({color:0xffe14d,transparent:true,opacity:.22,side:T.DoubleSide,depthWrite:false}),g,0,7,0);
duel.crates.push({id,g,x,z,w:GUNS[w]?w:'rpg',t:now,chute});say('📦 جعبه‌ی ویژه دارد فرود می‌آید!')}
function openDuel(){const b=panel('🎯 دوئل تیراندازی');note(b,'تفنگ را انتخاب کن. هر دو با همان تفنگ می‌جنگید؛ تفنگ‌های خیلی قوی داخل جعبه‌های آسمانی‌اند.');
const friends=online?[...online.peers]:[];for(const k in GUNS){const g=GUNS[k];if(g.epic)continue;note(b,g.n+' · قدرت '+fa(g.dmg*g.num)+' · فاصله‌ی شلیک '+fa(g.cd)+' ثانیه');
for(const[id,p]of friends)btn(b,'پیشنهاد به '+p.name,()=>{net({t:'duel',to:id,w:k});close_();say('پیشنهاد '+g.n+' فرستاده شد')},'w');btn(b,'تمرین با ربات',()=>startDuel(null,k,true))}}
const targetGame=openShooting;openShooting=()=>{const b=panel('تیراندازی');btn(b,'🎯 دوئل دونفره',openDuel,'w');btn(b,'سیبل تکی',()=>{close_();targetGame()},'w')};
const _rc3=receive;receive=d=>{if(online&&d.from){const p=online.peers.get(d.from);if(!p)return;const D=duel&&duel.id===d.from?duel:null;
if(d.t==='sms'){addSms('them',p.name+': '+String(d.text));return}
if(d.t==='duel'&&GUNS[d.w]&&!GUNS[d.w].epic){if(duel||match)return;ring();const b=panel('دعوت به دوئل');note(b,p.name+' می‌خواهد با «'+GUNS[d.w].n+'» دوئل کند.');btn(b,'قبول',()=>{net({t:'dacc',to:d.from,w:d.w});startDuel(d.from,d.w,false)},'w');btn(b,'تفنگ دیگری پیشنهاد بده',openDuel,'w');return}
if(d.t==='dacc'&&GUNS[d.w]){startDuel(d.from,d.w,true);return}
if(d.t==='dshot'&&D&&GUNS[d.w]&&Array.isArray(d.a)){for(const a of d.a.slice(0,8))if(Number.isFinite(a)&&Number.isFinite(d.x)&&Number.isFinite(d.z))bullet(d.x+Math.sin(a)*1.2,1.95,d.z+Math.cos(a)*1.2,a,d.w,false);return}
if(d.t==='dhit'){if(D&&d.n>0&&d.n<=80)hurt(d.n);return}
if(d.t==='dhp'){if(D&&Number.isFinite(d.hp))D.foe=Math.max(0,Math.min(HPMAX,d.hp));return}
if(d.t==='dover'){if(D)endDuel(true);return}
if(d.t==='dquit'){if(D){endDuel(false,true);say(p.name+' از دوئل بیرون رفت')}return}
if(d.t==='dcrate'){if(D&&Number.isFinite(d.x)&&Number.isFinite(d.z))addCrate(d.id,d.x,d.z,d.w);return}
if(d.t==='dtake'){if(D){const c=D.crates.find(c=>c.id===d.id);if(c){sc.remove(c.g);D.crates.splice(D.crates.indexOf(c),1)}}return}}
if(d.t==='leave'&&duel&&duel.id===d.id)endDuel(false,true);
_rc3(d);
if(online&&d.t==='pos'){const p=online.peers.get(d.from);if(p&&p.m==='gun'&&GUNS[d.gw])gunOn(p.rig,d.gw)}};
function duelTick(dt){for(let i=booms.length-1;i>=0;i--){const b=booms[i];b.t+=dt;b.m.scale.setScalar(.2+b.t*3*b.r);b.m.material.opacity=Math.max(0,.7-b.t*2.2);if(b.t>.35){sc.remove(b.m);booms.splice(i,1)}}
const d=duel;if(!d){if(me.gun)me.gun.visible=false;return}
if(online===null&&d.id)return endDuel(false,true);
heading=st.cam+PI;for(const b of DBOX){const dx=st.x-b[0],dz=st.z-b[1],ox=b[2]+.6-Math.abs(dx),oz=b[3]+.6-Math.abs(dz);if(ox>0&&oz>0){if(ox<oz)st.x+=dx<0?-ox:ox;else st.z+=dz<0?-oz:oz}}
st.x=Math.max(AR.x-AR.w+.6,Math.min(AR.x+AR.w-.6,st.x));st.z=Math.max(AR.z-AR.d+.6,Math.min(AR.z+AR.d-.6,st.z));
if(now<d.start){st.x=AR.x;st.z=AR.z+(d.host?11:-11)}
if(firing||keys.KeyF)fire();
const bot=d.bot;if(bot&&now>d.start){const g=bot.g.position,dx=bot.tx-g.x,dz=bot.tz-g.z,l=Math.hypot(dx,dz);if(l<.5){bot.tx=AR.x+Math.random()*22-11;bot.tz=AR.z+Math.random()*22-11}else{g.x+=dx/l*3.5*dt;g.z+=dz/l*3.5*dt;bot.walk+=dt*9}
const a=Math.atan2(st.x-g.x,st.z-g.z);bot.g.rotation.y=a;pose(bot.rig,'gun',0,l>.5,bot.walk,0);if(now>bot.next){const k=GUNS[d.w];bot.next=now+k.cd*1.8+.3;for(let i=0;i<k.num;i++)bullet(g.x+Math.sin(a)*1.2,1.95,g.z+Math.cos(a)*1.2,a+(Math.random()-.5)*(.22+k.spread),d.w,false)}}
const foe=foePos();
for(let i=balls.length-1;i>=0;i--){const b=balls[i],k=GUNS[b.w];b.t+=dt;b.x+=b.vx*dt;b.z+=b.vz*dt;b.m.position.set(b.x,1.95,b.z);
const tgt=b.mine?foe:{x:st.x,z:st.z},hit=tgt&&Math.hypot(b.x-tgt.x,b.z-tgt.z)<.85&&!(b.mine===false&&py>1.5),wall=inCover(b.x,b.z);
if(hit||wall||b.t>b.life){if(k.boom)boom(b.x,b.z,k.boom*.6,k.c);else if(hit||wall)boom(b.x,b.z,.25,k.c);
const splashHit=k.boom&&tgt&&Math.hypot(b.x-tgt.x,b.z-tgt.z)<k.boom;sc.remove(b.m);balls.splice(i,1);
if(b.mine){if(hit||splashHit)hitFoe(hit?k.dmg:Math.round(k.dmg*.5))}else if(d.bot&&(hit||splashHit))hurt(hit?k.dmg:Math.round(k.dmg*.5));if(!duel)return}}
if((d.host||d.bot)&&now>d.crateAt&&d.crates.length<2){d.crateAt=now+13;const epic=Object.keys(GUNS).filter(k=>GUNS[k].epic),w=epic[Math.floor(Math.random()*epic.length)];let x,z;do{x=AR.x+Math.random()*22-11;z=AR.z+Math.random()*22-11}while(inCover(x,z));const id=++d.cid;x=+x.toFixed(2);z=+z.toFixed(2);if(!d.bot)net({t:'dcrate',to:d.id,id,x,z,w});addCrate(id,x,z,w)}
for(let i=d.crates.length-1;i>=0;i--){const c=d.crates[i],u=Math.min(1,(now-c.t)/3);c.g.position.y=14*(1-u);c.chute.visible=u<1;c.g.rotation.y+=dt;
if(u>=1&&Math.hypot(st.x-c.x,st.z-c.z)<1.6){d.epic=c.w;d.ammo=GUNS[c.w].ammo;gunOn(me,c.w);sc.remove(c.g);d.crates.splice(i,1);if(!d.bot)net({t:'dtake',to:d.id,id:c.id});tone(880,.4,.2,'triangle',0,1760);say('💥 '+GUNS[c.w].n+' گرفتی!',4)}}
const left_=Math.ceil(d.start-now);$('dme').style.width=d.hp/HPMAX*100+'%';$('dfoe').style.width=d.foe/HPMAX*100+'%';
const t=left_>0?'شروع تا '+fa(left_):GUNS[myGun()].n+(d.epic?' · '+fa(d.ammo)+' تیر':'')+' · جان تو '+fa(d.hp)+' · حریف '+fa(d.foe);if($('dtext').textContent!==t)$('dtext').textContent=t;
$('fire').style.opacity=now<d.next?.5:1}
