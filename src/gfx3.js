/* ---------- water, outer town, compass, crumbs, duel effects ---------- */
/* shiny moving water, lilies and reeds */
{const tx=TM_('water').map.clone();tx.needsUpdate=true;tx.wrapS=tx.wrapT=T.RepeatWrapping;tx.repeat.set(3,3);
const wm=new T.MeshPhongMaterial({map:tx,color:0xc4f0ff,specular:0xffffff,shininess:120,transparent:true,opacity:.92});mesh(new T.CircleGeometry(9.45,56),wm,sc,58,.068,56).rotation.x=-PI/2;
const foam=mesh(new T.TorusGeometry(9.5,.14,6,70),F(0xeafaff,60),sc,58,.07,56);foam.rotation.x=PI/2;
const pads=[[63,60],[54,62],[61,50],[65,54],[53,50]].map(([x,z],i)=>{const g=grp(sc,x,.085,z);mesh(Cy(.55,.55,.025,16),F(0x3f9e4a,30),g);if(i%2===0){for(let k=0;k<6;k++)mesh(S(.11),F(0xffc2dc,50),g,Math.cos(k*1.05)*.15,.08,Math.sin(k*1.05)*.15,1.2,.6,1.2);mesh(S(.09),F(0xffe14d,50),g,0,.14,0)}return g});
for(let i=0;i<26;i++){const a=.55+i*.21,r=9.9+(i%3)*.25,x=58+Math.cos(a)*r,z=56+Math.sin(a)*r;if(x<54&&Math.abs(z-56)<3)continue;mesh(Cy(.035,.05,1+(i%4)*.25,5),F(0x4a8a3a),sc,x,.5,z);if(i%2)mesh(Cy(.08,.08,.32,6),F(0x7a4a2c),sc,x,1+(i%4)*.12,z)}
TICKS.push(()=>{tx.offset.set((now*.018)%1,(Math.sin(now*.4)*.03));pads.forEach((g,i)=>{g.position.y=.085+Math.sin(now*1.7+i)*.018;g.rotation.y=Math.sin(now*.3+i)*.4})})}
/* the new outer ring of town: orchards, flower fields, a windmill, a gazebo */
{const G=grp(sc,0,0,0);
const tree_=(x,z,fr)=>{mesh(Cy(.22,.3,1.6,7),M(0x7a4a2c),G,x,.8,z);mesh(S(1.3),M(0x4ea34a),G,x,2.4,z,1,.95,1);mesh(S(.9),M(0x63bb55),G,x+.5,2.9,z+.3);if(fr)for(let k=0;k<6;k++)mesh(S(.14),M(fr),G,x+Math.cos(k)*1.15,2.2+(k%3)*.3,z+Math.sin(k)*1.15);circles.push([x,z,.45])};
for(let i=0;i<5;i++)for(let j=0;j<3;j++){tree_(-20+i*7,-93+j*5.5+1,j%2?0xe0353f:0xff9a2a)}
for(let i=0;i<150;i++){const x=80+(i*7.3%12),z=-30+(i*3.7%60),c=[0xff6b8a,0xffd23f,0xb06bff,0xffffff][i%4];mesh(Cy(.025,.025,.4,4),M(0x3f8a3a),G,x,.2,z);mesh(S(.16),M(c),G,x,.45,z,1,.7,1)}
for(let i=0;i<6;i++)tree_(-88+(i%2)*5,-25+i*11,i%3?0:0xffc2dc);
mesh(Cy(2.6,2.6,.2,8),M(0xd8c7a0),G,0,.1,86);for(let k=0;k<8;k++)mesh(Cy(.13,.13,3,8),M(0xffffff),G,Math.cos(k*PI/4)*2.3,1.6,86+Math.sin(k*PI/4)*2.3);mesh(new T.ConeGeometry(3.3,1.7,8),M(0xd9483b),G,0,3.9,86);mesh(S(.22),M(0xffc61f),G,0,4.9,86);
mesh(Cy(1.4,2.2,7,10),M(0xf3ead8),G,-80,3.5,80);mesh(new T.ConeGeometry(1.8,1.6,10),M(0x8a3b2b),G,-80,7.8,80);mesh(Bx(1,1.7,.2),M(0x7a4a2c),G,-80,.85,77.95);circles.push([-80,80,2.3]);
bake(G);
const sails=grp(sc,-80,6,78.1);for(let k=0;k<4;k++){const a=grp(sails,0,0,0);a.rotation.z=k*PI/2;mesh(Bx(.14,4,.08),M(0x7a4a2c),a,0,2,0);mesh(Bx(.9,3,.05),M(0xfff6e0),a,.5,2.3,0)}TICKS.push(dt=>sails.rotation.z+=dt*.7)}
/* compass while hunting treasure */
{const box=$('compass'),c=$('cpc').getContext('2d'),txt=$('cpt');let shown=false,lastA=9,lastT='';
TICKS.push(()=>{const on=!!hunt;if(on!==shown){shown=on;box.style.display=on?'block':'none';lastA=9}if(!on)return;
const t=side(st.x,st.z);if(t!==lastT){lastT=t;txt.textContent='تو: '+t}if(Math.abs(st.cam-lastA)<.03)return;lastA=st.cam;
c.clearRect(0,0,112,112);circle(c,56,56,54,'#2b2140');circle(c,56,56,48,'#fff8e8');c.save();c.translate(56,56);c.rotate(st.cam);
for(const[col,d]of[['#e0393c',-1],['#8a909c',1]]){c.fillStyle=col;c.beginPath();c.moveTo(0,d*30);c.lineTo(9,0);c.lineTo(-9,0);c.fill()}
c.font='bold 15px Tahoma';c.textAlign='center';c.textBaseline='middle';[['ش',0,-39],['خ',39,0],['ج',0,39],['غ',-39,0]].forEach(([l,x,y])=>{c.save();c.translate(x,y);c.rotate(-st.cam);c.fillStyle=l==='ش'?'#e0393c':'#2b2140';c.fillText(l,0,0);c.restore()});c.restore()})}
/* small flying bits: crumbs, muzzle sparks */
const bits=[];const bitGeo=S(1);
function burst(x,y,z,color,n,sp,size,life){for(let i=0;i<n;i++){const m=mesh(bitGeo,new T.MeshBasicMaterial({color}),sc,x,y,z,size,size,size);bits.push({m,vx:(Math.random()-.5)*sp,vy:Math.random()*sp*.6,vz:(Math.random()-.5)*sp,t:life})}}
TICKS.push(dt=>{for(let i=bits.length-1;i>=0;i--){const b=bits[i];b.t-=dt;b.vy-=9*dt;b.m.position.x+=b.vx*dt;b.m.position.y=Math.max(.05,b.m.position.y+b.vy*dt);b.m.position.z+=b.vz*dt;if(b.t<=0){sc.remove(b.m);b.m.material.dispose();bits.splice(i,1)}}});
let crumbAt=0;TICKS.push(()=>{if(mode!=='eat'||now<crumbAt||now-mt<.4)return;const k=held&&held.n;if(k&&/آب|شیر|نوشابه|قهوه/.test(k))return;crumbAt=now+.45;burst(st.x+Math.sin(heading)*.55,2.45+py,st.z+Math.cos(heading)*.55,held?.c??0xd9a55a,4,1.6,.04,.6)});
/* duel: tracers, muzzle flash, floodlights and flags */
const _bul=bullet;bullet=(x,y,z,a,w,mine)=>{_bul(x,y,z,a,w,mine);const m=balls[balls.length-1].m,k=GUNS[w];const tail=new T.Mesh(new T.BoxGeometry(1,1,1),new T.MeshBasicMaterial({color:k.c,transparent:true,opacity:.45,blending:T.AdditiveBlending,depthWrite:false}));tail.scale.set(.9,.9,4.5);tail.position.z=-2.6;m.add(tail);burst(x,y,z,0xfff2a0,3,4,.09,.16)};
const glow=[];for(const a of[-1,1])for(const b of[-1,1]){const m=mesh(S(.42),new T.MeshBasicMaterial({color:0xfff4c2}),sc,AR.x+a*13.2,5.2,AR.z+b*13.2);glow.push(m);
mesh(new T.ConeGeometry(2.2,5.1,18,1,true),new T.MeshBasicMaterial({color:0xffedb0,transparent:true,opacity:.07,side:T.DoubleSide,depthWrite:false}),sc,AR.x+a*13.2,2.7,AR.z+b*13.2)}
{const G=grp(sc,AR.x,0,AR.z);for(let i=-12;i<=12;i+=1.6)for(const s of[-1,1]){const col=M([0xe0453a,0xffc61f,0x2f7fd6,0x2f9e6a][Math.abs(Math.round(i/1.6))%4]);mesh(new T.ConeGeometry(.28,.6,3),col,G,i,4.1-Math.cos(i/12*PI/2)*.5,s*13.2).rotation.x=PI}
for(let i=0;i<40;i++){const a=i*2.4,r=(i*7%11)+1;mesh(new T.CircleGeometry(.25+(i%3)*.15,8),M(0xc9a474),G,Math.cos(a)*r,.035,Math.sin(a)*r).rotation.x=-PI/2}bake(G)}
TICKS.push(()=>{if(!duel)return;for(const m of glow)m.scale.setScalar(1+Math.sin(now*5)*.08)});
/* ---- indoors: the camera comes under the ceiling, and only the wall behind it is see-through ---- */
let fov_=55;
function indoorCam(){let fov=55;const roofed=[];
for(const S_ of shells){const h=S_.h,l=listOf(h.n),s=h.sides;let cut={};
if(l.roof){roofed.push(h);const inside=Math.abs(st.x-h.x)<8&&Math.abs(st.z-h.z)<5.9;
if(inside&&!duel&&!['bathing','piano','fish','table'].includes(mode)){fov=70;const R=Math.max(3.5,8.5*Math.cos(pitch));
cam.position.set(st.x+Math.sin(st.cam)*R,Math.max(1.2,Math.min(4.35,2.6+Math.sin(pitch)*5))+Math.min(py,.6),st.z+Math.cos(st.cam)*R);cam.lookAt(st.x,2.2+Math.max(0,.15-pitch)*7,st.z);
cut={left:cam.position.x<h.x-7.7,right:cam.position.x>h.x+7.7,front:cam.position.z<h.z-5.7,back:cam.position.z>h.z+5.7}}}
s.back.visible=!cut.back;s.left.visible=!cut.left;s.right.visible=!cut.right;h.beam.visible=!l.roof;for(const k in S_.ext)S_.ext[k].visible=!cut[k];
S_.winL.visible=!cut.left;S_.winR.visible=!cut.right;if(cut.front){S_.wall.visible=S_.front.visible=false}
if(cut.back&&skins[h.n])skins[h.n].w.visible=false;else if(skins[h.n]){const d=(h.n===myN()?st.furn:l)._d||{};skins[h.n].w.visible=!!PAINTS[d.wall]}}
if(fov!==fov_){fov_=cam.fov=fov;cam.updateProjectionMatrix()}
/* rain and snow stop at the roofs */
if(rain.visible&&roofed.length)for(let i=0;i<WN;i++){const y=rainP[i*3+1];if(y>=5)continue;const x=rainP[i*3]+rain.position.x,z=rainP[i*3+2]+rain.position.z;
if(roofed.some(h=>Math.abs(x-h.x)<8.6&&Math.abs(z-h.z)<6.6)){rainP[i*3+1]=y+18;rainG.attributes.position.needsUpdate=true}}}
const _lifeCam=lifeCam;lifeCam=()=>{_lifeCam();indoorCam()};
TICKS.push(()=>{if(mound.visible&&now-(mound.at||0)>120)mound.visible=false});
