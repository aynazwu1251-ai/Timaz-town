/* ---------- realistic dishes (smooth, glossy materials) ---------- */
const FM={};const F=(c,s=18,map)=>{if(map)return new T.MeshPhongMaterial({color:c,shininess:s,specular:0x333333,map});const k=c+'_'+s;return FM[k]||(FM[k]=new T.MeshPhongMaterial({color:c,shininess:s,specular:0x333333}))};
let rs=11;const rnd=()=>(rs=(rs*16807)%2147483647)/2147483647;
const spots=(base,cols,n,r)=>tex(base,g=>{for(let i=0;i<n;i++){g.fillStyle=cols[i%cols.length];g.beginPath();g.arc(rnd()*256,rnd()*256,r*(.4+rnd()),0,7);g.fill()}});
const FT={bun:spots('#d8913f',['#c67a2c','#e6a553','#b96a22'],260,9),meat:spots('#5e2f1b',['#3d1c10','#7a4026','#2a130a','#8d4e2c'],420,8),
cheese:spots('#ffd45a',['#f6b93b','#ffe58a','#e89a2a','#d9842a'],120,14),soup:spots('#e59a32',['#f2b24a','#d8862a','#ffd27a'],90,16),kab:spots('#8a4a22',['#5a2a12','#a8642f','#3a1a0a'],380,7)};
const P2=a=>a.map(p=>new T.Vector2(p[0],p[1]));
const turn=(pts,m,p,y=0)=>mesh(new T.LatheGeometry(P2(pts),48),m,p,0,y,0);
/* push vertices around so surfaces do not look machined */
function lumpy(g,a,f){const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=1+a*Math.sin(x*f+z*f*.7)*Math.cos(y*f*1.3+x*f*.5);p.setXYZ(i,x*k,y*k,z*k)}g.computeVertexNormals();return g}
function wavy(r,a,n,m,p,y){const g=new T.RingGeometry(.02,r,48,5),v=g.attributes.position;for(let i=0;i<v.count;i++){const x=v.getX(i),z=v.getY(i),d=Math.hypot(x,z)/r;v.setZ(i,Math.sin(Math.atan2(z,x)*n)*a*d*d)}g.computeVertexNormals();const o=mesh(g,m,p,0,y,0);o.rotation.x=-PI/2;return o}
function dish(parent,k){rs=11+k;const g=grp(parent,0,0,0),plate_=grp(g,0,0,0),f=grp(g,0,.06,0);
if(k!==4&&k!==5){turn([[0,0],[.36,0],[.4,.02],[.54,.07],[.56,.09],[.52,.09],[.39,.045],[0,.04]],F(0xfbfbf8,90),plate_)}
if(k===0){/* pizza */
mesh(Cy(.45,.45,.035,48),F(0xd99a4a,8),f,0,.02,0);mesh(new T.TorusGeometry(.445,.045,12,56),F(0xffffff,14,FT.bun),f,0,.045,0).rotation.x=PI/2;
mesh(Cy(.41,.41,.02,48),F(0xc4361f),f,0,.042,0);const c=new T.CircleGeometry(.39,48);const o=mesh(c,F(0xffffff,40,FT.cheese),f,0,.054,0);o.rotation.x=-PI/2;
for(let i=0;i<11;i++){const a=i*2.4,r=.07+(i%4)*.085;mesh(Cy(.058,.058,.012,18),F(0xb02a1c,40),f,Math.cos(a)*r,.064,Math.sin(a)*r);mesh(S(.012),F(0x7a140c),f,Math.cos(a)*r+.02,.072,Math.sin(a)*r)}
for(let i=0;i<9;i++){const a=i*1.7+.6,r=.1+rnd()*.25,x=Math.cos(a)*r,z=Math.sin(a)*r;if(i%2){const t=mesh(new T.TorusGeometry(.03,.012,8,14),F(0x2a2420,60),f,x,.068,z);t.rotation.x=PI/2}else{const t=mesh(new T.TorusGeometry(.045,.011,6,12,PI),F(0x3f8f3a,30),f,x,.068,z);t.rotation.x=PI/2;t.rotation.z=a}}
for(let i=0;i<6;i++){const s=mesh(Bx(.008,.006,.8),F(0x8a4a20),f,0,.062,0);s.rotation.y=i*PI/6}}
else if(k===1){/* burger and fries */
const b=grp(f,-.07,0,0);turn([[0,0],[.22,0],[.255,.025],[.255,.06],[.23,.085],[0,.09]],F(0xffffff,14,FT.bun),b);
wavy(.31,.035,9,F(0x5fae3a,25),b,.1).material.side=T.DoubleSide;
mesh(lumpy(Cy(.265,.265,.085,40,3),.045,31),F(0xffffff,12,FT.meat),b,0,.155,0);
const ch=new T.PlaneGeometry(.45,.45,10,10),v=ch.attributes.position;for(let i=0;i<v.count;i++){const d=Math.hypot(v.getX(i),v.getY(i));v.setZ(i,-Math.max(0,d-.2)*.55)}ch.computeVertexNormals();
const c=mesh(ch,F(0xffc21f,60),b,0,.205,0);c.rotation.set(-PI/2,0,PI/4);c.material.side=T.DoubleSide;
for(const[x,z]of[[-.09,.03],[.1,-.05]]){mesh(Cy(.13,.13,.028,28),F(0xd8362a,70),b,x,.228,z);mesh(Cy(.09,.09,.03,20),F(0xee6a52,70),b,x,.229,z)}
for(let i=0;i<3;i++){const t=mesh(new T.TorusGeometry(.09,.012,6,24),F(0xf3e4f2,60),b,Math.cos(i*2.1)*.08,.25,Math.sin(i*2.1)*.08);t.rotation.x=PI/2}
turn([[0,0],[.25,0],[.268,.03],[.255,.09],[.2,.155],[.11,.19],[0,.2]],F(0xffffff,45,FT.bun),b,.262);
for(let i=0;i<46;i++){const a=i*2.4,r=Math.sqrt((i+1)/48)*.2,y=.262+.2-r*r*1.7;const s=mesh(S(.011),F(0xfff0c4,30),b,Math.cos(a)*r,y,Math.sin(a)*r,1,.55,1.6);s.rotation.y=a}
for(let i=0;i<16;i++){const s=mesh(Bx(.032,.032,.24),F(i%3?0xf6c445:0xe8a92c,20),f,.29+rnd()*.1,.03+(i%4)*.028,(rnd()-.5)*.3);s.rotation.set((rnd()-.5)*.3,(rnd()-.5)*1.4,0)}}
else if(k===2){/* chelo kabab */
mesh(lumpy(new T.SphereGeometry(.24,32,18,0,PI*2,0,PI/2),.04,40),F(0xfdf8ec,6),f,-.17,.01,0,1,.75,1.35);
for(let i=0;i<170;i++){const a=rnd()*6.28,h=rnd(),r=Math.sqrt(1-h*h)*.24;const s=mesh(S(.009),F(i%6===0||h>.82?0xf2a71b:0xfffdf4,10),f,-.17+Math.cos(a)*r,.015+h*.18,Math.sin(a)*r*1.35,1,.8,2.6);s.rotation.y=rnd()*3}
mesh(Bx(.07,.03,.07),F(0xffe27a,80),f,-.17,.2,0).rotation.y=.5;
for(const x of[.12,.27]){const pts=[];for(let i=0;i<=60;i++){const u=i/60,r=.05*Math.min(1,Math.sin(u*PI)*3+.15)*(1+.16*Math.sin(u*44));pts.push([Math.max(.004,r),u*.66-.33])}
const o=turn(pts,F(0xffffff,35,FT.kab),f);o.position.set(x,.055,-.02);o.rotation.x=PI/2;o.scale.z=.7;for(let i=0;i<4;i++)mesh(Bx(.085,.008,.018),F(0x2e140a),f,x,.092,-.2+i*.13).rotation.y=.4}
for(const[x,z]of[[.2,.36],[.34,.24]]){mesh(lumpy(new T.SphereGeometry(.085,24,16),.03,30),F(0xd93424,80),f,x,.05,z,1,.75,1);mesh(S(.03),F(0x6a1a10),f,x+.02,.108,z,1.4,.3,1)}
for(let i=0;i<5;i++){const l=mesh(S(.05),F(0x3f8f3a,20),f,-.02+rnd()*.2,.02,-.4+rnd()*.07,1.5,.14,.7);l.rotation.y=rnd()*3}}
else if(k===3){/* spaghetti */
for(let i=0;i<48;i++){const pts=[];let a=rnd()*6.28;const base=.02+(i/48)*.13,rad=.27-(i/48)*.15;for(let j=0;j<5;j++){a+=.7+rnd()*.7;const r=rad*(.55+rnd()*.55);pts.push(new T.Vector3(Math.cos(a)*r,base+(rnd()-.5)*.03,Math.sin(a)*r))}
mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),22,.011,5),F(i%3?0xf5cd62:0xeebd4a,45),f)}
mesh(lumpy(new T.SphereGeometry(.14,28,16,0,PI*2,0,PI/2),.14,38),F(0xb3261a,60),f,0,.15,0,1,.55,1);
for(let i=0;i<4;i++){const a=i*1.6;mesh(lumpy(new T.SphereGeometry(.062,20,14),.07,70),F(0xffffff,30,FT.meat),f,Math.cos(a)*.12,.21,Math.sin(a)*.12)}
for(const[x,z,r]of[[0,0,.3],[.05,.04,1.9]]){const l=mesh(S(.05),F(0x2f8a32,50),f,x,.26,z,1.5,.16,.8);l.rotation.y=r}
for(let i=0;i<30;i++)mesh(Bx(.012,.004,.012),F(0xfff6d8),f,(rnd()-.5)*.26,.23+rnd()*.02,(rnd()-.5)*.26)}
else if(k===4){/* soup */
turn([[0,0],[.34,0],[.45,.02],[.47,.045],[0,.045]],F(0xfbfbf8,90),plate_);
turn([[0,.04],[.17,.04],[.2,.06],[.32,.17],[.36,.27],[.335,.27],[.3,.18],[.18,.09],[0,.085]],F(0x3f74c9,100),f,-.02).material.side=T.DoubleSide;
const o=mesh(new T.CircleGeometry(.315,48),F(0xffffff,90,FT.soup),f,0,.215,0);o.rotation.x=-PI/2;
for(let i=0;i<9;i++){const a=i*2.3,r=.05+(i%3)*.08;if(i%2)mesh(Cy(.038,.038,.016,14),F(0xff7f1e,50),f,Math.cos(a)*r,.222,Math.sin(a)*r);else mesh(Bx(.045,.03,.045),F(0xfff0b8,30),f,Math.cos(a)*r,.222,Math.sin(a)*r).rotation.y=a}
for(let i=0;i<34;i++)mesh(Bx(.022,.006,.01),F(0x2f8a32),f,(rnd()-.5)*.4,.226,(rnd()-.5)*.4).rotation.y=rnd()*3;
const sp=mesh(Cy(.016,.016,.44,10),F(0xd5dae2,120),f,.3,.33,.12);sp.rotation.set(.3,0,-.85);mesh(S(.06),F(0xd5dae2,120),f,.14,.215,.065,1,.35,1.3)}
else{/* ice cream */
turn([[0,0],[.3,0],[.34,.03],[0,.04]],F(0xfbfbf8,90),plate_);
const glass=new T.MeshPhongMaterial({color:0xcdeeff,transparent:true,opacity:.38,shininess:140,specular:0xffffff,side:T.DoubleSide,depthWrite:false});
turn([[0,.01],[.16,.02],[.04,.05],[.035,.17],[.1,.2],[.2,.28],[.25,.4]],glass,f);
for(const[c,x,y,z]of[[0xf48fb1,-.085,.33,.02],[0xfff0c2,.085,.33,.02],[0x6b3f28,0,.44,-.02]]){mesh(lumpy(new T.SphereGeometry(.115,32,22),.05,62),F(c,35),f,x,y,z);mesh(lumpy(new T.TorusGeometry(.095,.028,8,28),.09,80),F(c,35),f,x,y-.055,z).rotation.x=PI/2}
const w=mesh(Cy(.028,.028,.34,14),F(0xd99a4a,20),f,.13,.56,-.04);w.rotation.z=-.5;for(let i=0;i<6;i++)mesh(new T.TorusGeometry(.029,.006,6,14),F(0x8a5424),f,.06+i*.028,.44+i*.049,-.04).rotation.set(PI/2,-.5,0);
mesh(S(.045),F(0xc4122f,120),f,-.01,.56,-.02);mesh(Cy(.006,.006,.09,6),F(0x3f6a24),f,.01,.62,-.02).rotation.z=-.4;
for(let i=0;i<26;i++){const a=rnd()*6.28,r=rnd()*.08;mesh(Bx(.022,.008,.008),F([0xff5c8a,0x4fc3f7,0xffd23d,0x66bb6a][i%4],30),f,Math.cos(a)*r,.552-r*r*3,-.02+Math.sin(a)*r).rotation.y=a}}
return g}
/* menu pictures are photographs of the 3D dishes */
const shots=[];
function dishShot(k){if(shots[k])return shots[k];try{const r=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});r.setSize(220,220,false);
MENU.forEach((m,i)=>{const s=new T.Scene();s.add(new T.HemisphereLight(0xffffff,0x88776a,.8));const d=new T.DirectionalLight(0xffffff,.55);d.position.set(2,4,3);s.add(d);dish(s,i);
const c=new T.PerspectiveCamera(30,1,.1,20);c.position.set(0,1.7,i>3?1.9:2.05);c.lookAt(0,i===5?.28:.08,0);r.render(s,c);shots[i]=r.domElement.toDataURL()});r.dispose();r.forceContextLoss?.()}catch(e){}return shots[k]||MENU[k].i}
/* a dish from the bag shows up in the hand */
function handFood(k){const h=me.food;while(h.children.length>2)h.remove(h.children[2]);const isDish=/^d[0-5]$/.test(k);h.children[0].visible=h.children[1].visible=!isDish;
if(isDish){const g=dish(h,+k[1]);g.scale.setScalar(.45);g.position.set(0,-.06,.06)}}
