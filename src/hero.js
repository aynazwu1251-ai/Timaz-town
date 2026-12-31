const R=.44;
function shape(g){const p=g.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i)/R;if(y<0){const k=y*y;p.setX(i,p.getX(i)*(1-.17*k));p.setZ(i,p.getZ(i)*(1-.09*k))}}g.computeVertexNormals();return g}
function face(mouth,shut){const c=document.createElement('canvas');c.width=2048;c.height=1024;const x=c.getContext('2d');x.scale(2,2);
x.fillStyle='#ffd6bb';x.fillRect(0,0,1024,512);x.lineCap=x.lineJoin='round';
const E=(a,b,rx,ry,col)=>{x.fillStyle=col;x.beginPath();x.ellipse(a,b,rx,ry,0,0,7);x.fill()};
const line=(w,col,p)=>{x.strokeStyle=col;x.lineWidth=w;x.beginPath();x.moveTo(p[0],p[1]);x.quadraticCurveTo(p[2],p[3],p[4],p[5]);x.stroke()};
for(const s of[-1,1]){const cx=256+s*55,cy=269,X=v=>cx+s*v;
x.fillStyle='#17121a';x.beginPath();x.moveTo(X(-25),234);x.quadraticCurveTo(X(2),222,X(29),221);x.lineTo(X(27),227);x.quadraticCurveTo(X(0),231,X(-24),242);x.closePath();x.fill();
for(let i=0;i<3;i++)line(2,'rgba(232,105,105,.55)',[X(20+i*9),310,X(23+i*9),305,X(26+i*9),300]);
E(X(30),306,22,11,'rgba(245,120,120,.2)');
if(shut){line(6,'#1d1418',[cx-21,cy+5,cx,cy-13,cx+21,cy+5]);continue}
x.save();x.beginPath();x.moveTo(X(-22),cy-11);x.quadraticCurveTo(X(2),cy-24,X(25),cy-15);x.quadraticCurveTo(X(26),cy+10,X(15),cy+20);x.quadraticCurveTo(X(0),cy+24,X(-15),cy+19);x.quadraticCurveTo(X(-23),cy+6,X(-22),cy-11);x.clip();
x.fillStyle='#fff';x.fillRect(cx-32,cy-30,64,60);
const g=x.createLinearGradient(0,cy-18,0,cy+22);g.addColorStop(0,'#1a0f12');g.addColorStop(.55,'#4a2a20');g.addColorStop(1,'#c88a4e');
E(cx,cy+2,18,23,'#1a0f12');E(cx,cy+2,15.5,20.5,g);E(cx,cy,7,10,'#0e0809');E(cx-7,cy-9,6.5,7.5,'#fff');E(cx+7,cy+11,3,3,'#fff');
x.fillStyle='rgba(40,20,40,.28)';x.fillRect(cx-32,cy-30,64,15);x.restore();
line(8,'#17121a',[X(-23),cy-12,X(2),cy-27,X(28),cy-16]);line(4,'#17121a',[X(26),cy-15,X(27),cy-3,X(22),cy+7]);line(2.5,'#4a2c2c',[X(-10),cy+22,X(3),cy+24,X(14),cy+20])}
line(2.6,'#c9846a',[259,298,261,304,254,305]);
if(mouth){x.fillStyle='#7c2a32';x.beginPath();x.moveTo(239,327);x.lineTo(274,327);x.quadraticCurveTo(271,351,256,351);x.quadraticCurveTo(242,351,239,327);x.fill();E(256,345,9,4.5,'#e4777c');x.fillStyle='#fff';x.fillRect(243,327,27,4.5)}
else line(3.4,'#7a3b36',[242,328,256,337,272,325]);
const t=new T.CanvasTexture(c);t.anisotropy=4;return t}
const faces={n:face(0,0),o:face(1,0),b:face(0,1),h:face(1,1)};
const skin=M(0xffd6bb),jean=M(0x43679a),jean2=M(0x5d80ac),white=M(0xf6f5f2),sole=M(0xdcdad5),orange=M(0xff7d1f),lace=M(0xb4b4bb);
function lathe(pts,m,p,q=0,sx=1,sz=1){const c=new T.SplineCurve(pts.map(a=>new T.Vector2(a[0],a[1])));
const v=c.getPoints(60).map(a=>new T.Vector2(Math.max(.001,a.x+(q&&a.x>.05?q*(Math.pow(Math.abs(Math.sin(a.y*PI/.17)),.35)-.7):0)),a.y));
return mesh(new T.LatheGeometry(v,28),m,p,0,0,0,sx,1,sz)}
function makeHero(){
const purple=own(0x7b46b4),rib=own(0x5c3388);
const hero=grp(sc,0,0,0),body=grp(hero,0,0,0);
const disc=mesh(new T.CircleGeometry(.6,28),new T.MeshBasicMaterial({color:0,transparent:true,opacity:.2,depthWrite:false}),hero,0,.04,0);disc.rotation.x=-PI/2;
function leg(s){const h=grp(body,s*.165,1.55,0);
lathe([[.001,-.76],[.11,-.73],[.12,-.55],[.14,-.3],[.158,-.05],[.14,.08],[.001,.13]],jean,h);
const k=grp(h,0,-.69,0);lathe([[.001,-.7],[.104,-.69],[.105,-.5],[.112,-.2],[.116,0],[.09,.08],[.001,.1]],jean,k);
mesh(Cy(.114,.114,.08),jean2,k,0,-.66,0);
const f=grp(k,0,-.86,0);
for(const z of[-.08,.04,.16]){mesh(Cy(.135,.135,.056),white,f,0,.028,z);mesh(Cy(.137,.137,.044),sole,f,0,.078,z)}
mesh(S(.132),white,f,0,.1,.15,1,.78,1.12);mesh(S(.128),white,f,0,.14,-.01,1,1.02,1.35);
mesh(Cy(.105,.12,.09),white,f,0,.22,-.04);mesh(S(.06),orange,f,0,.155,-.172,1.25,1.25,.5);
for(const d of[-1,1])mesh(S(.04),orange,f,d*.12,.135,.02,.3,.42,3.3).rotation.x=-.14;
for(let i=0;i<3;i++)for(const d of[-1,1]){const l=mesh(Bx(.13,.013,.016),lace,f,0,.262-i*.022,.035+i*.052);l.rotation.y=d*.55;l.rotation.x=.38}
return{h,k}}
const LL=leg(1),LR=leg(-1);
lathe([[.001,1.34],[.17,1.38],[.29,1.5],[.28,1.62],[.001,1.66]],jean,body,0,1.06,.74);
const torso=grp(body,0,1.55,0);
lathe([[.001,-.02],[.29,0],[.325,.08],[.32,.25],[.345,.45],[.38,.6],[.37,.7],[.27,.8],[.13,.85],[.001,.86]],purple,torso,.014,1.04,.72);
lathe([[.29,-.04],[.31,-.01],[.31,.05],[.29,.07]],rib,torso,0,1.05,.74);
mesh(Bx(.012,.72,.012),M(0xcdbbe0),torso,0,.4,.256);
mesh(new T.TorusGeometry(.125,.052,12,28),rib,torso,0,.85,0,1,.92,1).rotation.x=PI/2;
mesh(Cy(.085,.095,.2),skin,torso,0,.93,0);
function arm(s){const sh=grp(torso,s*.385,.67,0);
lathe([[.001,-.45],[.09,-.43],[.108,-.25],[.125,-.05],[.11,.08],[.001,.13]],purple,sh,.008);
const el=grp(sh,0,-.4,0);lathe([[.001,-.37],[.075,-.36],[.1,-.2],[.095,0],[.07,.07],[.001,.08]],purple,el,.007);
mesh(Cy(.075,.072,.07),rib,el,0,-.37,0);
const hd=grp(el,0,-.47,0);mesh(S(.072),skin,hd,0,0,0,.85,1.2,.7);mesh(S(.028),skin,hd,-s*.052,.012,.025,1,1.5,1);
return{sh,el,hd}}
const AL=arm(1),AR=arm(-1);
const food=grp(AR.hd,0,-.04,.09);mesh(S(.095),M(0xcf3a30),food);mesh(Cy(.01,.01,.07,8),M(0x5a3b1c),food,0,.11,0);food.visible=false;
const parcel=grp(torso,0,.3,.55);mesh(Bx(.5,.36,.36),M(0xc8965a),parcel);mesh(Bx(.09,.37,.37),M(0xd93a32),parcel);parcel.visible=false;
const head=grp(torso,0,1.31,0);
const fm=own(0xffffff);fm.map=faces.n;
const hg=shape(new T.SphereGeometry(R,56,44));mesh(hg,fm,head);mesh(hg,ink,head,0,0,0,1.018,1.018,1.018);
for(const s of[-1,1]){const e=grp(head,s*R*.95,-.06,-.01);mesh(S(.072),skin,e,0,0,0,.42,1,.72);mesh(S(.036),M(0xeaa890),e,s*.023,0,.008,.35,1,.7)}
const L=(a,b,t)=>a+(b-a)*Math.min(1,Math.max(0,t));
function edge(y){const a=Math.abs(y);let e=a<.82?.46:a<1.2?L(.46,-.2,(a-.82)/.38):a<1.42?L(-.2,.13,(a-1.2)/.22):a<1.8?.13:L(.13,-.62,(a-1.8)/.6);
if(a<.95){const f=((y*3.3+.3+Math.sin(y*5)*.14)%1+1)%1;e-=(f<.68?f/.68:(1-f)/.32)*.23*Math.min(1,(.95-a)*5)}
if(a>2)e-=Math.abs(Math.sin(y*11))*.08;return e}
{const N=180,K=28,pos=[],col=[],ix=[];
for(let i=0;i<=N;i++){const y=-PI+i/N*2*PI,e=edge(y);for(let j=0;j<=K;j++){const u=j/K,p=e+(PI/2-e)*u;
const lock=Math.pow(Math.abs(Math.sin(y*7+Math.sin(p*3)*1.3)),.4);
const r=R*(1.03+Math.min(1,u*2.4)*(.085+.05*lock)+.06*Math.max(0,Math.sin(p)));
pos.push(Math.sin(y)*Math.cos(p)*r,Math.sin(p)*r,Math.cos(y)*Math.cos(p)*r);
const h=Math.abs(p-.98-.07*Math.abs(Math.sin(y*23)))<.075?.3:.11+.02*lock;col.push(h,h*.92,h*1.12)}}
for(let i=0;i<N;i++)for(let j=0;j<K;j++){const a=i*(K+1)+j,b=a+K+1;ix.push(a,b,a+1,b,b+1,a+1)}
const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.setIndex(ix);shape(g);
const hm=own(0xffffff);hm.vertexColors=true;hm.side=T.DoubleSide;mesh(g,hm,head)}

return{hero,body,disc,LL,LR,AL,AR,food,parcel,fm,purple,rib,head,torso}}
