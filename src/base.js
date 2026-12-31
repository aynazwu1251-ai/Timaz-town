const T=THREE,PI=Math.PI,$=i=>document.getElementById(i),cv=$('c'),fa=n=>n.toLocaleString('fa-IR',{useGrouping:false});
const rd=new T.WebGLRenderer({canvas:cv,antialias:true});
rd.setPixelRatio(Math.min(devicePixelRatio,1.5));rd.shadowMap.enabled=true;rd.shadowMap.type=T.PCFSoftShadowMap;
const sc=new T.Scene();sc.fog=new T.Fog(0x9fd4f5,55,150);
const cam=new T.PerspectiveCamera(55,1,.1,400);
const hemi=new T.HemisphereLight(0xffffff,0x8a9a78,.62);sc.add(hemi);
const sun=new T.DirectionalLight(0xfff1dd,.55);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);
Object.assign(sun.shadow.camera,{left:-28,right:28,top:28,bottom:-28,near:1,far:90});sun.shadow.bias=-.0015;sc.add(sun,sun.target);
const gm=new T.DataTexture(new Uint8Array([150,150,150,255,255,255,255,255,255]),3,1,T.RGBFormat);gm.minFilter=gm.magFilter=T.NearestFilter;gm.needsUpdate=true;
const mats={};const M=c=>mats[c]||(mats[c]=new T.MeshToonMaterial({color:c,gradientMap:gm}));
const own=c=>new T.MeshToonMaterial({color:c,gradientMap:gm});
const ink=new T.MeshBasicMaterial({color:0x241a1e,side:T.BackSide});
function mesh(g,m,p,x=0,y=0,z=0,sx=1,sy=1,sz=1){const o=new T.Mesh(g,m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);p.add(o);return o}
const S=r=>new T.SphereGeometry(r,16,12),Bx=(a,b,c)=>new T.BoxGeometry(a,b,c),Cy=(a,b,h,n=16)=>new T.CylinderGeometry(a,b,h,n);
function tex(base,draw){const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.fillStyle=base;g.fillRect(0,0,256,256);
let n=7;const R=()=>(n=(n*16807)%2147483647)/2147483647;draw(g,R);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;return t}
const speck=(cols,count,s)=>(g,R)=>{for(let i=0;i<count;i++){g.fillStyle=cols[i%cols.length];g.fillRect(R()*256,R()*256,s,s*(1+R()*2))}};
const TX={grass:tex('#86c766',speck(['#79bd5a','#94d474','#6fb152','#a2dd80'],1400,3)),
road:tex('#6a6d77',speck(['#60636d','#777a84','#585b64'],1500,3)),
stone:tex('#e8d9b6',g=>{for(let y=0;y<8;y++)for(let x=-1;x<8;x++){g.fillStyle=['#e3d0a8','#efe2c3','#d8c59c'][(x*3+y*5+9)%3];g.fillRect(x*32+(y%2)*16+2,y*32+2,28,28)}}),
wood:tex('#cf9d6c',g=>{for(let i=0;i<8;i++){g.fillStyle=i%2?'#c48f5e':'#d6a675';g.fillRect(i*32,0,30,256);g.fillStyle='#a97648';g.fillRect(i*32+30,0,2,256);g.fillRect(i*32,(i*97)%256,30,3)}}),
wall:tex('#ffffff',g=>{for(let y=0;y<8;y++){g.fillStyle='#d9d4cf';g.fillRect(0,y*32,256,3);for(let x=0;x<5;x++)g.fillRect(x*64+(y%2)*32,y*32,3,32)}}),
roof:tex('#ffffff',g=>{g.strokeStyle='#bdb3b3';g.lineWidth=5;for(let y=0;y<8;y++)for(let x=0;x<9;x++){g.beginPath();g.arc(x*32+(y%2)*16,y*32+8,16,0,Math.PI);g.stroke()}}),
water:tex('#4fb3e6',g=>{g.strokeStyle='#bfe8fb';g.lineWidth=3;for(let i=0;i<26;i++){g.beginPath();g.arc((i*67)%256,(i*101)%256,10+i%14,3.6,5.6);g.stroke()}})};
const TM={};const TM_=(name,color=0xffffff)=>TM[name+color]||(TM[name+color]=new T.MeshToonMaterial({color,map:TX[name],gradientMap:gm}));
function uvScale(g,u,v){const a=g.attributes.uv;for(let i=0;i<a.count;i++)a.setXY(i,a.getX(i)*u,a.getY(i)*v);return g}
function grp(p,x,y,z){const g=new T.Group();g.position.set(x,y,z);p.add(g);return g}
function label(text,x,y,z,w=4,parent=sc){const c=document.createElement('canvas');c.width=512;c.height=128;const tex=new T.CanvasTexture(c);
const s=new T.Sprite(new T.SpriteMaterial({map:tex}));s.position.set(x,y,z);s.scale.set(w,w/4,1);parent.add(s);
let old=null;s.set=(t,bg='#ffffff')=>{if(old===t+bg)return;old=t+bg;const g=c.getContext('2d');g.fillStyle=bg;g.fillRect(0,0,512,128);g.fillStyle='#2b2140';g.font='bold 56px Tahoma,sans-serif';g.textAlign='center';g.textBaseline='middle';g.direction='rtl';g.fillText(t,256,66,490);tex.needsUpdate=true};s.set(text);return s}
