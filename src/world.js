/* ---------- world ---------- */
const LIM=95,boxes=[],circles=[],roads=[],places=[];
const W=new T.Group();sc.add(W);
function flat(w,d,c,x,z,y=0,p=W){const o=mesh(new T.PlaneGeometry(w,d),M(c),p,x,y,z);o.rotation.x=-PI/2;return o}
function disc(r,c,x,z,y,p=W){const o=mesh(new T.CircleGeometry(r,36),M(c),p,x,y,z);o.rotation.x=-PI/2;return o}
flatT(260,260,TM_("grass"),0,0,0,9);
for(let i=0;i<70;i++)disc(2+i%5,[0x7fc060,0x91d06f,0x8acb68][i%3],((i*71)%151)-75,((i*43)%157)-78,.004+i*.00002);
function flatT(w,d,m,x,z,y,tile=4,p=W){const o=mesh(uvScale(new T.PlaneGeometry(w,d),w/tile,d/tile),m,p,x,y,z);o.rotation.x=-PI/2;return o}
function road(x,z,w,d,y){flat(w+2.4,d+(w>d?2.4:0),0xd8d2c4,x,z,y-.006);flatT(w,d,TM_("road"),x,z,y,7);roads.push([x,z,w,d])}
road(0,0,152,6,.02);road(0,0,6,152,.025);road(0,-40,152,5,.028);road(0,40,152,5,.028);road(-44,0,5,152,.031);road(44,0,5,152,.031);
for(let i=-72;i<=72;i+=5){if(Math.abs(i)>11&&Math.abs(Math.abs(i)-44)>4){flat(2,.2,0xffffff,i,0,.036);flat(.2,2,0xffffff,0,i,.036)}}
{const o=mesh(uvScale(new T.CircleGeometry(10,48),4,4),TM_("stone"),W,0,.04,0);o.rotation.x=-PI/2}
mesh(Cy(2.6,2.8,.7,28),M(0xd5cec2),W,0,.35,0);mesh(Cy(2.25,2.25,.1,28),M(0x5ec4ee),W,0,.72,0);
mesh(Cy(.3,.5,2),M(0xd5cec2),W,0,1.5,0);mesh(Cy(1,.5,.25),M(0xd5cec2),W,0,2.4,0);
const jet=mesh(S(.55),new T.MeshBasicMaterial({color:0xcdefff,transparent:true,opacity:.75}),sc,0,3,0);circles.push([0,0,2.8]);
const glassM=new T.MeshBasicMaterial({color:0x8fd0ee}),lampM=new T.MeshBasicMaterial({color:0xfff6d8});
function windowAt(x,y,z,w,h,face,p=W){mesh(Bx(w+.22,h+.22,.1),M(0xffffff),p,x,y,z);mesh(Bx(w,h,.1),glassM,p,x,y,z+face*.04);mesh(Bx(.08,h,.06),M(0xffffff),p,x,y,z+face*.1);mesh(Bx(w,.08,.06),M(0xffffff),p,x,y,z+face*.1)}
/* a building whose door looks toward face (+1 = +z) */
function house(x,z,face,wall,roof,name,w=7,awn){
mesh(uvScale(Bx(w,4.4,5),w/4,1.1),TM_("wall",wall),W,x,2.2,z);for(const s of[-1,1])mesh(Bx(.22,4.4,.22),M(0xffffff),W,x+s*w/2,2.2,z+face*2.5);for(const s of[-1,1]){const fx=x+s*w*.32;mesh(Bx(w*.24,.28,.4),M(0x9a5a3a),W,fx,1.4,z+face*2.65);for(let i=0;i<4;i++)mesh(S(.14),M(i%2?0xff6fa0:0xffd23d),W,fx+(i-1.5)*w*.05,1.62,z+face*2.68)}mesh(Bx(w+.3,.35,5.3),M(0xbdb3a6),W,x,.17,z);
if(awn){mesh(Bx(w+.4,.45,5.4),M(roof),W,x,4.6,z);for(let i=0;i<Math.floor(w);i++){const a=mesh(Bx(w/Math.floor(w),.12,1.5),M(i%2?0xffffff:awn),W,x-w/2+(i+.5)*w/Math.floor(w),3.05,z+face*3.1);a.rotation.x=face*.35}}
else{const r=mesh(uvScale(new T.ConeGeometry(w*.76,2.6,4),8,3),TM_("roof",roof),W,x,5.7,z);r.rotation.y=PI/4;r.scale.z=5.6/w;mesh(Bx(.6,1.6,.6),M(0x9a5b48),W,x+w*.25,5.6,z-face*.8)}
mesh(Bx(1.7,2.6,.12),M(0xffffff),W,x,1.3,z+face*2.5);mesh(Bx(1.4,2.4,.14),M(0x7a4a2c),W,x,1.2,z+face*2.54);mesh(S(.09),M(0xffd34d),W,x+.45,1.2,z+face*2.66);
for(const s of[-1,1])windowAt(x+s*w*.32,2.1,z+face*2.51,w*.2,1.1,face);
boxes.push([x,z,w/2+.1,2.6]);const d={x,z:z+face*3.9,name,bx:x,bz:z};if(name){label(name,x,awn?5.7:4.9,z+face*3,4.2);places.push(d)}return d}
/* restaurant with an outdoor terrace */
const rest=house(-20,-22,1,0xffe1a8,0xd9483b,'رستوران',11,0xd9483b);
flatT(20,11,TM_("wood"),-20,-12,.05,4);
const tables=[[-27,-14],[-22,-9],[-17,-14],[-12,-9]].map((p,i)=>{const[x,z]=p;
mesh(Cy(1.1,1.1,.12,24),M(0xffffff),W,x,1.25,z);mesh(Cy(.12,.12,1.2),M(0x6b625c),W,x,.62,z);mesh(Cy(.55,.6,.08),M(0x6b625c),W,x,.09,z);
for(const s of[-1,1]){const cx=x+s*1.75;mesh(Bx(.8,.14,.8),M(0xd9483b),W,cx,.78,z);mesh(Bx(.14,1,.8),M(0xd9483b),W,cx+s*.36,1.3,z);for(const a of[-.3,.3])for(const b of[-.3,.3])mesh(Bx(.09,.75,.09),M(0x6b625c),W,cx+a,.38,z+b)}
mesh(Cy(.04,.04,2,8),M(0xeeeeee),W,x,2.25,z);mesh(new T.ConeGeometry(1.5,.55,8),M(i%2?0xffb03d:0xd9483b),W,x,3.45,z);
label('میز '+fa(i+1),x,4.15,z,1.5);circles.push([x,z,1.15]);
return{i,x,z,seat:{x:x-1.75,z},other:{x:x+1.75,z}}});
/* supermarket */
const market=house(22,-20,1,0xdff3ff,0x2f7fd6,'سوپرمارکت',12,0x2f9e6a);
for(const[sx,n]of[[-4,0],[4,1]]){const x=22+sx,z=-15.6;mesh(Bx(2.6,.8,1),M(0xa86f43),W,x,.4,z);for(let i=0;i<15;i++)mesh(S(.2),M((n?[0xffd23d,0xffd23d,0x86b83a]:[0xe0453a,0xff8c2a,0xe0453a])[i%3]),W,x-1+(i%5)*.5,.95,z-.3+Math.floor(i/5)*.3);boxes.push([x,z,1.3,.5])}
const clothes=house(34,-14,1,0xd8c8ff,0x6a4bb5,'فروشگاه لباس',7,0x6a4bb5);
const clinic=house(-32,14,-1,0xf4f6f8,0x3d9bd9,'درمانگاه',8);
mesh(Bx(.3,1.1,.1),M(0xe0453a),W,-32,3.5,11.42);mesh(Bx(1.1,.3,.1),M(0xe0453a),W,-32,3.5,11.42);
const registry=house(-18,14,-1,0xffe8b8,0x6a7f3a,'ثبت احوال',7,0x6a7f3a);
const bank=house(32,14,-1,0xcfe8c9,0x3f8a58,'بانک',8);
const bikeShop=house(14,-20,1,0xffe0ef,0xc2457a,'دوچرخه‌فروشی',3.4,0xc2457a);
const homes=[[-58,-12,1,0xffc7c0,0xa8503c],[-58,12,-1,0xbfe3ff,0x4a6fae],[58,-12,1,0xfff0b0,0xc97a2b],[58,12,-1,0xffd1ec,0xa04a86],[-12,-60,1,0xc9f1e4,0x2f8a7a],[12,-60,1,0xffdcb5,0x9a5b33]].map((h,i)=>{const d=house(h[0],h[1],h[2],h[3],h[4],'');d.name='خانه‌ی '+fa(i+1);label(d.name,h[0],4.9,h[1]+h[2]*3,2.8);return d});
/* players' homes: open front so the furniture shows */
const FURN=[['sofa','مبل',25],['tv','تلویزیون',35],['plant','گلدان',10],['rug','فرش',15],['lamp','آباژور',12],['stove','اجاق',30]];
const myN=()=>online?online.house:0;
const myHomes=[[-13,56],[13,56]].map(([x,z],n)=>{const wall=n?0xbfe3ff:0xffe0c2;
flat(16,12,0xb98a5e,x,z,.06);const sides={back:grp(sc,x,0,z),left:grp(sc,x,0,z),right:grp(sc,x,0,z)};mesh(Bx(16,3.6,.3),M(wall),sides.back,0,1.8,6);for(const s of[-1,1]){const p=s<0?sides.left:sides.right;mesh(Bx(.3,2,12),M(wall),p,s*8,1,0);mesh(Bx(.45,.2,12.2),M(0xffffff),p,s*8,2.05,0)}
const beam=mesh(Bx(16.6,.4,1),M(n?0x4a6fae:0xc0563f),sides.back,0,3.75,5.8);windowAt(-4,2.2,5.8,2,1.3,-1,sides.back);windowAt(2,2.2,5.8,2,1.3,-1,sides.back);
mesh(Bx(2.4,.5,3.6),M(0x8a5a36),W,x-5.8,.3,z+3);mesh(Bx(2.2,.3,3.4),M(0xffffff),W,x-5.8,.7,z+3);mesh(Bx(2.25,.12,2.2),M(n?0x4a8fe0:0x7b46b4),W,x-5.8,.9,z+2.4);mesh(Bx(1.4,.22,.7),M(0xfff4c2),W,x-5.8,.95,z+4.2);mesh(Bx(2.4,1.3,.2),M(0x8a5a36),W,x-5.8,.9,z+4.9);
boxes.push([x-5.8,z+3,1.25,1.85],[x,z+6,8,.2],[x-8,z,.2,6],[x+8,z,.2,6]);
const f={};const mk=k=>{const g=grp(sc,x,0,z);g.visible=false;f[k]=g;return g};
let g=mk('sofa');mesh(Bx(3,.6,1.2),M(0xe07a5f),g,.4,.45,3.4);mesh(Bx(3,1,.35),M(0xe07a5f),g,.4,1.1,3.9);for(const s of[-1.6,1.6])mesh(Bx(.35,.9,1.2),M(0xc4624a),g,.4+s,.6,3.4);
g=mk('tv');mesh(Bx(2.4,.7,.7),M(0x6b4a32),g,3.9,.36,.6);mesh(Bx(2.2,1.3,.12),M(0x222831),g,3.9,1.4,.6);mesh(Bx(2,1.1,.02),new T.MeshBasicMaterial({color:0x66c7ff}),g,3.9,1.4,.67);
g=mk('plant');mesh(Cy(.35,.25,.6),M(0xc97a4a),g,4.9,.35,3.6);for(let i=0;i<5;i++)mesh(S(.35),M(0x4fa04a),g,4.9+Math.cos(i*1.3)*.25,1+i*.15,3.6+Math.sin(i*1.3)*.25);
g=mk('rug');disc(2.2,n?0xffd166:0x9ad1d4,0,0,.09,g);disc(1.5,0xffffff,0,0,.095,g);
g=mk('lamp');mesh(Cy(.05,.05,2),M(0x444444),g,-2.2,1,3.8);mesh(Cy(.3,.55,.6),lampM,g,-2.2,2.1,3.8);
g=mk('stove');mesh(Bx(1.1,1,1.3),M(0xe8e8ee),g,4.8,.55,2);mesh(Bx(1.15,.1,1.35),M(0x33333d),g,4.8,1.1,2);for(const d of[-.3,.3])mesh(new T.TorusGeometry(.2,.05,8,20),M(0xe0453a),g,4.8,1.17,2+d).rotation.x=PI/2;mesh(Bx(.04,.5,.9),M(0x55565e),g,4.23,.5,2);
const blanket=grp(sc,x-5.8,0,z+1.25);{const g=new T.PlaneGeometry(2.35,2.35,18,18);g.rotateX(-PI/2);g.translate(0,0,1.175);const v=g.attributes.position;for(let i=0;i<v.count;i++){const u=v.getX(i)/.82,a=v.getZ(i);v.setY(i,1.02+.66*Math.max(0,1-u*u)-Math.max(0,Math.abs(u)-1)*.55+Math.sin(a*7+u*3)*.025+Math.sin(u*9)*.018)}g.computeVertexNormals();
const bm=own(n?0x4a8fe0:0x7b46b4);bm.side=T.DoubleSide;mesh(g,bm,blanket);mesh(Bx(1.45,.08,.28),M(0xfff4dc),blanket,0,1.69,2.28)}blanket.visible=false;
const sign=label('خانه‌ی '+fa(n+1),x,5,z+5.8,3.6);
return{n,x,z,f,sides,beam,sign,blanket,bed:{x:x-3.9,z:z+3},stove:{x:x+3.6,z:z+2},door:{x,z:z-1}}});
const FBOX={sofa:[.4,3.5,1.8,.7],tv:[3.9,.6,1.3,.45],plant:[4.9,3.6,.45,.45],lamp:[-2.2,3.8,.4,.4],stove:[4.8,2,.65,.75]},furnBoxes=[];
/* trees, lamps, flowers, benches */
const trunkG=Cy(.28,.38,1.8,8),leafG=new T.IcosahedronGeometry(1.45,1),pineG=new T.ConeGeometry(1.5,2.2,9);
function clear(x,z,r){if(Math.hypot(x,z)<13)return false;for(const q of roads)if(Math.abs(x-q[0])<q[2]/2+r&&Math.abs(z-q[1])<q[3]/2+r)return false;
for(const b of boxes)if(Math.abs(x-b[0])<b[2]+r+1&&Math.abs(z-b[1])<b[3]+r+1)return false;
const zones=[[-20,-12,13],[-60,-58,13],[55,55,13],[-60,58,12],[60,-58,13],[18,18,9],[0,-70,6],[-30,-58,4],[70,30,4],[-70,-28,4],[30,62,4],[-32,32,4],[65,-30,4],[-13,49,8],[13,49,8],[-25.8,9.6,3.5],[-20,-10,4]];
return !zones.some(q=>Math.hypot(x-q[0],z-q[1])<q[2]+r)}
function tree(x,z,k,pine){mesh(trunkG,M(0x8a5a36),W,x,.9*k,z,k,k,k);
if(pine){for(let i=0;i<3;i++)mesh(pineG,M(i%2?0x3f8f52:0x357d47),W,x,(2.2+i*1)*k,z,k*(1-i*.22),k,k*(1-i*.22))}
else{mesh(leafG,M(0x4fa04a),W,x,2.8*k,z,k,k*.9,k);mesh(leafG,M(0x66b857),W,x+.7*k,3.5*k,z+.3,k*.65,k*.65,k*.65);mesh(leafG,M(0x76c45c),W,x-.6*k,3.3*k,z-.4,k*.55,k*.55,k*.55)}
circles.push([x,z,.5*k])}
for(let i=0,n=0;i<600&&n<130;i++){const x=((i*97.3)%150)-75,z=((i*61.7)%152)-76;if(clear(x,z,2)){tree(x,z,.85+(i%4)*.15,i%3===0);n++}}
for(let i=0;i<110;i++){const a=i/110*2*PI,c=Math.cos(a),s=Math.sin(a),k=103/Math.max(Math.abs(c),Math.abs(s));tree(c*k+(i%3),s*k+(i%2),1.2+(i%3)*.3,i%2===0)}
for(let i=0;i<260;i++){const x=((i*37.7)%150)-75,z=((i*53.9)%152)-76;if(clear(x,z,.4)){mesh(Cy(.03,.03,.3,5),M(0x4a8f3a),W,x,.15,z);mesh(S(.13),M([0xff6fa0,0xffd23d,0xffffff,0xb58cff,0xff8a4c][i%5]),W,x,.34,z)}}
for(let v=-68;v<=68;v+=17){if(Math.abs(Math.abs(v)-44)<5||Math.abs(v)<10)continue;for(const[x,z]of[[v,4],[v,-4],[4,v],[-4,v]]){mesh(Cy(.09,.14,3.6,8),M(0x4a4e5a),W,x,1.8,z);mesh(S(.32),lampM,W,x,3.75,z);mesh(new T.ConeGeometry(.45,.3,8),M(0x4a4e5a),W,x,4.1,z);circles.push([x,z,.18])}}
function bench(x,z){mesh(Bx(2.4,.18,.8),M(0xa86f43),W,x,.7,z);mesh(Bx(2.4,.7,.15),M(0xa86f43),W,x,1.15,z+.38);for(const s of[-1,1])mesh(Bx(.15,.7,.7),M(0x55504c),W,x+s,.35,z);boxes.push([x,z,1.2,.5])}
bench(-7,11);bench(7,11);bench(48,45);bench(9,22);
/* pond and dock */
disc(10.6,0xd9c79a,58,56,.045);const waterM=TM_("water");{const o=mesh(uvScale(new T.CircleGeometry(9.6,40),3,3),waterM,W,58,.056,56);o.rotation.x=-PI/2}for(const p of[[62,58],[55,61],[60,50]])disc(.9,0x4e9e4a,p[0],p[1],.065);
flat(11.8,2.2,0xa86f43,52.9,56,.12);for(let x=47.6;x<58.9;x+=1.1)flat(.08,2.2,0x7a4a2c,x,56,.128);for(const x of[48,51.5,55,58.5])for(const z of[54.95,57.05])mesh(Cy(.16,.16,.8,8),M(0x7a4a2c),W,x,.3,z);
const dock={x:56.8,z:56};label('ماهیگیری',49,3,54,3.4);
/* garden */
flat(14,10,0xa8764c,-60,58,.05);for(let i=-7;i<=7;i+=2){for(const z of[53,63])mesh(Bx(.16,.9,.16),M(0xffffff),W,-60+i,.45,z)}
for(const z of[53,63])mesh(Bx(14,.12,.1),M(0xffffff),W,-60,.65,z);label('باغچه',-60,3.2,52.5,3);
const plots=[0,1,2,3,4,5].map(i=>{const x=-64+(i%3)*4,z=56+Math.floor(i/3)*4.4;flat(2.8,2.6,0x7a4f30,x,z,.08);
const g=grp(sc,x,0,z),sp=label('',x,2.1,z,2.4);sp.visible=false;return{i,x,z,g,sp,stage:''}});
/* football, shooting range, game park */
flat(22,15,0x5fb34f,-60,-58,.06);flat(.18,15,0xffffff,-60,-58,.07);for(const z of[-65.5,-50.5])flat(22,.18,0xffffff,-60,z,.07);
for(const gx of[-70.5,-49.5]){for(const dz of[-2.8,2.8]){mesh(Cy(.13,.13,2.6,8),M(0xffffff),W,gx,1.3,-58+dz);circles.push([gx,-58+dz,.16])}mesh(Bx(.22,.22,5.8),M(0xffffff),W,gx,2.6,-58)}
label('زمین فوتبال',-60,4.4,-48,4.4);const penalty={x:-52,z:-48};label('پنالتی',-52,2.6,-48.5,2.2);
flat(16,12,0xd9b98a,60,-58,.05);const range={x:60,z:-55};
for(let i=-6;i<=6;i+=4){mesh(Bx(.2,2,.2),M(0x8a5a36),W,60+i,1,-62);for(const[r,c,d]of[[.9,0xffffff,0],[.62,0xe0453a,.03],[.34,0xffffff,.06],[.14,0xe0453a,.09]]){const o=mesh(Cy(r,r,.06,20),M(c),W,60+i,2.2,-61.9+d);o.rotation.x=PI/2}}
boxes.push([60,-62,7,.4]);label('تیراندازی',60,4.4,-55,3.8);
disc(7,0xead9b6,18,18,.05);const gameTable={x:18,z:18};
mesh(Cy(1.4,1.4,.15,24),M(0x2f9e6a),W,18,1.2,18);mesh(Cy(.18,.3,1.2),M(0x6b625c),W,18,.6,18);circles.push([18,18,1.5]);
for(let i=0;i<9;i++)mesh(Bx(.4,.06,.4),M((i%2)?0xffffff:0x2b2140),W,17.55+(i%3)*.45,1.31,17.55+Math.floor(i/3)*.45);
for(const s of[-2.3,2.3]){mesh(Cy(.5,.5,.7),M(0xa86f43),W,18+s,.35,18);circles.push([18+s,18,.5])}
label('میز بازی',18,3.6,18,3.4);
for(const[x,z]of[[30,62],[-32,32],[65,-30]]){mesh(Cy(.1,.1,2.2,8),M(0x8a5a36),W,x,1.1,z);mesh(Bx(1.8,.9,.15),M(0xfff4c2),W,x,2.3,z)}
/* chicken coop */
const coop={x:-32,z:66};flatT(9,8,TM_("wood",0xd9c08a),-32,66,.06,4);for(let i=-4;i<=4;i+=1.6){mesh(Bx(.14,.8,.14),M(0xc98f5a),W,-32+i,.4,70);mesh(Bx(.14,.8,.14),M(0xc98f5a),W,-32+i,.4,62)}
mesh(Bx(3,2,2.4),M(0xd9604a),W,-34,1,68);{const r=mesh(new T.ConeGeometry(2.5,1.4,4),M(0x8a3a2e),W,-34,2.7,68);r.rotation.y=PI/4}mesh(Bx(.9,1,.1),M(0x3a2418),W,-34,.55,66.75);boxes.push([-34,68,1.6,1.3]);label('مرغدانی',-32,4,66,3.4);
for(let i=0;i<150;i++){const x=((i*83.1)%146)-73,z=((i*47.3)%146)-73;if(clear(x,z,1.4)&&Math.hypot(x+32,z-66)>7){mesh(S(.55),M(i%2?0x5aab4c:0x6cbc55),W,x,.3,z,1.2,.8,1);if(i%4===0)for(let j=0;j<5;j++)mesh(S(.09),M(0xe8344e),W,x+Math.cos(j*1.9)*.55,.5,z+Math.sin(j*1.9)*.45)}}
for(const[x,z]of[[-5,-13],[5,-13],[-5,13],[13,5]]){mesh(Cy(.6,.45,.6),M(0xc97a4a),W,x,.3,z);for(let j=0;j<7;j++)mesh(S(.2),M([0xff6fa0,0xffd23d,0xffffff][j%3]),W,x+Math.cos(j)*.35,.75+(j%2)*.15,z+Math.sin(j)*.35);circles.push([x,z,.6])}
/* bake static meshes: one draw call per material */
function bake(root){root.updateMatrixWorld(true);const by=new Map();
root.traverse(o=>{if(!o.isMesh)return;let e=by.get(o.material);if(!e)by.set(o.material,e=[]);const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();g.applyMatrix4(o.matrixWorld);e.push(g)});
const out=new T.Group();
for(const[m,list]of by){let n=0;for(const g of list)n+=g.attributes.position.count;const P=new Float32Array(n*3),N=new Float32Array(n*3),U=new Float32Array(n*2);let k=0,u=0;
for(const g of list){P.set(g.attributes.position.array,k);N.set(g.attributes.normal.array,k);if(g.attributes.uv){U.set(g.attributes.uv.array,u)}u+=g.attributes.position.count*2;k+=g.attributes.position.array.length}
const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('normal',new T.BufferAttribute(N,3));g.setAttribute('uv',new T.BufferAttribute(U,2));
const o=new T.Mesh(g,m);o.receiveShadow=true;o.castShadow=!m.isMeshBasicMaterial;out.add(o)}
sc.remove(root);sc.add(out)}
bake(W);
/* sky, clouds, fireflies */
const sky=new T.Mesh(new T.SphereGeometry(300,24,12),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,uniforms:{a:{value:new T.Color()},b:{value:new T.Color()}},
vertexShader:'varying float h;void main(){h=normalize(position).y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
fragmentShader:'uniform vec3 a,b;varying float h;void main(){gl_FragColor=vec4(mix(b,a,smoothstep(0.,.55,h)),1.);}'}));sc.add(sky);
const cloudM=new T.MeshBasicMaterial({color:0xffffff,fog:false}),clouds=[];
for(let i=0;i<14;i++){const g=grp(sc,((i*67)%240)-120,34+(i%4)*4,((i*41)%220)-110);for(let j=0;j<4;j++)mesh(S(3+((i+j)%3)),cloudM,g,j*3.4-5,(j%2),(j%3)-1,1,.55,1);clouds.push(g)}
const flyG=new T.BufferGeometry(),flyP=new Float32Array(300);for(let i=0;i<300;i+=3){flyP[i]=((i*13.7)%120)-60;flyP[i+1]=.6+(i%7)*.3;flyP[i+2]=((i*29.3)%130)-65}
flyG.setAttribute('position',new T.BufferAttribute(flyP,3));const flies=new T.Points(flyG,new T.PointsMaterial({color:0xfff27a,size:.22}));sc.add(flies);
const stG=new T.BufferGeometry(),stP=new Float32Array(900);for(let i=0;i<300;i++){const a=i*2.4,h=.15+(i*.37)%.8,r=Math.sqrt(1-h*h);stP.set([Math.cos(a)*r*280,h*280,Math.sin(a)*r*280],i*3)}
stG.setAttribute('position',new T.BufferAttribute(stP,3));const stars=new T.Points(stG,new T.PointsMaterial({color:0xffffff,size:1.4,fog:false}));sky.add(stars);
const orb=mesh(S(5),new T.MeshBasicMaterial({color:0xfff1a8,fog:false}),sc);
const C=(a,b,t)=>new T.Color(a).lerp(new T.Color(b),t);let night=0;
/* one full day is 10 minutes of real time, about a quarter of it night */
function daylight(now){const p=((Date.now()/1000+(st.dayShift||0))%600)/600;const sm=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t)};
night=sm(.62,.72,p)*(1-sm(.92,1,p));const dusk=sm(.52,.64,p)*(1-sm(.66,.76,p));
sky.material.uniforms.a.value.copy(C(0x4f9fe6,0x0d1436,night));const hor=C(0xcdeaff,0x2a3563,night).lerp(new T.Color(0xffab6b),dusk);sky.material.uniforms.b.value.copy(hor);sc.fog.color.copy(hor);
hemi.intensity=.62-.3*night;sun.intensity=.55-.4*night;sun.color.copy(C(0xfff1dd,0x9fb4ff,night).lerp(new T.Color(0xff9a55),dusk));
cloudM.color.copy(C(0xffffff,0x3c4670,night).lerp(new T.Color(0xffc9a0),dusk));lampM.color.copy(C(0xfff6d8,0xffd76a,night));glassM.color.copy(C(0x8fd0ee,0xffcf66,night));
flies.visible=night>.3;if(flies.visible){flies.position.y=Math.sin(now*1.3)*.3;flies.position.x=Math.sin(now*.4)*1.5}
stars.visible=night>.4;orb.material.color.copy(C(0xfff1a8,0xe8eeff,night));orb.position.set(st.x+70,62-20*dusk,st.z-90);TX.water.offset.set(now*.02,now*.012);
for(const c of clouds){c.position.x+=.01;if(c.position.x>140)c.position.x=-140}}
