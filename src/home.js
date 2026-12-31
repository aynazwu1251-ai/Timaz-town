/* ---------- more furniture, most of it usable ---------- */
FURN.push(['fridge','یخچال',40],['wardrobe','کمد لباس',35],['table','میز ناهارخوری',20],['books','کتابخانه',22],['fire','شومینه',45],['aqua','آکواریوم',50],['piano','پیانو',60],['bath','وان حمام',45],['paint','تابلو',15],['clock','ساعت دیواری',12],['pet','گربه‌ی خانگی',55]);
const FIC={sofa:'🛋️',tv:'📺',plant:'🪴',rug:'🧶',lamp:'💡',stove:'🍳',fridge:'🧊',wardrobe:'👕',table:'🪑',books:'📚',fire:'🔥',aqua:'🐠',piano:'🎹',bath:'🛁',paint:'🖼️',clock:'🕰️',pet:'🐱'};
Object.assign(FBOX,{fridge:[4.9,-1,.6,.6],wardrobe:[-5.4,-1,.45,.9],table:[2.6,-2.9,.9,.7],books:[-5.5,-3.2,.35,.9],fire:[3.05,4,.75,.45],aqua:[5.3,-3,.45,.9],piano:[-3.3,-3.6,1,.55],bath:[-.6,-3.9,1.1,.55]});
/* where you stand to use each thing, relative to the middle of the house */
const SPOT={fridge:[3.7,-1],wardrobe:[-4.3,-1],table:[2.6,-1.6],books:[-4.5,-3.2],fire:[3.1,2.8],aqua:[4.1,-3],piano:[-3.3,-2.4],bath:[-.6,-2.8],sofa:[.4,2.3],pet:[-1.9,-.6]};
const homeAnim=myHomes.map(h=>{const{x,z}=h,A={h};
const mk=k=>{const g=grp(sc,x,0,z);g.visible=false;h.f[k]=g;return g};
let g=mk('fridge');mesh(Bx(1.1,2.5,1.1),F(0xf2f4f8,80),g,4.9,1.25,-1);mesh(Bx(.04,.06,1.12),F(0x9aa0ac),g,4.34,1.6,-1);for(const y of[2,1])mesh(Bx(.08,.5,.08),F(0x8a909c,90),g,4.3,y,-.7);
g=mk('wardrobe');mesh(Bx(.8,2.8,1.7),M(0x9a6b45),g,-5.4,1.4,-1);mesh(Bx(.04,2.6,.04),M(0x5a3b22),g,-4.98,1.4,-1);for(const d of[-.15,.15])mesh(S(.07),M(0xffd34d),g,-4.95,1.4,-1+d);
g=mk('table');mesh(Cy(.9,.9,.12,24),M(0xc98f5a),g,2.6,1.05,-2.9);mesh(Cy(.12,.2,1),M(0x8a5a36),g,2.6,.52,-2.9);for(const s of[-1.2,1.2]){mesh(Bx(.6,.12,.6),M(0x6fae6a),g,2.6+s,.7,-2.9);mesh(Bx(.1,.9,.6),M(0x6fae6a),g,2.6+s*1.22,1.15,-2.9);mesh(Cy(.07,.07,.65,8),M(0x8a5a36),g,2.6+s,.33,-2.9)}mesh(Cy(.14,.1,.3,14),F(0x4a7fd0,60),g,2.6,1.26,-2.9);for(let i=0;i<5;i++)mesh(S(.11),F(0xff6fa0),g,2.6+Math.cos(i*1.3)*.13,1.56,-2.9+Math.sin(i*1.3)*.13);
g=mk('books');mesh(Bx(.5,2.6,1.7),M(0x8a5a36),g,-5.55,1.3,-3.2);for(let r=0;r<3;r++)for(let i=0;i<8;i++)mesh(Bx(.3,.5+(i%3)*.08,.16),M([0xe0453a,0x2f7fd6,0xf2b92c,0x2f9e6a,0x7b46b4][(i+r)%5]),g,-5.3,.55+r*.8,-3.9+i*.19);
g=mk('fire');mesh(Bx(1.4,1.7,.8),M(0xb5604a),g,3.05,.85,4);mesh(Bx(1.6,.18,.95),M(0xe8ddd0),g,3.05,1.75,3.95);mesh(Bx(.85,.9,.1),M(0x22181a),g,3.05,.6,3.58);
A.flames=[-.22,0,.22].map((d,i)=>mesh(new T.ConeGeometry(.17,.55,8),new T.MeshBasicMaterial({color:i===1?0xffd23d:0xff7a1a}),g,3.05+d,.5,3.5));
g=mk('aqua');mesh(Bx(.8,.9,1.7),M(0x55504c),g,5.3,.45,-3);mesh(Bx(.75,1,1.65),new T.MeshPhongMaterial({color:0x6fd3ff,transparent:true,opacity:.35,shininess:120,depthWrite:false}),g,5.3,1.42,-3);
A.fish=[0xff9a3d,0xffd23d,0xe0453a].map(c=>{const o=fishModel(g,c);o.scale.setScalar(.28);return o});
g=mk('piano');mesh(Bx(1.9,1.4,.7),F(0x17141a,110),g,-3.3,.9,-3.85);mesh(Bx(1.9,.14,.55),F(0x17141a,110),g,-3.3,1.05,-3.3);mesh(Bx(1.7,.05,.3),F(0xffffff,60),g,-3.3,1.14,-3.24);for(let i=0;i<11;i++)if(i%7!==2&&i%7!==6)mesh(Bx(.07,.06,.18),F(0x111111,60),g,-4.07+i*.155,1.18,-3.3);for(const s of[-.85,.85])mesh(Bx(.12,1,.12),F(0x17141a,110),g,-3.3+s,.5,-3.1);
g=mk('bath');mesh(Cy(.62,.5,.75,28),F(0xffffff,100),g,-.6,.45,-3.9,1.7,1,.85);mesh(Cy(.55,.55,.04,28),F(0x9fdcff,120),g,-.6,.8,-3.9,1.7,1,.85);for(let i=0;i<14;i++)mesh(S(.1+(i%3)*.04),F(0xffffff,40),g,-.6+Math.cos(i*2)*.65,.86,-3.9+Math.sin(i*2)*.3);
g=mk('paint');mesh(Bx(1.7,1.2,.08),M(0xc9952c),g,.4,2.5,4.33);mesh(Bx(1.45,.95,.04),M(0x9fd4f5),g,.4,2.5,4.27);mesh(Bx(1.45,.35,.05),M(0x6fb152),g,.4,2.2,4.26);mesh(S(.16),M(0xffd23d),g,.85,2.75,4.26,1,1,.2);mesh(new T.ConeGeometry(.45,.6,4),M(0x8a8fa8),g,0,2.45,4.26,1,1,.1);
g=mk('clock');mesh(new T.TorusGeometry(.45,.07,10,28),M(0x8a5a36),g,-2.3,2.9,4.3);mesh(Cy(.45,.45,.05,28),M(0xfffdf4),g,-2.3,2.9,4.32).rotation.x=PI/2;
A.hands=[[.24,.06],[.36,.035]].map(([l,w])=>{const p=grp(g,-2.3,2.9,4.25);mesh(Bx(w,l,.02),M(0x2b2140),p,0,l/2,0);return p});
g=mk('pet');mesh(new T.TorusGeometry(.5,.17,10,24),M(0xe07a5f),g,-1.9,.18,-1.5).rotation.x=PI/2;
const cat=grp(g,-1.9,.1,-1.5);mesh(S(.3),F(0xf2a14b,10),cat,0,.3,-.05,1,.85,1.3);mesh(S(.24),F(0xf2a14b,10),cat,0,.6,.3);for(const s of[-1,1]){mesh(new T.ConeGeometry(.09,.18,4),F(0xf2a14b),cat,s*.13,.84,.28);mesh(S(.035),F(0x222222,90),cat,s*.09,.63,.52)}mesh(S(.03),F(0xff8fa0),cat,0,.56,.54);A.tail=grp(cat,0,.35,-.4);mesh(Cy(.05,.07,.55,8),F(0xf2a14b),A.tail,0,.25,-.05).rotation.x=-.3;A.cat=cat;
return A});
const hearts=[0,1,2].map(()=>{const s=label('',0,-9,0,.9);s.set('❤️','#ffffff');s.visible=false;return s});
let heartAt=-9,bathAt=-999,audio=null;
function playPiano(){try{audio=audio||new (window.AudioContext||window.webkitAudioContext)();audio.resume?.();
[0,0,7,7,9,9,7,5,5,4,4,2,2,0].forEach((n,i)=>{const o=audio.createOscillator(),v=audio.createGain(),t=audio.currentTime+i*.32;o.type='triangle';o.frequency.value=261.63*Math.pow(2,n/12);v.gain.setValueAtTime(.18,t);v.gain.exponentialRampToValueAtTime(.001,t+.3);o.connect(v);v.connect(audio.destination);o.start(t);o.stop(t+.32)})}catch(e){}say('🎵 داری پیانو می‌زنی',4)}
function wardrobe(){const b=panel('کمد لباس');note(b,'رنگ‌ها اینجا رایگان‌اند.');COLORS.forEach((c,i)=>{const e=btn(b,c[2],()=>{st.col=i;gain(0);close_()});e.style.background='#'+c[0].toString(16).padStart(6,'0')})}
const USE={fridge:['یخچال',()=>openBag()],wardrobe:['عوض کردن لباس',()=>wardrobe()],
table:['غذا سر میز',()=>openBag()],books:['کتاب خواندن',()=>{const t=['صندوقچه‌ی طلایی ته جنوب شهر است.','ماهی طلایی کمیاب است.','مرغ‌ها هر ۹۰ ثانیه تخم می‌گذارند.','غذای پخته انرژی بیشتری دارد.'];say('📖 '+t[Math.floor(Math.random()*t.length)],5)}],
fire:['گرم شدن',()=>say('🔥 چه گرمای خوبی!')],aqua:['غذا دادن',()=>say('🐠 ماهی‌ها خوشحال شدند!')],piano:['پیانو',playPiano],
bath:['حمام',()=>{if(now-bathAt<300)return say('تازه حمام کرده‌ای');bathAt=now;feed(15);save();say('🛁 سرحال شدی! ۱۵ انرژی')}],
sofa:['لم دادن',()=>{const h=myHomes[myN()];mode='lounge';riding=false;st.x=h.x+.4;st.z=h.z+3.3;heading=PI;say('چه مبل راحتی!')}],
pet:['نوازش',()=>{heartAt=now;say('🐱 میو! دوستت دارد')}]};
function homeAct(){const h=myHomes[myN()];for(const k in SPOT)if(st.furn[k]&&Math.hypot(st.x-h.x-SPOT[k][0],st.z-h.z-SPOT[k][1])<1.3)return USE[k];return null}
function homeTick(){const d=new Date(),m=d.getMinutes()/60;
for(const A of homeAnim){A.flames.forEach((f,i)=>{f.scale.y=1+Math.sin(now*11+i*2)*.3;f.scale.x=1+Math.sin(now*7+i)*.15});
A.fish.forEach((f,i)=>{const a=now*(.7+i*.2)+i*2;f.position.set(5.3+Math.sin(a*1.7)*.12,1.2+i*.22+Math.sin(a*2)*.07,-3+Math.sin(a)*.55);f.rotation.y=Math.cos(a)>0?-PI/2:PI/2});
A.hands[0].rotation.z=-((d.getHours()%12)+m)/12*PI*2;A.hands[1].rotation.z=-m*PI*2;A.tail.rotation.z=Math.sin(now*2.2)*.5;A.cat.position.y=.1+Math.abs(Math.sin(now*1.5))*.02}
const h=myHomes[myN()];hearts.forEach((s,i)=>{const u=now-heartAt-i*.3;s.visible=u>0&&u<1.6;s.position.set(h.x-1.9+Math.sin(i*2+u*3)*.3,1+u*1.2,h.z-1.5)})}
function openFurniture(h){if(h.n!==(myN()))return say('این خانه‌ی تو نیست');const b=panel('فروشگاه وسایل خانه');note(b,'سکه‌ی تو: '+fa(st.coins));const g=cards(b);
for(const[k,n,p]of FURN)card(g,FIC[k],n,st.furn[k]?'✓ داری':fa(p)+' سکه',()=>{if(st.furn[k])return;if(st.coins<p)return say('سکه کافی نیست');st.coins-=p;st.furn[k]=1;gain(0);showHomes();openFurniture(h);say(n+' به خانه‌ات آمد!')})}
