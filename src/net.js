/* ---------- online rooms ---------- */
const SERVER=location.protocol==='https:'&&!/claude/.test(location.hostname)&&location.hostname!=='';
let ws=null;
function net(o){if(ws&&ws.readyState===1)ws.send(JSON.stringify(o))}
const snapshot=()=>({t:'pos',x:+st.x.toFixed(2),z:+st.z.toFixed(2),r:+heading.toFixed(2),y:+py.toFixed(2),m:netMode(),n:st.name,c:st.col,k:st.skin,cd:st.card,gw:duel?myGun():'',ph:phoneOpen?1:0,ht:st.hatOn?1:0,hn:myN(),f:st.furn});
function netMode(){if(order&&order.phase==='eat')return'sitEat';if(mode==='sit'||mode==='table'||mode==='sleep'||mode==='cook'||mode==='fish'||mode==='lounge')return mode;if(mode)return mode;if(duel)return'gun';if(driving)return'drive';if(riding)return'bike';if(running)return'run';return st.job>=0||wjob?'carry':''}
async function createRoom(info){info.textContent='در حال ساخت اتاق...';try{const r=await fetch('/api/room',{method:'POST'});if(!r.ok)throw 0;const{code}=await r.json();connect(code,info)}catch(e){info.textContent='ساخت اتاق نشد. اینترنت را بررسی کن و دوباره بزن.'}}
function connect(code,info){leave();info.textContent='در حال وصل شدن...';const s=new WebSocket(location.origin.replace('http','ws')+'/ws/'+code);ws=s;
s.onmessage=e=>{let d;try{d=JSON.parse(e.data)}catch(x){return}receive(d)};
s.onclose=e=>{if(ws!==s)return;ws=null;if(!online){info.textContent=e.reason==='full'?'اتاق پر است.':'اتاقی با این کد پیدا نشد.';return}leave();say('ارتباط با اتاق قطع شد. از «آنلاین» دوباره وصل شو',5)};
s.onopen=()=>{s.room=code}}
function leave(){const s=ws;ws=null;if(s)s.close();if(online){for(const p of online.peers.values())removePeer(p);online=null;showHomes()}if(match&&match.peer){match=null;close_();leaveTable()}}
function peer(id,slot){let p=online.peers.get(id);if(!p){const rig=makeHero();sc.add(rig.hero);rig.hero.visible=false;
p={id,slot,h:slot%2,rig,name:'دوست',x:0,z:9,r:0,y:0,m:'',furn:{},walk:0,since:now,tag:label('دوست',0,4,0,2.2,rig.hero),col:-1};online.peers.set(id,p)}return p}
function removePeer(p){sc.remove(p.rig.hero)}
function receive(d){
if(d.t==='welcome'){online={id:d.id,slot:d.slot,house:d.slot%2,code:ws.room,peers:new Map()};for(const q of d.peers)peer(q.id,q.slot);const h=myHomes[online.house];st.x=h.door.x;st.z=h.door.z-3;showHomes();net(snapshot());showRoom();return}
if(!online)return;
if(d.t==='join'){peer(d.id,d.slot);net(snapshot());say('یک دوست وارد شد!');return}
if(d.t==='leave'){const p=online.peers.get(d.id);if(p){removePeer(p);online.peers.delete(d.id);say(p.name+' رفت')}if(match&&match.peer===d.id){if(!match.over)finish(match,'win');close_()}showHomes();return}
const p=online.peers.get(d.from);if(!p)return;
if(d.t==='pos'){if(d.hn===0||d.hn===1){p.h=d.hn;if(p.h===online.house&&online.slot>p.slot&&![...online.peers.values()].some(q=>q!==p&&q.h===1-p.h)){online.house=1-p.h;net(snapshot());say('خانه‌ی تو: کنار خانه‌ی '+String(d.n||'دوست').slice(0,12),4)}}const first=!p.rig.hero.visible;for(const k of['x','z','r','y'])if(Number.isFinite(d[k]))p[k]=d[k];if(p.m!==d.m){p.m=String(d.m||'');p.since=now}p.name=String(d.n||'دوست').slice(0,12);p.furn=d.f&&typeof d.f==='object'?d.f:{};
p.tag.set(p.name);if(p.col!==d.c){p.col=d.c;dress(p.rig,d.c)}if(first){p.rig.hero.visible=true;p.rig.hero.position.set(p.x,0,p.z)}showHomes();return}
if(d.t==='say'){const t=String(d.text).slice(0,60);say(p.name+': '+t,4);return}
if(d.t==='inv'&&GAMES[d.g]){if(match&&!match.over)return;const b=panel('دعوت به بازی');const v=STAKES.includes(d.s)?d.s:0;note(b,p.name+' تو را به «'+GAMES[d.g]+'» دعوت کرد.');note(b,v?'شرطی: '+fa(v)+' سکه':'سرگرمی');btn(b,'قبول',()=>{if(st.coins<v)return say('سکه کافی نیست');net({t:'acc',to:d.from,g:d.g,s:v});close_();startGame(d.g,d.from,false,v)},'w');return}
if(d.t==='acc'&&GAMES[d.g]){const v=STAKES.includes(d.s)?d.s:0;if(st.coins<v){net({t:'quit',to:d.from});return say('سکه کافی نیست')}close_();startGame(d.g,d.from,true,v);return}
const m=match;if(!m||m.peer!==d.from)return;
if(d.t==='quit'){if(!m.over)finish(m,'win');close_();say('حریف از بازی بیرون رفت');return}
if(d.t==='ready'){m.opReady=true;redraw(m);return}
if(d.t==='res'){m.shots[d.i]=d.hit?2:1;if(Number.isInteger(d.i)&&d.i>=0&&d.i<36)moveHand(true,pegPos(d.i,1,m),()=>putPeg(d.i,1,d.hit,m));if(d.lost)finish(m,'win');redraw(m);return}
if(d.t==='mv'&&Number.isInteger(d.i)){if(m.g==='ttt'&&!m.turn&&d.i>=0&&d.i<9)tttMove(m,d.i,m.op);
if(m.g==='rps'&&d.i>=0&&d.i<3){m.theirs=d.i;rpsCheck(m)}
if(m.g==='ship'&&!m.turn&&d.i>=0&&d.i<36){const r=incoming(m,d.i);moveHand(false,pegPos(d.i,0,m),()=>putPeg(d.i,0,r.hit,m));net({t:'res',to:d.from,i:d.i,hit:r.hit,lost:r.lost});m.turn=true;if(r.lost)finish(m,'lose');redraw(m)}}}
function showRoom(){const b=panel('اتاق تو');note(b,'این کد را برای دوستت بفرست:');b.append(el('div',online.code,'code'));
btn(b,'کپی کد',()=>navigator.clipboard?.writeText(online.code).then(()=>say('کپی شد'),()=>{}));note(b,'دوستان در اتاق: '+fa(online.peers.size));btn(b,'خروج از اتاق',()=>{leave();close_()},'x')}
function openOnline(){if(online)return showRoom();const b=panel('بازی آنلاین');
if(!SERVER)return note(b,'اتاق آنلاین فقط در نسخه‌ی روی سرور (Cloudflare) کار می‌کند.');
note(b,'اسم تو: '+st.name+' (برای تغییر برو ثبت احوال)');const keep=()=>save();
const info=el('p','');btn(b,'ساختن اتاق',()=>{keep();createRoom(info)},'w');
const code=el('input');code.placeholder='کد اتاق';code.maxLength=5;code.dir='ltr';b.append(code);
btn(b,'ورود با کد',()=>{keep();const c=code.value.trim().toUpperCase();if(!/^[A-Z0-9]{5}$/.test(c)){info.textContent='کد اتاق ۵ حرف و عدد است.';return}connect(c,info)},'w');b.append(info)}
function openChat(){const b=panel('گفتگو و شکلک');
const send=t=>{net({t:'say',text:t});say(st.name+': '+t);close_()};
for(const t of['سلام! 👋','بیا اینجا','دنبالم بیا','بریم بازی کنیم','آفرین! 👏','ممنون ❤️','😂','خداحافظ'])btn(b,t,()=>send(t));
btn(b,'هورا 🎉',()=>{if(!mode){mode='cheer';mt=now}send('هورااا! 🎉')});
const i=el('input');i.placeholder='پیام کوتاه';i.maxLength=60;b.append(i);btn(b,'ارسال',()=>{const t=i.value.trim();if(t)send(t)},'w')}
