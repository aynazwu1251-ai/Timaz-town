run(5);st.coins=5000;st.furn={sofa:1,tv:1,bath:1,piano:1,tap:1,fire:1,stove:1};st.bag={apple:2,cup:1};showHomes();
const T3=(n,c)=>{if(!c)throw Error('t3 '+n)};
ws={readyState:1,room:'ABCDE',sent:[],send(s){this.sent.push(JSON.parse(s))},close(){}};
receive({t:'welcome',id:'me',slot:1,peers:[{id:'f',slot:0}]});close_();
T3('house',myN()===1&&Math.abs(st.x-13)<3);T3('mine shows',myHomes[1].f.sofa.visible&&myHomes[1].f.bath.visible);T3('bag',st.bag.apple===2);
receive({t:'pos',from:'f',x:st.x+1,z:st.z,r:0,y:0,m:'',n:'رضا',c:1,k:0,gw:'',ph:1,ht:1,hn:0,f:{sofa:1}});
T3('friend house',myHomes[0].f.sofa.visible&&!myHomes[0].f.bath.visible&&myHomes[1].f.bath.visible);run(20);
mode='';T3('acts',friendActs().length===2);friendActs()[0][1]();run(60);friendActs()[1]&&0;
receive({t:'say',from:'f',text:'سلام'});T3('log',st.chat.length>0);run(10);
cooking=null;receive({t:'hit',from:'f',to:'me',k:'push'});T3('fall',mode==='fall');run(200);T3('up',mode==='');
receive({t:'hit',from:'f',to:'me',k:'slap'});run(60);
/* slot collision: the later one moves next door */
receive({t:'leave',id:'f'});receive({t:'join',id:'g',slot:0});receive({t:'pos',from:'g',x:0,z:0,r:0,y:0,m:'',n:'گ',c:1,k:0,hn:1,f:{}});T3('moved',myN()===0);
leave();T3('solo',myN()===0&&myHomes[0].f.sofa.visible);
openOrder();cart={soda:2,d0:1};openOrder();close_();openTap();close_();openBin();close_();openWheel();run(400);close_();
st.chargers={basic:1};st.batt=40;dockPhone();T3('dock',st.docked);dockPhone();T3('undock',!st.docked);
st.bet=null;betAmt=60;for(const k of['bet','betOE','betBomb','betRPS','betCoin'])APPS[k]($('panel'));T3('left',betLeft()===100&&betStake()===60);
st.hat=false;buyHat();T3('hat',st.hatOn);st.warm=50;run(100);openRestaurant();close_();st.bag.coffee=1;mode='';eat('coffee');run(300);
for(const k of Object.keys(st.furn)){}
st.x=myHomes[0].x+2.2;st.z=myHomes[0].z-4.6;mode='';run(3);
hunt={i:0,shared:false,at:now};run(5);hunt=null;run(2);
st.opened[0]=Date.now()-130000;tick();T3('chest gone',chests[0].gone&&chests[0].col[0]===9999);st.opened[0]=Date.now()-3600000;tick();T3('chest back',!chests[0].gone&&chests[0].col[0]===chests[0].x);
st.furn={roof:1,wall:1,win:1};showHomes();st.x=myHomes[0].x;st.z=myHomes[0].z;mode='';for(const c of[0,1.5,3,4.5]){st.cam=c;run(3)}
leave();mode='';for(let i=0;i<60;i++){st.energy=100;openFishing();fsh.phase='bite';pull_();close_()}T3('album',Object.keys(st.album).length>3);openAlbum();close_();mode='';st.x=STOPS[0][1];st.z=STOPS[0][2];T3('busact',action()[0].includes('اتوبوس'));openBus();takeBus(2);run(120);T3('bus',mode===''&&Math.abs(st.x-STOPS[2][1])<1);st.x=bells[0].x;st.z=bells[0].z;const ba=action();T3('bell',ba&&ba[0].includes('زنگ'));ba[1]();openFun();close_();
mode='';st.x=57;st.z=56;const bb=action();T3('boatact',bb&&bb[0].includes('قایق'));bb[1]();joy.x=1;run(40);joy.x=0;T3('row',mode==='boat'&&Math.hypot(st.x-58,st.z-56)<8);action()[1]();run(300);T3('boatfish',mode==='boat');leaveBoat();
APPS.cam($('panel'));APPS.home($('panel'));close_();openCoCook();co={peer:'x',host:true,i:0,miss:0};for(let i=0;i<6;i++){if(co)coStep(true)}close_();openFun();close_();
ws={readyState:1,room:'ABCDE',send(){},close(){}};receive({t:'welcome',id:'me',slot:0,peers:[{id:'f',slot:1}]});close_();receive({t:'pos',from:'f',x:58,z:56,r:0,y:0,m:'boat',n:'رضا',c:1,k:0,hn:1,f:{}});run(3);mode='';st.x=57;st.z=56;action()[1]();run(5);T3('ride2',mode==='boatride');receive({t:'cook',from:'f',a:'inv'});close_();leave();run(3);T3('left boat',mode==='');
mode='';st.coins=5000;st.x=myHomes[0].x;st.z=myHomes[0].z;startBday();mode='';st.z=myHomes[0].z+1;T3('blow',action()[0].includes('فوت'));action()[1]();run(60);openCamp();st.tent=true;st.x=0;st.z=80;mode='';openCamp();st.camp={x:0,z:80};showTent();st.z=82;st.bag.fish=2;run(5);T3('camp',!!action());grill();close_();nap();mode='';openMedals();close_();run(100);T3('medal',st.medals.rich===1);openFun();close_();
console.log('t3 ok');
