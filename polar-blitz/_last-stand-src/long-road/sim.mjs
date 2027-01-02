// Game rules for Long Road. Deterministic given `rnd`, renderer free, ticked at 60 Hz.
import {clamp,lerp,smooth,wrap} from './world.mjs'
const {hypot,abs,min,max,sin,cos,PI,floor,sqrt,sign}=Math
const d2=(a,b)=>hypot(a.x-b.x,a.z-b.z)

export const GUNS=[
 {id:'vektor',name:'Vektor 32',kind:0,mag:32,spare:192,rate:.098,dmg:31,v:640,spread:.0085,aimSpread:.0016,zoom:1.6,load:2.1,kick:.0085,auto:true},
 {id:'lynx',name:'Lynx 6',kind:1,mag:6,spare:42,rate:1.15,dmg:98,v:660,spread:.03,aimSpread:0,zoom:6,load:2.9,kick:.03,pierce:1},
 {id:'hammer',name:'Hammer',kind:5,mag:1,spare:1,rate:.6,dmg:560,v:92,spread:.012,aimSpread:.001,zoom:2,load:3.2,kick:.05,rocket:true},
]
export const TOOLS={
 mine:{name:'AT mine',use:'Lay it on the road. Any vehicle sets it off.',start:5},
 c4:{name:'C4',use:'Sticks anywhere. Press X to detonate.',start:3},
 claymore:{name:'Claymore',use:'Faces away from you. Trips on troops.',start:2},
}
export const UPGRADES=[
 {id:'mine',name:'Mine crate',text:'+2 AT mines every operation',cost:3,max:3},
 {id:'c4',name:'Demolition bag',text:'+2 C4 every operation',cost:3,max:3},
 {id:'claymore',name:'Trip kit',text:'+2 claymores every operation',cost:2,max:2},
 {id:'hush',name:'Suppressors',text:'Shots are much harder to trace',cost:4,max:1},
 {id:'thermal',name:'Thermal scope',text:'T switches the Lynx to heat vision',cost:4,max:1},
 {id:'bomb',name:'Drone payload',text:'+2 drone bombs every operation',cost:3,max:2},
 {id:'cell',name:'Drone battery',text:'+50% flight time and range',cost:2,max:2},
 {id:'vest',name:'Plate carrier',text:'+40 health',cost:3,max:2},
 {id:'hammer',name:'Hammer launcher',text:'A rocket launcher with two rockets',cost:5,max:1},
 {id:'mate',name:'Fourth squadmate',text:'Biscuit joins with a machine gun',cost:6,max:1},
]
export const OPS=[
 {name:'First Light',sky:'day',brief:'A light supply run on a clear morning. Learn the road, pick your ground and hit them hard.',convoy:['scout','truck','truck','troop'],wait:150},
 {name:'Timber',sky:'dusk',brief:'They added a fuel tanker. One good shot and it takes its neighbours with it.',convoy:['scout','truck','tanker','truck','troop'],wait:135,qrf:75},
 {name:'Whiteout',sky:'storm',brief:'A blizzard hides you, and hides them. Get close. Your drone sees heat through the snow.',convoy:['scout','truck','truck','troop','truck'],wait:135,qrf:70},
 {name:'Night Haul',sky:'night',brief:'Lights out. An armoured carrier leads, and a gunship is on call. Mines and C4 stop armour. Rifles do not.',convoy:['apc','truck','truck','tanker','truck','troop'],wait:140,qrf:60,heli:true},
 {name:'The Long Road',sky:'sunset',brief:'Everything they have left, in one column. Stop it and the fortress starves.',convoy:['scout','apc','truck','truck','tanker','truck','troop','truck','truck'],wait:160,qrf:55,heli:true},
]
export const LEVELS={
 easy:{name:'Relaxed',hurt:.42,skill:.62,see:.72,lives:3,hold:true},
 normal:{name:'Regular',hurt:.78,skill:1,see:1,lives:2,hold:true},
 hard:{name:'Veteran',hurt:1.15,skill:1.4,see:1.2,lives:1,hold:false},
}
// Dimensions are half width, height and half length.
export const KINDS={
 scout:{name:'Scout car',hp:300,w:1.15,h:2.1,l:2.4,soft:.16,crew:3,gun:'mg',top:1},
 truck:{name:'Supply truck',hp:230,w:1.3,h:3.1,l:3.9,soft:.3,crew:2,cargo:true,top:.93},
 tanker:{name:'Fuel tanker',hp:130,w:1.3,h:3,l:4.2,soft:.75,crew:2,fuel:true,top:.9},
 troop:{name:'Troop carrier',hp:280,w:1.3,h:2.9,l:3.9,soft:.28,crew:8,top:.95},
 apc:{name:'Armoured carrier',hp:820,w:1.6,h:2.5,l:3.4,soft:.012,crew:5,gun:'cannon',heavy:true,top:.9},
}
export function opFor(n){
 if(n<OPS.length)return {...OPS[n],n}
 const sky=['storm','night','day','sunset','dusk'][n%5],pool=['truck','tanker','truck','troop','truck','apc']
 const convoy=['scout','apc','truck','truck'];for(let i=0;i<min(9,n-1);i++)convoy.push(pool[(i*5+n)%6])
 return {n,name:'Long Night '+(n-OPS.length+1),sky,brief:'The fortress is desperate and the columns keep getting longer.',convoy,wait:130,qrf:50,heli:n%2===0}
}
const SIGHT={day:1,dusk:.9,sunset:.95,storm:.42,night:.55}
const MATES=[['Moose',0],['Pepper',1],['Juno',0],['Biscuit',0]]

// The column for a match between friends: four trucks with a gun car at each end of the lead pair.
export const DUEL=['scout','truck','truck','scout','truck','truck']
const MG={id:'mg',dmg:24,v:620,rate:.1,heat:.03},CANNON={id:'mg',dmg:70,v:620,rate:.42,heat:.1}
// `players` lists everyone in the room, `me` is the one at this screen. A `remote` sim only plays
// its own soldier and mirrors the rest from the host.
export function createSim(w,{op,level='easy',gear={},drop=w.drops[0],rnd=Math.random,players=null,me=0,remote=false,versus=false,limit=480}){
 const L=versus?{...LEVELS[level],lives:99}:LEVELS[level],gauss=()=>(rnd()+rnd()+rnd()-1.5)*.82
 const sight=SIGHT[op.sky]
 const g={w,op,L,level,time:0,ev:[],vehicles:[],foes:[],mates:[],shots:[],traps:[],blocks:[],slides:[],fires:[],frags:[],rides:[],marks:[],
  eta:op.wait,launched:false,contact:0,sprung:false,over:null,calm:0,seen:0,know:new Map(),qrf:null,heli:null,finish:0,timeScale:1,lost:0,versus,remote,limit,out:[],push:0,ready:{},
  stat:{kills:0,heads:0,long:0,traps:0,shots:0,hits:0,destroyed:0,stolen:0,delivered:0,quiet:false,firstHalt:0,vehicles:0}}
 const say=(k,o={})=>{g.ev.push({k,...o})}
 const put=(x,z)=>({x,z,y:w.ground(x,z)})
 const maxHp=100+40*(gear.vest||0)
 const roster=players||[{team:1,drop}]
 function person(o,pid){
  const esc=o.team<0,at=esc?w.along(24+pid*3,5.5):o.drop||drop,cell=gear.cell||0
  const near=roster.slice(0,pid).filter(q=>q.team>0&&o.team>0&&(q.drop||drop)===(o.drop||drop)).length*6
  return {player:true,pid,id:'p'+pid,name:o.name||'You',team:o.team,drop:o.drop||drop,...put(at.x-cos(at.yaw||0)*near,at.z-sin(at.yaw||0)*near),yaw:at.yaw||0,pitch:0,vy:0,vx:0,vz:0,hp:maxHp,maxHp,stance:0,eye:1.68,walk:0,gun:0,tool:'',aim:0,breath:1,
   ammo:GUNS.map(q=>({mag:q.mag,spare:q.spare})),cool:0,load:0,frags:3,ride:null,seat:'',lives:L.lives,hurt:-9,shot:0,place:0,swap:0,heat:0,st:{kills:0,deaths:0},warp:0,
   kit:esc?{mine:0,c4:2,claymore:3}:{mine:TOOLS.mine.start+2*(gear.mine||0),c4:TOOLS.c4.start+2*(gear.c4||0),claymore:TOOLS.claymore.start+2*(gear.claymore||0)},hammer:!!gear.hammer&&!esc,quiet:!!gear.hush,
   drone:{on:false,x:0,y:0,z:0,yaw:0,pitch:-.35,vx:0,vy:0,vz:0,hp:40,cell:1,bombs:esc?1:1+2*(gear.bomb||0),life:75*(1+.5*cell),range:650*(1+.5*cell),wreck:0,cool:0}}
 }
 g.players=roster.map(person)
 // `p` is whoever is being simulated right now. Outside `as` it is the player at this screen.
 let p=g.player=g.players[me]
 const as=(q,fn)=>{const o=p;p=q;try{return fn()}finally{p=o}}
 g.as=as;Object.defineProperty(g,'drone',{get:()=>g.player.drone})
 const personal=(k,o={})=>say(k,{to:p.pid,...o})
 const side=t=>g.players.filter(q=>q.team===t&&!q.away)
 const enemies=t=>t>0?[...g.foes,...side(-1)]:[...side(1),...g.mates]
 const raiders=side(1)
 for(const q of raiders)g.rides.push({type:'sled',i:g.rides.length,...(versus?put(q.x+cos(q.yaw)*2.6-sin(q.yaw)*1.2,q.z+sin(q.yaw)*2.6+cos(q.yaw)*1.2):put(q.x+2.6,q.z+1.5)),yaw:q.yaw,speed:0,pitch:0,roll:0,hp:120,w:.75,h:1.2,l:1.5})
 for(let i=0;i<(players?max(0,4-raiders.length):gear.mate?4:3);i++){
  const q=raiders[0]||{x:drop.x,z:drop.z,yaw:0},a=(q.yaw||0)+PI+(i-1)*.7
  g.mates.push(soldier(1,q.x+sin(a)*4.5,q.z-cos(a)*4.5,{name:MATES[i][0],role:MATES[i][1],hp:170,id:'m'+i,order:'follow',gunner:i===3,lead:raiders[0]||null}))
 }
 function soldier(team,x,z,o={}){
  return {team,x,z,y:w.ground(x,z),yaw:0,pitch:0,walk:0,hp:100,low:false,aim:false,state:'cover',think:rnd()*.3,burst:0,cool:0,supp:0,skill:lerp(.8,1.2,rnd()),shot:0,hit:0,fell:0,i:g.foes.length+g.mates.length,sightT:0,ammo:30,reload:0,...o}
 }

 // ------------------------------------------------------------------ convoy
 function seat(v,i){
  const K=KINDS[v.type]
  if(v.type==='troop'&&i>1){const n=i-2;return [(n%2?-1:1)*.72,1.32,-.2+floor(n/2)*1.05]}
  if(v.type==='scout'&&i===2)return [0,1.55,.45]
  if(v.type==='apc')return [(i%2?-.5:.5),.7,-1+i*.5]
  return [(i?.52:-.52),v.type==='scout'?.62:1.08,v.type==='scout'?-.25:-K.l+1.55]
 }
 const local=(v,x,y,z)=>{const c=cos(v.yaw),s=sin(v.yaw);return {x:v.x+x*c-z*s,y:v.y+y-z*sin(v.pitch||0),z:v.z+x*s+z*c}}
 function vehicle(type,s,dir=1,o={}){
  const K=KINDS[type],v={type,K,s,dir,lat:dir<0?-3.4:0,latGoal:dir<0?-3.4:0,speed:0,hp:K.hp,hpMax:K.hp,state:'drive',haltT:0,w:K.w,h:K.h,l:K.l,i:g.vehicles.length,pitch:0,roll:0,turret:0,cool:2,tyres:0,cargo:!!K.cargo,tag:0,crew:[],...o}
  pose(v);v.y=w.along(v.s).y
  for(let i=0;i<K.crew;i++){
   const f=soldier(-1,v.x,v.z,{v,seat:i,state:'ride',role:i===K.crew-1&&type==='troop'?1:0,id:'e'+g.foes.length});g.foes.push(f);v.crew.push(f)
  }
  g.vehicles.push(v);if(K.cargo)g.stat.vehicles++;return v
 }
 function pose(v,dt=1){
  const q=w.along(v.s,v.lat),e=2.6,a=w.along(v.s+e*v.dir,v.lat),b=w.along(v.s-e*v.dir,v.lat)
  v.x=q.x;v.z=q.z
  const hy=(c)=>abs(v.lat)<5?c.y+.02:w.height(c.x,c.z)
  const y=w.bridge.down&&abs(v.s-w.bridge.s)<w.bridge.half+2?w.height(v.x,v.z):hy(q)
  v.y=lerp(v.y??y,y,min(1,dt*9));v.pitch=Math.atan2(hy(a)-hy(b),2*e)
  const turn=(v.latGoal-v.lat)*.05*v.dir;v.yaw=q.yaw+(v.dir<0?PI:0)+clamp(turn,-.3,.3)
 }
 function launch(){
  if(g.launched)return
  g.launched=true;g.eta=0
  g.end=g.time+limit
  if(versus)for(const v of g.vehicles){if(v.state==='wait')v.state='drive'}else op.convoy.forEach((t,i)=>vehicle(t,-i*25-6))
  say('radio',{text:'Convoy is through the tunnel. '+op.convoy.length+' vehicles, heading north.',esc:'Roll out. Get those trucks to the fortress.'});say('horn')
 }
 const alive=v=>v.state!=='dead'&&v.state!=='gone'
 const crewOf=v=>v.crew.filter(f=>f.hp>0)
 const aboard=v=>v.crew.filter(f=>f.hp>0&&f.state==='ride')
 const enemyLeft=()=>g.foes.filter(f=>f.hp>0&&f.state!=='gone')

 function drive(v,dt){
  const K=v.K
  if(v.state==='drop'){
   v.vy=(v.vy||0)-9.8*dt;v.y+=v.vy*dt;v.pitch-=dt*.5;v.roll+=dt*.35
   if(v.y<=w.height(v.x,v.z)+.3){v.y=w.height(v.x,v.z);wreck(v)}
   return
  }
  if(!alive(v)||v.state==='stolen'||v.state==='wait')return
  const driver=v.crew.find(f=>f.seat===0&&f.hp>0&&f.state==='ride')
  if(!driver&&v.state==='drive'){
   v.lost=(v.lost||0)+dt;v.speed=max(0,v.speed-dt*5)
   if(!v.veer){v.veer=(rnd()<.5?-1:1)*(w.zoneAt(v.s)?.open?5:2.2);say('radio',{text:'Driver down! '+K.name+' is rolling to a stop.'})}
   v.latGoal=v.veer;if(v.speed<.1)halt(v,'driver')
  }
  if(v.shock&&g.time>v.shock){v.shock=0;if(!w.bridge.down||abs(v.s-w.bridge.s)>w.bridge.half)halt(v,'shock')}
  let goal=g.contact?16.5:versus?14:11;if(K.heavy)goal*=.86;if(v.tyres>1)goal*=.42;if(v.dir<0)goal=19
  // Follow the vehicle in front, and find a way around anything burning in the road.
  let gap=1e9,jam=true
  for(const o of g.vehicles){
   if(o===v||o.state==='stolen'&&!(o.side<0&&abs(o.lat)<5)||o.state==='gone'||o.dir!==v.dir&&alive(o)&&abs(o.lat-v.lat)>2)continue
   const a=(o.s-v.s)*v.dir
   if(a>0&&a<70&&alive(o)&&o.state!=='drop'&&abs(o.lat-v.lat)<3.2){
    // Squeeze past an abandoned truck once things have gone quiet.
    if(o.state==='halt'&&g.calm>20&&!crewOf(o).length){v.latGoal=o.lat>0?o.lat-4.8:o.lat+4.8;v.dodge=o.s;goal=min(goal,6);if(abs(v.lat-v.latGoal)<2||a>o.l+v.l+4)continue}
    const d=a-o.l-v.l-(g.contact?5:12)+(o.speed-2)*.3;if(d<gap){gap=d;jam=o.state!=='drive'}
   }
  }
  for(const b of g.blocks){
   const a=(b.s-v.s)*v.dir;if(a<-2||a>62||abs(b.lat-v.latGoal)>b.r+K.w+.3)continue
   const open=b.pass!==false&&(w.zoneAt(v.s)?.open||v.s<330)
   if(open&&a>7){
    const side=b.lat+(v.i%2?1:-1)*(b.r+K.w+1.6),other=b.lat-(v.i%2?1:-1)*(b.r+K.w+1.6)
    const ok=l=>abs(l)<15&&g.blocks.every(c=>c===b||abs(c.s-b.s)>14||abs(c.lat-l)>c.r+K.w+.2)
    if(ok(side)){v.latGoal=side;v.dodge=b.s;goal=min(goal,8);continue}
    if(ok(other)){v.latGoal=other;v.dodge=b.s;goal=min(goal,8);continue}
   }
   if(a-v.l-b.r-3<gap){gap=a-v.l-b.r-3;jam=true}
  }
  if(v.dodge&&(v.s-v.dodge)*v.dir>12){v.dodge=0;v.latGoal=v.dir<0?-3.4:0}
  if(w.bridge.down&&(w.bridge.s-v.s)*v.dir>0)gap=min(gap,abs(w.bridge.s-v.s)-w.bridge.half-v.l-7)
  if(v.dir<0&&v.target!=null)gap=min(gap,v.s-v.target)
  if(v.state==='drive'){
   const brake=sqrt(max(0,2*5.5*max(0,gap)));goal=min(goal,brake);if(gap<.6)goal=0
   v.speed+=clamp(goal-v.speed,-dt*8,dt*(K.heavy?2.3:3.1))
   if(gap<1.2&&v.speed<.6&&jam){v.haltT+=dt;if(v.haltT>.5)halt(v,'block')}else v.haltT=max(0,v.haltT-dt)
  }else v.speed=max(0,v.speed-dt*7)
  v.lat+=clamp(v.latGoal-v.lat,-dt*2.6,dt*2.6)*min(1,v.speed/5);v.s+=v.speed*v.dir*dt;pose(v,dt)
  if(v.state==='drive'&&v.dir>0&&v.s>=w.length-9)deliver(v)
  if(v.state==='halt'&&!v.dead){v.haltT+=dt}
  if(w.bridge.down&&abs(v.s-w.bridge.s)<w.bridge.half&&v.state!=='drop'){v.state='drop';v.vy=0}
 }
 function halt(v,why){
  if(v.state!=='drive')return
  v.state='halt';v.haltT=0;v.why=why;v.pushT=0
  if(!g.stat.firstHalt&&v.dir>0){g.stat.firstHalt=g.time;say('halt',{v})}
  const calm=!g.contact&&why==='block'
  if(calm&&g.time-(g.toldHalt??-99)>40&&(g.toldHalt=g.time))say('radio',{text:'Convoy has stopped at the roadblock. They have not seen you. Pick your moment.',esc:'Roadblock ahead. Watch the treeline.'})
  let n=0
  for(const f of v.crew)if(f.hp>0&&f.state==='ride'){
   // Without contact only guards step down to look at the obstacle.
   if(f.seat===0&&why!=='driver'&&alive(v))continue
   if(v.K.gun&&f.seat===(v.type==='scout'?2:1)&&alive(v))continue
   if(v.type==='troop'&&calm&&f.seat>4)continue
   dismount(f,v,.25+n++*.28)
  }
 }
 function dismount(f,v,delay=0){
  const side=f.seat%2?-1:1,q=local(v,side*(v.w+.9),0,-1.5+(f.seat%4)*1.2)
  f.state='jump';f.jump=delay;f.to=q;f.side=side;f.home=v
 }
 function deliver(v){
  v.state='gone';v.speed=0;v.far=1;for(const f of v.crew)if(f.state==='ride'){f.state='gone'}
  for(const q of g.players)if(q.ride===v)as(q,()=>{p.ride=null;p.seat='';regroup()})
  if(v.cargo){g.stat.delivered++;say('radio',{text:'A supply truck reached the fortress.',bad:true})}
 }
 function wreck(v,by){
  if(v.state==='dead'||v.state==='gone')return
  const stolen=v.state==='stolen';v.state='dead';v.speed=0;v.hp=0
  if(v.cargo&&!v.cashed){v.cashed=true;g.stat.destroyed++}
  for(const f of v.crew)if(f.hp>0&&(f.state==='ride'||f.state==='jump')){
   if(rnd()<(v.K.heavy?.45:.72)||v.K.fuel)kill(f,by);else{f.hp=max(20,f.hp*.5);dismount(f,v,.1)}
  }
  for(const q of g.players)if(q.ride===v){as(q,()=>leave(true));if(q.team<0)hurt(q,110,by,{x:v.x,z:v.z})}
  const r=w.toRoad(v.x,v.z)
  if(r.d<9&&!(stolen&&v.side>0))g.blocks.push({s:r.s,lat:r.lat,r:v.K.w+.5,kind:'wreck',v})
  g.fires.push({x:v.x,z:v.z,y:v.y+1,end:g.time+(v.K.fuel?90:70),big:v.K.fuel?1.7:1})
  say('wreck',{v});blast(v.x,v.y+1.2,v.z,v.K.fuel?15:5.5,v.K.fuel?330:90,{by,big:v.K.fuel?2.3:1.25,quiet:true})
  if(v.cargo)say('radio',{text:'Supply truck destroyed!',good:true});else if(v.K.fuel)say('radio',{text:'Tanker is gone. Look at it burn.',good:true,esc:'The tanker is gone.'})
 }

 // ------------------------------------------------------------------ damage
 function alarm(reason,src){
  g.calm=0
  if(!g.contact){
   g.contact=g.time||.01;g.stat.quiet=reason!=='seen'
   say('contact',{reason})
   if(op.qrf&&!g.qrf)g.qrf={at:g.time+op.qrf,src:w.toRoad(src?.x??p.x,src?.z??p.z).s}
  }
  // Crews behind an explosion brake hard and get out to fight. A few drivers try to run for it.
  if(reason==='blast')for(const v of g.vehicles)if(v.state==='drive'&&v.dir>0&&!v.shocked&&v.s>0&&!(g.push>g.time)){v.shocked=true;if(v.type==='troop'||rnd()<.6)v.shock=g.time+.35+rnd()*.9}
  g.sprung=true
 }
 function spotted(team,who,err=0){
  const key=team+':'+(who.id||'p'),o=g.know.get(key)||{};
  o.x=who.x+gauss()*err;o.z=who.z+gauss()*err;o.y=who.y;o.t=g.time;o.who=who;g.know.set(key,o)
 }
 function kill(f,by,o={}){
  if(f.state==='dead')return
  const riding=f.state==='ride',v=f.v
  f.hp=0;f.fell=g.time
  if(f.team>0){
   if(f.player)return
   f.state='down';f.bleed=50;say('down',{f});say('radio',{text:f.name+' is down! Get to them and hold E.',bad:true,esc:null})
   if(by?.player){by.st.kills++;say('kill',{to:by.pid,f,d:d2(f,by),head:o.head,trap:o.trap})}return
  }
  f.state='dead'
  if(riding&&v&&v.state!=='dead')f.slump=true
  const mine=by?.player;if(mine){by.st.kills++;g.stat.kills++;if(o.head)g.stat.heads++;if(o.trap)g.stat.traps++
   const d=d2(f,by);if(o.shot)g.stat.long=max(g.stat.long,d)
   say('kill',{to:by.pid,f,d,head:o.head,trap:o.trap,veh:o.veh})}
  else if(by)say('assist',{f,by})
 }
 function hurt(t,n,by,o={}){
  if(t.hp<=0)return
  // A mirrored world only reports what its own soldier did to itself.
  if(remote){if(t===g.player)g.out.push(['ouch',n]);return}
  if(versus&&!g.launched)return
  if(t.player){
   if(g.over||t.safe>g.time)return
   n*=by?.player?.75:versus?.6:L.hurt;t.hp-=n;t.hurt=g.time;say('hurt',{to:t.pid,n,x:o.x??by?.x,z:o.z??by?.z})
   if(t.hp<=0){
    t.hp=0;t.lives--;t.st.deaths++;t.dead=g.time;as(t,()=>leave(true));t.drone.on=false;say('died',{to:t.pid,left:t.lives,by:by?.player?by.name:''})
    if(by?.player&&by!==t){if(by.team!==t.team)by.st.kills++;say('kill',{to:by.pid,f:{x:t.x,z:t.z},d:d2(t,by),head:o.head,man:t.name})}
    if(g.players.length>1)say('score',{a:by?.player&&by!==t?by.name:'',b:t.name,team:t.team})
   }
   return
  }
  if(t.team>0)n*=.3+.45*L.hurt
  t.hp-=n;t.hit=.28;t.supp=min(3,t.supp+1)
  if(t.hp<=0)kill(t,by,o)
 }
 function harm(v,n,by,o={}){
  if(!alive(v)||remote||versus&&!g.launched)return
  v.hp-=n;if(o.mobility&&!v.K.heavy)v.tyres=3
  if(v.hp<=0)wreck(v,by);else if(o.stop)halt(v,'hit')
 }
 function blast(x,y,z,r,dmg,o={}){
  say('blast',{x,y,z,size:o.big||r/6});const by=o.by;if(remote)return
  const reach=(t,h)=>{const d=hypot(t.x-x,t.y+h-y,t.z-z);return d<r?1-.75*d/r:0}
  for(const t of [...g.foes,...g.mates,...g.players]){
   if(t.hp<=0||t.away||t.state==='ride'||t.state==='gone'||t.player&&t.ride)continue
   let f=reach(t,.9);if(!f)continue
   if(t.team===by?.team)f*=.45
   if(w.cast(x,y+.5,z,(t.x-x)/r,(t.y+1-y-.5)/r,(t.z-z)/r,r*.98).kind==='box')f*=.3
   hurt(t,dmg*f*.9,by,{...o,x,z,trap:o.trap})
  }
  for(const v of g.vehicles){
   if(!alive(v)||o.skip===v)continue
   const q=nearBox(v,x,z),d=hypot(q,max(0,y-v.y-v.h));if(d<r)harm(v,dmg*(1-.7*d/r),by,{stop:dmg>200&&d<3})
  }
  for(const s of g.rides)if(s.hp>0&&d2(s,{x,z})<r*.7){s.hp-=dmg*.5;if(s.hp<=0){s.dead=true;for(const q of g.players)if(q.ride===s)as(q,()=>leave(true))}}
  for(const b of w.barrels)if(!b.gone&&hypot(b.x-x,b.z-z)<r)pop(b,by)
  if(!o.quiet||o.big>2){
   for(const c of w.cornices)if(!c.down&&hypot(c.x-x,c.z-z)<r+9)avalanche(c,by)
   if(o.power){
    if(by?.team<0)for(const b of g.blocks){const q=w.along(b.s,b.lat);if(!b.cleared&&hypot(q.x-x,q.z-z)<b.r+6){b.cleared=true;say('cleared',{b});say('radio',{text:'They blew the roadblock clear!',bad:true,esc:'The road is clear!'})}}
    if(!versus&&!w.bridge.down&&hypot(w.bridge.x-x,w.bridge.z-z)<w.bridge.half&&w.toRoad(x,z).d<7&&abs(y-w.bridge.y)<5)fallBridge()
    let n=0
    for(const t of w.nearby('tree',x,z,4.6).sort((a,b)=>hypot(a.x-x,a.z-z)-hypot(b.x-x,b.z-z)))if(!t.pole&&n++<2)fell(t,x,z)
   }
  }
  if(!o.silent){for(const f of g.foes)if(f.hp>0&&hypot(f.x-x,f.z-z)<r*3)f.supp=min(3,f.supp+1.4)}
 }
 function nearBox(v,x,z){const c=cos(v.yaw),s=sin(v.yaw),dx=x-v.x,dz=z-v.z;return hypot(max(0,abs(dx*c+dz*s)-v.w),max(0,abs(-dx*s+dz*c)-v.l))}
 function pop(b,by){if(b.gone||remote)return;b.gone=true;say('pop',{i:w.barrels.indexOf(b)});g.fires.push({x:b.x,z:b.z,y:b.y+.5,end:g.time+80,big:1.3});blast(b.x,b.y+1,b.z,11,240,{by,big:1.9})}
 function fell(t,x,z){
  const r=w.toRoad(t.x,t.z);t.down=true
  // A charge beside the road drops the trunk across it. Elsewhere it falls away from the blast.
  let yaw=Math.atan2(t.x-x,-(t.z-z))
  const reach=r.d<min(15,t.h+2.5)
  if(reach){const q=w.along(r.s);yaw=Math.atan2(q.x-t.x,-(q.z-t.z));g.blocks.push({s:r.s,lat:0,r:5,kind:'log',pass:false,at:g.time+1.1,tree:t})}
  say('fell',{t,yaw,road:reach})
  if(reach)say('radio',{text:'Timber! The road is blocked.',good:true,esc:'They dropped a tree across the road! C4 will clear it.'})
 }
 function fallBridge(){
  w.bridge.down=true;say('bridge',{x:w.bridge.x,y:w.bridge.y,z:w.bridge.z});say('radio',{text:"Widow's Bridge is down!",good:true})
  for(const v of g.vehicles)if(v.state!=='gone'&&abs(v.s-w.bridge.s)<w.bridge.half+2&&v.state!=='stolen'){if(v.state==='dead')v.y=w.height(v.x,v.z);else{v.state='drop';v.vy=0}}
 }
 function avalanche(c,by){
  c.down=true;g.slides.push({c,by,t:0,done:false});say('slide',{c});say('radio',{text:'Avalanche! Clear the road!',good:true,esc:'Avalanche! Get clear!'})
 }

 // ------------------------------------------------------------------ bullets
 function fire(o,x,y,z,dx,dy,dz,q){
  const s={lag:o.lag||0,x,y,z,ox:x,oz:z,vx:dx*q.v,vy:dy*q.v,vz:dz*q.v,t:0,by:o,team:o.team,dmg:q.dmg,rocket:q.rocket,gun:q.id,pierce:q.pierce||0,drop:q.drop??9.81,near:0,cam:q.cam}
  g.shots.push(s);return s
 }
 const ball=(s,l,x,y,z,r)=>{const px=x-s.x,py=y-s.y,pz=z-s.z,t=clamp((px*s.dx+py*s.dy+pz*s.dz),0,l),e=hypot(px-s.dx*t,py-s.dy*t,pz-s.dz*t);return e<r?max(0,t-sqrt(r*r-e*e)):-1}
 const inside=t=>t.state==='ride'?t.v:t.player&&t.ride?.K?t.ride:null,gunSeat=v=>v.type==='scout'?2:1
 function body(s,l,t){
  const car=inside(t)
  if(car){
   if(car.K.heavy&&!(t.player&&t.seat==='gun'))return null
   const [a,b,c]=seat(car,t.player?t.seat==='gun'?gunSeat(car):t.seat==='drive'?0:1:t.seat),q=local(car,a,b+(t.player&&t.seat==='gun'?.55:0),c),h=ball(s,l,q.x,q.y+.62,q.z,.21),k=ball(s,l,q.x,q.y+.2,q.z,.33)
   if(h>=0)return {t:h,head:true};return k>=0?{t:k,thin:.75}:null
  }
  const tall=t.player?t.eye+.1:t.down||t.state==='down'?.5:t.prone?.55:t.low?1.15:1.78
  const h=ball(s,l,t.x,t.y+tall-.13,t.z,t.player?.15:.185);if(h>=0)return {t:h,head:true}
  for(const k of [.72,.45,.18]){const b=ball(s,l,t.x,t.y+tall*k,t.z,.3);if(b>=0)return {t:b,leg:k<.2}}
  return null
 }
 // Judge a friend's shot against what they saw: put everyone back where they were `lag` seconds ago.
 const trail=[]
 function remember(){trail.push({t:g.time,at:[...g.vehicles,...g.foes,...g.mates,...g.players,...(g.heli?[g.heli]:[])].map(e=>[e,e.x,e.y,e.z,e.yaw])});while(trail[0].t<g.time-.6)trail.shift()}
 function rewind(lag){
  const t=g.time-lag,i=trail.findIndex(k=>k.t>=t);if(i<0)return null
  const now=trail[i].at.map(([e])=>[e,e.x,e.y,e.z,e.yaw]),put=l=>{for(const [e,x,y,z,a] of l){e.x=x;e.y=y;e.z=z;e.yaw=a}}
  put(trail[i].at);return()=>put(now)
 }
 function bullet(s,dt){
  s.t+=dt;if(s.t>(s.rocket?7:2.6))return false
  s.vy-=s.drop*dt*(s.rocket?.35:1)
  const v=hypot(s.vx,s.vy,s.vz),l=v*dt;s.dx=s.vx/v;s.dy=s.vy/v;s.dz=s.vz/v
  const back=s.lag?rewind(s.lag):null;let hit=null,at=l
  const c=w.cast(s.x,s.y,s.z,s.dx,s.dy,s.dz,l);if(c.kind){at=c.t;hit={kind:c.kind,obj:c.obj}}
  for(const b of w.barrels){if(b.gone)continue;const t=ball(s,at,b.x,b.y+.75,b.z,.55);if(t>=0&&t<at){at=t;hit={kind:'barrel',b}}}
  for(const o of g.vehicles){
   if(o.state==='gone'||abs(o.x-s.x)>l+6||abs(o.z-s.z)>l+6)continue
   const box={x:o.x,z:o.z,c:cos(o.yaw),s:sin(o.yaw),w:o.w,d:o.l,y0:o.y+.35,y1:o.y+o.h*.94}
   const t=w.slab(box,s.x,s.y,s.z,s.dx,s.dy,s.dz,at);if(t>=0&&t<at&&!(s.by.v===o&&s.t<.1)&&s.by.ride!==o){at=t;hit={kind:'vehicle',v:o}}
  }
  const list=enemies(s.team)
  for(const t of list){
   if(t.hp<=0||t.state==='gone'||t.player&&g.over||abs(t.x-s.x)>l+3||abs(t.z-s.z)>l+3)continue
   const car=inside(t),b=body(s,hit?.kind==='vehicle'&&car===hit.v?min(l,at+6):at,t);if(b&&(b.t<at||hit?.kind==='vehicle'&&car===hit.v)){at=b.t;hit={...b,kind:'body',t}}
   else if(!s.rocket){const m=ball(s,l,t.x,t.y+1.2,t.z,2.3);if(m>=0){if(t.player){if(!s.near){s.near=1;say('whizz',{to:t.pid,x:s.x,z:s.z})}}else t.supp=min(3,t.supp+.42)}}
  }
  if(s.team>0&&g.heli&&g.heli.hp>0){const h=g.heli,t=ball(s,at,h.x,h.y+2.4,h.z,3.6);if(t>=0){at=t;hit={kind:'heli'}}}
  if(back)back()
  for(const q of g.players)if(q.drone.on&&q.team!==s.team&&!remote){const d=q.drone,t=ball(s,at,d.x,d.y,d.z,s.by.player?.8:.55);if(t>=0){hitDrone(q,s.by.player?25:14);return false}}
  const x=s.x+s.dx*at,y=s.y+s.dy*at,z=s.z+s.dz*at
  s.x=x;s.y=y;s.z=z
  if(!hit)return true
  if(remote){say(hit.kind==='vehicle'||hit.kind==='heli'||hit.kind==='barrel'?'spark':hit.kind==='body'?'flesh':'puff',{x,y,z,wood:hit.kind==='tree',hard:hit.kind!=='ground'&&hit.kind!=='tree',s});return false}
  if(s.rocket){
   const dv=hit.v;if(dv)harm(dv,s.dmg,s.by,{stop:true});if(hit.kind==='heli')hitHeli(400,s.by)
   blast(x-s.dx*.4,y-s.dy*.4,z-s.dz*.4,7,190,{by:s.by,big:1.5,skip:dv,power:true});say('impact',{s});alarm('shot',s.by);return false
  }
  if(hit.kind==='body'){
   const far=max(.55,1-hypot(x-s.ox,z-s.oz)/1400)
   const n=s.dmg*far*(hit.head?2.7:hit.leg?.72:1)*(hit.thin||1)
   if(s.by.player)g.stat.hits++
   const was=hit.t.hp;hurt(hit.t,n,s.by,{head:hit.head,shot:true,veh:hit.t.state==='ride',x:s.ox,z:s.oz})
   say('flesh',{x,y,z,head:hit.head,pid:s.by.player?s.by.pid:-1,dead:was>0&&hit.t.hp<=0,s})
   if(s.pierce>0&&hit.t.hp<=0){s.pierce--;s.dmg*=.7;s.x+=s.dx*.6;s.y+=s.dy*.6;s.z+=s.dz*.6;return true}
  }else if(hit.kind==='vehicle'){
   const o=hit.v,low=y-o.y<.95
   if(alive(o)&&(s.team>0||o.side>0)){if(s.by.player)g.stat.hits++
    const tyre=low&&!o.K.heavy&&s.dmg>20;if(tyre){o.tyres++;if(o.tyres===2)say('radio',{text:o.K.name+' has blown tyres.'})}
    harm(o,s.dmg*o.K.soft*(o.K.fuel&&!low?2.1:1),s.by)
    if(s.by.player)say('ping',{to:s.by.pid,soft:o.K.soft})
   }
   say('spark',{x,y,z,s})
  }else if(hit.kind==='heli'){hitHeli(s.dmg,s.by);say('spark',{x,y,z,s})}
  else if(hit.kind==='barrel')pop(hit.b,s.by)
  else say('puff',{x,y,z,wood:hit.kind==='tree',hard:hit.kind!=='ground'&&hit.kind!=='tree',s})
  say('impact',{s});return false
 }
 function noise(who,loud){
  // Shots give the shooter away. Suppressors shrink the radius a lot.
  const other=who.team>0?-1:1;if(remote||other>0)return
  for(const f of g.foes)if(other<0&&f.hp>0&&d2(f,who)<loud){
   spotted(-1,who,d2(f,who)*(who.quiet?.16:.07)+2);if(!g.contact)alarm('shot',who);break
  }
 }

 // ------------------------------------------------------------------ soldiers
 const eyes=f=>({x:f.x,y:f.y+(f.player?f.eye:f.state==='ride'?seat(f.v,f.seat)[1]+.65:f.prone?.4:f.low?1.05:1.6),z:f.z})
 const foesOf=f=>enemies(f.team),leader=f=>f.lead&&!f.lead.away?f.lead:side(1)[0]||g.player
 const range=()=>260*sight
 function pickSpot(f,tx,tz,reach=24,cx=f.x,cz=f.z){
  // Choose something solid between us and the threat.
  const spots=[]
  for(const t of w.nearby('tree',cx,cz,reach))if(t.r>.3)spots.push({o:t,r:t.r+.55,q:.8})
  for(const t of w.nearby('rock',cx,cz,reach))if(t.r>.85)spots.push({o:t,r:t.r+.5,q:1.5})
  for(const t of w.nearby('box',cx,cz,reach))if(t.y1-f.y>1&&t.y0<f.y+.5&&t.kind!=='rail')spots.push({o:t,r:hypot(t.w,t.d)*.8+.6,q:1.3})
  for(const v of g.vehicles)if(v.state!=='gone'&&v.state!=='drop'&&v.speed<.4&&hypot(v.x-cx,v.z-cz)<reach)for(const e of [-.62,0,.62])spots.push({o:local(v,0,0,e*v.l),r:v.w+1,q:1.6,v})
  let best=null,top=-1e9
  for(const s of spots){
   const dx=s.o.x-tx,dz=s.o.z-tz,l=hypot(dx,dz)||1,x=s.o.x+dx/l*s.r,z=s.o.z+dz/l*s.r
   const crowd=(f.team>0?g.mates:g.foes).filter(e=>e!==f&&e.hp>0&&e.spot&&hypot(e.spot.x-x,e.spot.z-z)<1.5).length
   const score=s.q*9-hypot(x-f.x,z-f.z)*.55-abs(l-(f.role?130:62))*.05-crowd*14+rnd()*4
   if(score>top&&l>7){top=score;best={x,z}}
  }
  return best||{x:f.x+gauss()*6,z:f.z+gauss()*6}
 }
 function walkTo(f,x,z,speed,dt){
  const dx=x-f.x,dz=z-f.z,l=hypot(dx,dz);if(l<.35)return true
  const n=w.normal(f.x,f.z,1.2),up=-(dx*n[0]+dz*n[2])/l;speed*=clamp(1-up*.7,.45,1.1)
  const a=Math.atan2(dx,-dz)+(f.skirt||0),step=min(l,speed*dt),ox=f.x,oz=f.z
  f.x+=sin(a)*step;f.z-=cos(a)*step
  for(const v of g.vehicles)if(v.state!=='gone'&&abs(v.x-f.x)<6&&abs(v.z-f.z)<6)shove(f,v,.4)
  w.collide(f,.35);f.y=w.ground(f.x,f.z,f.y+.3)
  const went=hypot(f.x-ox,f.z-oz);f.walk+=went*1.55
  if(went<step*.45){f.stuck=(f.stuck||0)+dt;if(f.stuck>.35){f.skirt=(rnd()<.5?-1:1)*(1+rnd()*.5);f.skirtT=.9;f.stuck=0}}
  if(f.skirtT>0){f.skirtT-=dt;if(f.skirtT<=0)f.skirt=0}
  turn(f,Math.atan2(dx,-dz),dt*9);return false
 }
 function shove(f,v,r){
  const c=cos(v.yaw),s=sin(v.yaw),dx=f.x-v.x,dz=f.z-v.z;let a=dx*c+dz*s,b=-dx*s+dz*c
  const ea=v.w+r-abs(a),eb=v.l+r-abs(b);if(ea<=0||eb<=0||f.y>v.y+v.h-.4)return false
  if(ea<eb)a+=(a<0?-1:1)*ea;else b+=(b<0?-1:1)*eb
  f.x=v.x+a*c-b*s;f.z=v.z+a*s+b*c;return true
 }
 const turn=(f,yaw,k)=>{f.yaw=wrap(f.yaw+wrap(yaw-f.yaw)*min(1,k))}
 function choose(f){
  // Nearest visible opponent, preferring what we already track.
  let best=null,score=1e9
  for(const t of foesOf(f)){
   if(t.hp<=0||t.state==='gone'||t.state==='down'||t.player&&(g.over||t.safe>g.time))continue
   const d=d2(f,t),lim=(f.role?1.5:1)*range()*(t.player&&t.stance===2?.55:1);if(d>lim)continue
   const q=d+(t.player?-8:0)+(t===f.target?-25:0);if(q<score){const e=eyes(f);e.y+=f.low?.6:0;if(w.visible(e,eyes(t),4)){best=t;score=q}}
  }
  return best
 }
 function shootAt(f,t,dt,q){
  const e=eyes(f),m=eyes(t),d=hypot(m.x-e.x,m.y-e.y,m.z-e.z)
  turn(f,Math.atan2(m.x-e.x,-(m.z-e.z)),dt*10);f.pitch=Math.asin(clamp((m.y-e.y)/d,-1,1))
  if(f.cool>0||f.reload>0||f.hold)return
  if(f.ammo<=0){f.reload=2.4;f.ammo=f.gunner?80:30;return}
  const fl=f.t?0:0,tv=t.ride?t.ride:t.v&&t.state==='ride'?t.v:t
  const move=t.player&&!t.ride?hypot(t.vx,t.vz):tv.speed||0
  const learn=clamp(f.sightT/1.6,.2,1)
  const skill=f.team>0?.62:L.skill*f.skill
  let err=(.0085+.0026*move+.011*min(2,f.supp)+.02*(1-learn))/skill;if(f.role)err*=.42
  if(t.player)err*=t.stance===2?1.75:t.stance===1?1.25:1
  const travel=d/620,lead=tv.speed?[sin(tv.yaw)*tv.speed*travel*(tv.dir<0&&0?-1:1),-cos(tv.yaw)*tv.speed*travel]:[0,0]
  const dx=m.x+lead[0]-e.x,dy=m.y-.35-e.y+4.9*travel*travel,dz=m.z+lead[1]-e.z,l=hypot(dx,dy,dz)
  const ax=dx/l+gauss()*err,ay=dy/l+gauss()*err*.8,az=dz/l+gauss()*err
  const base=f.role?{id:'lynx',dmg:f.team>0?60:34,v:640}:{id:'vektor',dmg:f.team>0?15:12,v:620}
  fire(f,e.x+ax*.8,e.y-.1,e.z+az*.8,ax,ay,az,{...base,...q})
  say('shot',{x:e.x,y:e.y,z:e.z,dx:ax,dy:ay,dz:az,gun:f.role?1:0,foe:f.team<0,who:f});f.shot=.127;f.ammo--;f.fired=g.time
  f.burst--;f.cool=f.role?(f.team>0?3.2:1.9)+rnd():f.burst>0?(f.gunner?.085:.12):.7+rnd()*1.3;if(f.burst<=0)f.burst=f.gunner?12:3+floor(rnd()*4)
  noise(f,f.team>0?420:0)
 }
 function brain(f,dt){
  f.shot=max(0,f.shot-dt);f.hit=max(0,f.hit-dt);f.cool-=dt;f.supp=max(0,f.supp-dt*.55)
  if(f.reload>0)f.reload=max(0,f.reload-dt)
  if(f.state==='dead'||f.state==='gone')return
  if(f.state==='down'){
   f.bleed-=dt;if(f.bleed<=0&&!f.out){f.out=true;f.state='gone';say('radio',{text:f.name+' was evacuated. You will see them next time.',bad:true,esc:null})}
   return
  }
  if(f.state==='ride'){
   const v=f.v,[a,b,c]=seat(v,f.seat),q=local(v,a,b,c);f.x=q.x;f.y=q.y;f.z=q.z;f.yaw=v.yaw
   return
  }
  if(f.state==='jump'){
   f.jump-=dt;if(f.jump>0)return
   f.x=f.to.x;f.z=f.to.z;w.collide(f,.35);f.y=w.ground(f.x,f.z,f.v.y+1);f.state='cover';f.spot=null;f.born=g.time;return
  }
  f.think-=dt
  if(f.think<=0){
   f.think=.16+rnd()*.12
   f.target=f.team>0&&!free(f)?null:choose(f)
   if(f.target){f.sightT+=.22;spotted(f.team,f.target,0);if(versus&&f.team<0)f.target.mark=g.time+2;if(f.team<0&&!g.contact)alarm('seen',f.target)}else f.sightT=max(0,f.sightT-.3)
   plan(f)
  }
  const t=f.target,moving=f.spot&&hypot(f.spot.x-f.x,f.spot.z-f.z)>.6
  f.aim=!!t&&!moving;f.prone=false
  if(moving){
   f.low=false
   const run=f.team>0?(f.order==='follow'?min(8,3.4+d2(f,leader(f))*.22):6):g.contact?4.9*(f.rush||1):1.9
   if(walkTo(f,f.spot.x,f.spot.z,run,dt))f.spot={x:f.x,z:f.z}
   if(t&&d2(f,t)<95&&f.supp<1.4)shootAt(f,t,dt,{})
  }else{
   f.peek=(f.peek||0)-dt
   if(f.peek<=0){f.up=!f.up;f.peek=f.up?1.6+rnd()*2.2:f.team>0?.5+rnd()*.7:.8+rnd()*1.5}
   const pinned=f.supp>1.5
   f.low=f.team<0&&!g.contact?false:pinned||!f.up||f.team>0&&!t
   if(t&&!f.low)shootAt(f,t,dt,{})
   else if(!t){
    const k=lastSeen(f.team);if(k){turn(f,Math.atan2(k.x-f.x,-(k.z-f.z)),dt*4)
     // Blind suppressing fire at the last known position.
     if(f.team<0&&g.contact&&!pinned&&f.up&&g.time-k.t<7&&f.gunner!==false&&rnd()<dt*.7){const fake={x:k.x,y:k.y,z:k.z,hp:1,vx:0,vz:0,eye:1,player:false};f.sightT=0;shootAt(f,fake,dt,{})}
    }else if(f.team>0){const q=w.along(w.toRoad(f.x,f.z).s);turn(f,Math.atan2(q.x-f.x,-(q.z-f.z)),dt*3)}
   }
   if(f.team<0&&t&&f.fragT!==0){f.fragT=(f.fragT??(9+rnd()*14))-dt
    if(f.fragT<=0){f.fragT=0;const d=d2(f,t);if(d<36&&d>9)toss(f,t)}}
  }
 }
 function toss(f,t){
  const d=d2(f,t),T=clamp(d/15,.8,2.2),x=t.x+gauss()*3,z=t.z+gauss()*3
  g.frags.push({x:f.x,y:f.y+1.7,z:f.z,vx:(x-f.x)/T,vz:(z-f.z)/T,vy:(t.y-f.y-1.5)/T+4.9*T,t:T+1.6,by:f});say('toss',{f});if(t.player)say('grenade',{to:t.pid,x,z})
 }
 const free=()=>g.sprung
 function lastSeen(team){let b=null;for(const [k,o] of g.know)if(k.startsWith(team+':')&&o.who.hp>0&&(!b||o.t>b.t))b=o;return b}
 function plan(f){
  if(f.team>0){
   if(f.order==='follow'){
    const p=leader(f),i=g.mates.indexOf(f),a=p.yaw+PI+(i-1)*.75,x=p.x+sin(a)*(4+i),z=p.z-cos(a)*(4+i)
    if(d2(f,p)>150&&!w.visible(eyes(p),eyes(f))){const b=p.yaw+PI,q={x:p.x+sin(b)*22+gauss()*5,z:p.z-cos(b)*22+gauss()*5,y:0};q.y=w.ground(q.x,q.z);w.collide(q);f.x=q.x;f.z=q.z;f.y=q.y}
    if(!f.spot||hypot(f.spot.x-x,f.spot.z-z)>6)f.spot={x,z}
   }else if(f.order==='hold'&&f.post&&!f.spot)f.spot={x:f.post.x,z:f.post.z}
   return
  }
  const k=lastSeen(-1),home=f.home||f.v
  if(!g.contact||!k){
   // Unaware guards wander around the stopped vehicle.
   if(!f.spot||hypot(f.spot.x-f.x,f.spot.z-f.z)<.7&&rnd()<.05){const a=rnd()*6.28;f.spot=home?{x:home.x+cos(a)*(3+rnd()*5),z:home.z+sin(a)*(3+rnd()*5)}:null}
   return
  }
  if(f.state==='mount')return
  f.until=(f.until??0)
  if(!f.spot||g.time>f.until){
   const d=hypot(k.x-f.x,k.z-f.z),age=g.time-k.t
   f.until=g.time+6+rnd()*8;f.rush=.9+rnd()*.25
   if(!f.fresh){f.fresh=true;f.spot=pickSpot(f,k.x,k.z,16);return}
   const bold=f.seat%3===1||age>10
   if(bold&&!f.role&&d>20){
    // Fireteams work around the sides instead of walking straight in.
    const side=f.seat%2?1:-1,a=Math.atan2(f.x-k.x,f.z-k.z)+side*(.35+rnd()*.55),r=max(15,d*(age>10?.45:.66))
    const c={x:k.x+sin(a)*r,z:k.z+cos(a)*r};if(w.normal(c.x,c.z)[1]>.72){f.spot=pickSpot(f,k.x,k.z,15,c.x,c.z);if(rnd()<.35)say('flank',{f});return}
   }
   f.spot=pickSpot(f,k.x,k.z,f.role?30:18)
  }
 }
 // Vehicle weapons and lookout duty.
 function guns(v,dt){
  if(!alive(v)||v.state==='stolen'&&v.side>0||v.state==='drop'||v.state==='wait')return
  v.tag=max(0,v.tag-dt);v.look=(v.look||rnd()*.3)-dt
  const crew=aboard(v)
  if(v.look<=0){
   v.look=.25;v.aimAt=null
   if(crew.length){
    const e={x:v.x,y:v.y+v.h*.85,z:v.z}
    for(const t of enemies(-1)){
     if(t.hp<=0||t.state==='gone'||t.state==='down'||t.player&&(g.over||t.safe>g.time))continue
     const d=d2(v,t),off=abs(wrap(Math.atan2(t.x-v.x,-(t.z-v.z))-v.yaw)),stance=t.player?t.stance:t.low?1:0
     const lim=(g.contact?250:[150,92,42][t.ride?0:stance]*(t.ride?1.7:1)*(off<1.1?1:off<1.9?.62:.38)*L.see)*(t.player?1:.55)*(g.contact?sight:sqrt(sight))
     if(d>lim)continue
     const q=w.visible(e,eyes(t),4);if(!q)continue
     if(!g.contact){if(t.player){const n=(1-d/lim)*.5+.12;g.seen=min(1,g.seen+n*q*(w.toRoad(t.x,t.z).d<6?2:1));g.seenAt=g.time;if(g.seen>=1)alarm('seen',t)}}
     else{spotted(-1,t,1);if(versus)t.mark=g.time+2;if(!v.aimAt||t.player)v.aimAt=t}
    }
   }
  }
  const gunner=v.K.gun&&v.crew.find(f=>f.seat===(v.type==='scout'?2:1)&&f.hp>0&&f.state==='ride')
  if(!gunner||g.players.some(q=>q.ride===v&&q.seat==='gun'))return
  v.cool-=dt;const t=v.aimAt
  const want=t?wrap(Math.atan2(t.x-v.x,-(t.z-v.z))-v.yaw):0;v.turret=wrap(v.turret+clamp(wrap(want-v.turret),-dt*1.5,dt*1.5))
  if(!t||abs(wrap(want-v.turret))>.1||v.cool>0)return
  const cannon=v.K.gun==='cannon',y=v.y+(cannon?2.75:2.35),yaw=v.yaw+v.turret,x=v.x+sin(yaw)*(cannon?2.6:1.2),z=v.z-cos(yaw)*(cannon?2.6:1.2)
  const m=eyes(t),d=hypot(m.x-x,m.y-y,m.z-z),tr=d/600,err=(cannon?.011:.017)/L.skill*(t.player&&t.stance===2?1.5:1)
  const dx=(m.x-x)/d+gauss()*err,dy=(m.y-.4-y+4.9*tr*tr)/d+gauss()*err*.7,dz=(m.z-z)/d+gauss()*err
  fire(gunner,x,y,z,dx,dy,dz,{id:'mg',dmg:cannon?24:12,v:600});gunner.v=v
  say('shot',{x,y,z,dx,dy,dz,gun:cannon?7:9,foe:true})
  v.round=(v.round||0)+1;v.cool=cannon?(v.round%3?.24:1.9):(v.round%9?.11:1.7)
 }

 // ------------------------------------------------------------------ gunship
 function heli(dt){
  const h=g.heli;if(!h)return
  h.t+=dt
  if(h.hp<=0){
   if(h.done)return
   h.vy-=7*dt;h.y+=h.vy*dt;h.yaw+=dt*4.2;h.x+=sin(h.head)*9*dt;h.z-=cos(h.head)*9*dt
   if(h.y<w.height(h.x,h.z)+.6){h.done=true;h.y=w.height(h.x,h.z);g.fires.push({x:h.x,y:h.y+1,z:h.z,end:g.time+90,big:1.8});blast(h.x,h.y+1,h.z,12,200,{big:2.3})}
   return
  }
  const k=lastSeen(-1),c=k||w.along(g.qrf.src)
  const a=h.t*.17,tx=c.x+cos(a)*74,tz=c.z+sin(a)*74,l=hypot(tx-h.x,tz-h.z),sp=min(l>150?38:17,l)
  h.x+=(tx-h.x)/(l||1)*sp*dt;h.z+=(tz-h.z)/(l||1)*sp*dt
  h.y+=(w.height(h.x,h.z)+38-h.y)*dt*.8;h.head=Math.atan2(tx-h.x,-(tz-h.z));h.yaw+=wrap(h.head-h.yaw)*dt*1.6
  h.cool-=dt;h.look-=dt
  if(h.look<=0){h.look=.4;h.aim=null;for(const t of enemies(-1))if(t.hp>0&&t.state!=='down'&&t.state!=='gone'&&!(t.player&&t.safe>g.time)&&d2(h,t)<190*sqrt(sight)&&w.visible(h,eyes(t),3)){h.aim=t;spotted(-1,t,2);break}}
  if(h.aim&&h.cool<=0){
   const t=h.aim,m=eyes(t),d=hypot(m.x-h.x,m.y-h.y,m.z-h.z),e=.021/L.skill,dx=(m.x-h.x)/d+gauss()*e,dy=(m.y-h.y)/d+gauss()*e,dz=(m.z-h.z)/d+gauss()*e
   fire({team:-1,x:h.x,z:h.z},h.x,h.y+.4,h.z,dx,dy,dz,{id:'mg',dmg:12,v:560,drop:2});say('shot',{x:h.x,y:h.y,z:h.z,dx,dy,dz,gun:9,foe:true})
   h.round++;h.cool=h.round%14?.09:2.6
  }
 }
 function hitHeli(n,by){const h=g.heli;if(!h||h.hp<=0||remote)return;h.hp-=n;if(h.hp<=0){h.vy=1;if(by?.player){g.stat.kills+=2;by.st.kills+=2}say('radio',{text:'Gunship is going down!',good:true});say('kill',{to:by?.pid??0,f:{x:h.x,z:h.z},d:d2(h,by||p),heli:true})}}
 function hitDrone(q,n){const d=q.drone;d.hp-=n;say('dronehit',{to:q.pid});if(d.hp<=0){d.on=false;d.hp=0;d.wreck=45;say('blast',{x:d.x,y:d.y,z:d.z,size:.35});say('radio',{to:q.pid,text:'Drone lost. A spare is ready in 45 seconds.',bad:true})}}

 // ------------------------------------------------------------------ player
 const aimDir=(yaw=p.yaw,pitch=p.pitch)=>{const c=cos(pitch);return [sin(yaw)*c,sin(pitch),-cos(yaw)*c]}
 function reachPoint(len=6.5){
  const [dx,dy,dz]=aimDir(),y=p.y+p.eye,c=w.cast(p.x,y,p.z,dx,dy,dz,len);let t=c.t,v=null
  for(const o of g.vehicles)if(o.state!=='gone'){const k=w.slab({x:o.x,z:o.z,c:cos(o.yaw),s:sin(o.yaw),w:o.w,d:o.l,y0:o.y+.3,y1:o.y+o.h*.9},p.x,y,p.z,dx,dy,dz,t);if(k>=0&&k<t){t=k;v=o}}
  let x=p.x+dx*t,z=p.z+dz*t,gy=p.y+p.eye+dy*t
  if(!c.kind&&!v)gy=w.ground(x,z,p.y+1)
  return {x,y:gy,z,v,ok:!!c.kind||!!v||abs(gy-p.y)<2.4}
 }
 function enter(r){
  if(p.team<0&&r.K)return board(r)
  p.ride=r;p.seat='drive';r.speed=0;p.stance=0;p.aim=0;personal('mount',{r})
  if(r.cargo&&r.state!=='stolen'){r.side=1;r.state='stolen';r.steal=true;g.blocks=g.blocks.filter(b=>b.v!==r);say('radio',{text:versus?'You have a supply truck! Drive it to green smoke and it is out of the fight.':'You have a supply truck! Drive it to green smoke for double salvage.',good:true,esc:'They are stealing a supply truck! Stop it.'})}
 }
 function leave(force){
  const r=p.ride;if(!r)return;if(!force&&abs(r.speed)>7)return
  if(p.team<0&&r.K){if(p.seat==='drive')handBack(r);p.seat=''}
  p.seat='';p.ride=null;const q=local({...r,pitch:0},-(r.w+1),0,0);p.x=q.x;p.z=q.z;w.collide(p);p.y=w.ground(p.x,p.z,r.y+1.5);p.vx=p.vz=p.vy=0;if(!r.K||r.state==='stolen')r.speed=force?0:r.speed*.2;p.hp>0&&warp();personal('mount')
 }
 // The host moved this soldier, so their own screen has to follow.
 function warp(back){p.warp++;if(p.remote||back)say(back?'back':'warp',{to:p.pid,n:p.warp,x:p.x,y:p.y,z:p.z,yaw:p.yaw})}
 // Convoy players ride with the crew: at the wheel, on the gun or as a passenger.
 const held=(v,seat)=>g.players.some(q=>q!==p&&!q.away&&q.ride===v&&q.seat===seat)
 function board(v,seat){
  seat??=v.K.gun&&!held(v,'gun')?'gun':v.state==='halt'&&!held(v,'drive')?'drive':'pass'
  if(p.ride===v&&p.seat==='drive'&&seat!=='drive')handBack(v)
  p.ride=v;p.seat=seat;p.stance=0;p.aim=0;p.tool='';p.heat=0;if(seat==='gun')p.yaw=v.yaw+v.turret
  if(seat==='drive'&&v.state!=='wait'){v.state='stolen';v.side=-1;const f=v.crew.find(f=>f.hp>0&&f.seat===0&&f.state==='ride');if(f&&!v.crew.some(c=>c!==f&&c.seat===1&&c.hp>0&&c.state==='ride'))f.seat=1}
  personal('mount',{r:v})
 }
 function shift(){
  const v=p.ride;if(!v?.K||p.team>0)return
  const order=['drive',v.K.gun?'gun':'pass'],next=order.find(k=>k!==p.seat&&(k==='pass'||!held(v,k)));if(next)board(v,next)
 }
 // Crews take the wheel again when a player climbs down close to the road.
 function handBack(v){
  if(v.state!=='stolen')return
  const r=w.toRoad(v.x,v.z);v.s=r.s;v.lat=r.lat;if(abs(r.lat)>13||!crewOf(v).length)return
  v.latGoal=0;v.dir=1;v.state='halt';v.side=0;v.haltT=0;v.pushT=0;if(!v.crew.some(f=>f.hp>0&&f.seat===0)){const f=crewOf(v)[0];f.seat=0}
 }
 // Back into the fight: raiders ahead of the column, convoy players on its last vehicle.
 function regroup(){
  let q=null,v=null
  if(p.team<0){
   const list=g.vehicles.filter(v=>alive(v)&&v.state!=='drop'&&!(v.state==='stolen'&&v.side>0)).sort((a,b)=>a.s-b.s);v=list.find(v=>v.K.gun&&!held(v,'gun'))||list[0]
   q=v?local(v,-(v.w+1),0,0):w.along(24,6)
  }else{
   const m=g.mates.find(m=>m.hp>0&&m.state!=='gone'&&m.state!=='down')||g.players.find(q=>q!==p&&q.team===p.team&&q.hp>0&&!q.ride&&!q.away)
   if(m)q={x:m.x+1.5,z:m.z+1.5}
   else if(versus&&g.launched){
    const a=max(0,...g.vehicles.filter(v=>v.cargo&&alive(v)).map(v=>v.s)),c=w.along(clamp(a+170,60,w.length-60),(rnd()<.5?-1:1)*(60+rnd()*25));q=c
    const r=g.rides.find(r=>!g.players.some(q=>q.ride===r)&&(r.dead||hypot(r.x-c.x,r.z-c.z)>250));if(r){Object.assign(r,put(c.x+3,c.z+2),{hp:120,dead:false,speed:0,pitch:0,roll:0});w.collide(r,.9);r.y=w.ground(r.x,r.z)}
   }else q={x:p.drop.x,z:p.drop.z}
  }
  p.x=q.x;p.z=q.z;w.collide(p);p.y=w.ground(p.x,p.z);p.vx=p.vz=p.vy=0
  if(v&&v.state!=='halt'&&v.state!=='stolen'&&p.hp>0)board(v)
  warp(true)
 }
 const resupply=()=>{p.ammo.forEach((a,i)=>{a.spare=max(a.spare,GUNS[i].spare>>1);a.mag=GUNS[i].mag});p.load=0;if(versus){const k=p.team<0?{mine:0,c4:2,claymore:2}:{mine:3,c4:2,claymore:1};for(const i in k)p.kit[i]=max(p.kit[i],k[i]);p.frags=max(p.frags,2)}}
 g.resupply=resupply
 function gunner(inp,dt){
  const v=p.ride,[,b,c]=seat(v,gunSeat(v)),q=local(v,0,b+.35,c);p.x=q.x;p.y=q.y;p.z=q.z;p.eye=.95;p.vx=p.vz=p.vy=0;p.aim=0
  const want=wrap(p.yaw-v.yaw);v.turret=want;p.heat=max(0,p.heat-dt*.3);if(p.heat<=.02)p.jam=false
  if(!inp.fire||p.cool>0||p.jam||p.drone.on||v.state==='wait')return
  const k=v.K.gun==='cannon'?CANNON:MG,[dx,dy,dz]=aimDir(p.yaw+gauss()*.004,p.pitch+gauss()*.004);p.cool=k.rate;p.heat+=k.heat;if(p.heat>=1)p.jam=true
  p.kick=(p.kick||0)+.002;trigger(p.x+dx*1.5,p.y+p.eye+dy*1.5-.12,p.z+dz*1.5,dx,dy,dz,k,k===CANNON?7:9)
 }
 // One round out of this player's weapon. A mirrored world tells the host about it.
 function trigger(x,y,z,dx,dy,dz,q,kind){
  const quiet=p.quiet&&!q.rocket&&kind<7,s=fire(p,x,y,z,dx,dy,dz,q);p.st.shots=(p.st.shots||0)+1
  say('shot',{x,y,z,dx,dy,dz,gun:kind,pid:p.pid,quiet,v:q.v,s});if(remote)g.out.push(['shot',x,y,z,dx,dy,dz,kind]);else noise(p,quiet?95:620)
 }
 const KIT=[GUNS[0],GUNS[1],null,null,null,GUNS[2],null,CANNON,null,MG]
 g.heard=(a)=>{const [x,y,z,dx,dy,dz,kind]=a,q=KIT[kind];if(q&&p.hp>0&&!g.over&&hypot(x-p.x,z-p.z)<14){p.shot=.127;g.stat.shots++;trigger(x,y,z,dx,dy,dz,q,kind)}}
 function useTarget(){
  if(p.ride)return {k:'leave',text:p.ride.type==='sled'?'Get off':'Get out'}
  if(p.team<0)for(const v of g.vehicles)if(alive(v)&&v.state!=='drop'&&!(v.state==='stolen'&&v.side>0)&&v.speed<5&&nearBox(v,p.x,p.z)<2.6)return {k:'ride',r:v,text:v.K.gun&&!held(v,'gun')?'Man the gun':v.state==='halt'&&!held(v,'drive')?'Drive the '+v.K.name.toLowerCase():'Climb aboard'}
  const m=p.team>0&&g.mates.find(m=>m.state==='down'&&d2(m,p)<2.8);if(m)return {k:'revive',m,text:'Hold to revive '+m.name}
  for(const r of g.rides)if(!r.dead&&d2(r,p)<3.3&&!g.players.some(q=>q.ride===r))return {k:'ride',r,text:'Ride snowmobile'}
  if(p.team>0)for(const v of g.vehicles)if(v.cargo&&(v.state==='halt'||v.state==='stolen')&&!v.banked&&nearBox(v,p.x,p.z)<2.6){
   if(g.players.some(q=>q.ride===v))return {k:'none',text:'Someone is in the cab'}
   if(crewOf(v).some(f=>f.state==='ride'))return {k:'none',text:'Clear the cab first'}
   return {k:'ride',r:v,text:'Steal supply truck'}
  }
  for(const t of w.towers)if(hypot(t.foot.x-p.x,t.foot.z-p.z)<4&&p.y<t.y-4)return {k:'climb',t,text:'Climb '+t.name}
  for(const t of w.towers)if(hypot(t.x-p.x,t.z-p.z)<3.2&&p.y>t.y-1)return {k:'descend',t,text:'Climb down'}
  const c=g.traps.find(t=>!t.gone&&d2(t,p)<2.2&&abs(t.y-p.y)<2.5);if(c)return {k:'pick',c,text:(c.team===p.team?'Pick up ':'Disarm ')+TOOLS[c.kind].name}
  return null
 }
 function drivePlayer(r,inp,dt){
  const truck=r.type!=='sled',top=truck?{scout:22,apc:13}[r.type]||17:r.boost>0?33:26,acc=truck?5:11
  const k=inp.move[1];r.boost=inp.run?1:0
  const n=w.normal(r.x,r.z,truck?3:1.6),fx=sin(r.yaw),fz=-cos(r.yaw),slope=n[0]*fx+n[2]*fz
  const goal=k*top*(k<0?.35:1);r.speed+=clamp(goal-r.speed,-acc*1.5*dt,acc*dt)*(k?1:.55)+slope*9*dt
  if(!k)r.speed*=1-dt*.7
  r.yaw=wrap(r.yaw+inp.move[0]*dt*(truck?.85:1.75)*clamp(r.speed/7,-1,1));r.steer=lerp(r.steer||0,inp.move[0],min(1,dt*7))
  const nx=r.x+fx*r.speed*dt,nz=r.z+fz*r.speed*dt,q={x:nx,z:nz,y:r.y+.3}
  const bump=w.collide(q,truck?1.5:.75,1.5);let crash=bump
  for(const v of g.vehicles)if(v!==r&&v.state!=='gone'&&v.state!=='drop'){
   // A supply truck shoulders parked and burnt-out vehicles out of its lane.
   if(truck&&k&&(v.state==='halt'||v.state==='dead')&&shove({...q},v,1.5)){
    const a=w.toRoad(r.x,r.z),side=(v.lat-a.lat||1)<0?-1:1,yaw=v.yaw;v.lat+=side*3.4*dt;v.latGoal=v.lat;v.s+=(fx*sin(yaw)-fz*cos(yaw))*v.dir*sign(k)*2.2*dt;pose(v,dt);v.yaw=yaw
    for(const b of g.blocks)if(b.v===v){b.lat=v.lat;b.s=v.s}
    if(abs(r.speed)>7)say('crash',{x:q.x,y:r.y,z:q.z})
    r.speed=clamp(r.speed,-3.4,3.4);q.x=r.x+fx*r.speed*.7*dt;q.z=r.z+fz*r.speed*.7*dt;if(hypot(v.x-q.x,v.z-q.z)<v.w+2)shove(q,v,1);continue
   }
   if(shove(q,v,truck?1.5:.8))crash=true
  }
  if(crash){const lost=hypot(q.x-nx,q.z-nz)/max(.01,abs(r.speed)*dt);if(lost>.5&&abs(r.speed)>9){say('crash',{x:q.x,y:r.y,z:q.z});if(!truck)hurt(p,abs(r.speed)*.9,null,{x:nx,z:nz})}r.speed*=max(.1,1-lost*.8)}
  r.x=q.x;r.z=q.z
  const gy=w.ground(r.x,r.z,r.y+1.2);r.vy=(r.vy||0)-15*dt
  if(r.y+r.vy*dt<=gy){const climb=(gy-r.y)/dt;r.vy=clamp(climb,-20,truck?4:7)*.5;r.y=gy;r.air=0}else{r.y+=r.vy*dt;r.air=(r.air||0)+dt}
  const f=w.normal(r.x,r.z,truck?3:1.4),sk=min(1,dt*(r.air>.1?1:9));r.pitch=lerp(r.pitch||0,-(f[0]*fx+f[2]*fz),sk);r.roll=lerp(r.roll||0,f[0]*cos(r.yaw)+f[2]*sin(r.yaw)+inp.move[0]*(truck?-.03:.2)*min(1,abs(r.speed)/18),sk)
  for(const e of enemies(p.team))if(e.hp>0&&e.state!=='ride'&&e.state!=='gone'&&!e.ride&&abs(r.speed)>7&&nearBox(r,e.x,e.z)<.4){hurt(e,abs(r.speed)*9,p,{});say('thud')}
  p.x=r.x;p.y=r.y;p.z=r.z;p.vx=fx*r.speed;p.vz=fz*r.speed
  if(r.K&&p.team<0){const q=w.toRoad(r.x,r.z);r.s=q.s;r.lat=q.lat;if(q.s>=w.length-14&&q.d<12){deliver(r);return}}
  if(r.cargo&&p.team>0)for(const e of w.extracts)if(d2(e,r)<13&&!r.banked){r.banked=true;r.cashed=true;r.cargo=false;g.stat.stolen++;leave(true);r.state='gone';say('bank',{to:p.pid,e});say('radio',{text:versus?'Truck secured at '+e.name+'. That one is not getting through.':'Truck secured at '+e.name+'. Double salvage!',good:true,esc:'They got away with a supply truck.'})}
 }
 // Walk over the fallen for magazines. The snowmobile carries three full refills.
 function scavenge(){
  if(p.ride)return
  const [r,l]=p.ammo,[R,S]=GUNS,low=r.spare<R.spare||l.spare<S.spare
  if(low)for(const f of p.team>0?g.foes:g.mates)if(f.hp<=0&&!f.looted&&d2(f,p)<1.9&&abs(f.y-p.y)<2){
   f.looted=true;r.spare=min(R.spare,r.spare+R.mag);l.spare=min(S.spare,l.spare+3);personal('loot',{text:'Picked up '+R.mag+' rifle, 3 sniper rounds'});return
  }
  if(p.team<0&&(r.spare<R.spare*.45||l.spare<S.spare*.45)&&g.vehicles.some(v=>alive(v)&&nearBox(v,p.x,p.z)<3)){r.spare=R.spare;l.spare=S.spare;personal('loot',{text:'Restocked from the convoy'})}
  else if(p.team>0)for(const s of g.rides)if(!s.dead&&d2(s,p)<3.3&&(r.spare<R.spare*.45||l.spare<S.spare*.45)&&(s.crates??=3)>0){
   s.crates--;r.spare=R.spare;l.spare=S.spare;personal('loot',{text:'Restocked from the snowmobile · '+s.crates+' left'})
  }
 }
 // Health, respawns and rides. The host runs this for everyone.
 function upkeep(inp,dt){
  if(p.hp<=0){
   if(p.lives>0&&g.time-p.dead>(versus?6:4)){
    p.hp=maxHp;p.safe=g.time+4;p.stance=1;if(!p.remote)resupply();regroup()
   }else if(p.lives<=0&&!g.over&&g.time-p.dead>2.5&&g.players.every(q=>q.hp<=0))finish('lost')
   return false
  }
  if(g.time-p.hurt>6)p.hp=min(maxHp,p.hp+dt*13)
  if(p.ride&&(p.ride.state==='gone'||p.ride.state==='drop')){const gone=p.ride.state==='drop';leave(true);if(gone)hurt(p,60,null,{})}
  return true
 }
 function help(inp,dt){
  if(!inp.use||p.ride){if(p.help)p.help=0;return}
  const t=useTarget()
  if(t?.k==='revive'){t.m.help=(t.m.help||0)+dt;p.help=t.m.help/2.6;if(t.m.help>=2.6){t.m.help=0;p.help=0;t.m.hp=130;t.m.state='cover';t.m.spot=null;say('radio',{text:t.m.name+' is back up.',good:true,esc:null})}}
 }
 function aboardAs(inp,dt){
  if(p.seat==='gun')gunner(inp,dt)
  else if(p.seat==='drive'&&p.ride.state!=='wait'&&!remote)drivePlayer(p.ride,inp,dt)
  else{p.x=p.ride.x;p.y=p.ride.y;p.z=p.ride.z;p.vx=p.vz=0}
 }
 // A friend's soldier on the host: their own screen decides where they stand and where they aim.
 function friend(dt){
  const inp=p.inp||={move:[0,0]};if(!upkeep(inp,dt))return
  p.shot=max(0,p.shot-dt);p.cool=0
  if(p.ride){if(p.seat==='gun'){const k=inp.fire;inp.fire=false;gunner(inp,dt);inp.fire=k}else aboardAs(p.drone.on?STILL:inp,dt)}
  else help(inp,dt)
  drone(inp,dt);inp.tap=false
  if(p.aim>.8&&!p.drone.on)tagView({x:p.x,y:p.y+p.eye,z:p.z},p.yaw,p.pitch,p.gun===1?620:220,p.gun===1?.025:.05,dt)
 }
 const STILL={move:[0,0]}
 function movePlayer(inp,dt){
  if(remote?p.hp<=0:!upkeep(inp,dt))return
  if((p.scan=(p.scan||0)-dt)<=0){p.scan=.25;scavenge()}
  p.cool-=dt;p.swap=max(0,p.swap-dt);p.shot=max(0,p.shot-dt);p.place=max(0,p.place-dt)
  if(p.load>0){p.load-=dt;if(p.load<=0){p.load=0;const q=GUNS[p.gun],a=p.ammo[p.gun],n=min(q.mag-a.mag,a.spare);a.mag+=n;a.spare-=n}}
  if(p.ride){aboardAs(p.drone.on?STILL:inp,dt);return}
  if(p.drone.on){p.aim=0;p.vx=p.vz=0;p.y=w.ground(p.x,p.z,p.y+.3);return}
  const want=[1.68,1.08,.42][p.stance];p.eye+=clamp(want-p.eye,-dt*4.4,dt*4.4)
  const wantAim=inp.aim&&!p.tool&&!p.load&&p.swap<=0?1:0;p.aim+=clamp(wantAim-p.aim,-dt*6,dt*(p.gun===1?4:6))
  let [mx,mz]=inp.move;const ml=hypot(mx,mz);if(ml>1){mx/=ml;mz/=ml}
  const run=inp.run&&mz>.3&&!inp.aim&&p.stance===0;p.run=run&&ml>.2
  if(run&&p.load>0&&0)p.load=0
  const sp=[run?8.2:4.7,2.6,1.15][p.stance]*(p.aim>.5?.5:1),c=cos(p.yaw),s=sin(p.yaw)
  const air=p.air>.08,gx=(mx*c+mz*s)*sp,gz=(mx*s-mz*c)*sp,acc=min(1,dt*(air?2:12))
  p.vx+=(gx-p.vx)*acc;p.vz+=(gz-p.vz)*acc
  const ox=p.x,oz=p.z
  p.x+=p.vx*dt;p.z+=p.vz*dt
  const n=w.normal(p.x,p.z,.9);if(n[1]<.66&&p.y-w.height(p.x,p.z)<.4){const q=(.66-n[1])*40;p.x+=n[0]*q*dt;p.z+=n[2]*q*dt}
  w.collide(p,.36,p.eye+.1);for(const v of g.vehicles)if(v.state!=='gone'&&abs(v.x-p.x)<7&&abs(v.z-p.z)<7){if(shove(p,v,.42)&&v.speed>5&&(p.team>0||v.side>0))hurt(p,v.speed*6,v,{x:v.x,z:v.z})}
  for(const r of g.rides)if(!r.dead)shove(p,r,.3)
  const gy=w.ground(p.x,p.z,p.y)
  if(inp.jump&&!air&&p.stance===0){p.vy=5.6;p.y+=.03;p.air=.1}
  p.vy-=15*dt
  if(p.y+p.vy*dt<=gy+.001){if(p.vy<-11)hurt(p,(-p.vy-11)*11,null,{});if(p.air>.25)personal('land');p.y=p.y>gy+.01?gy:lerp(p.y,gy,min(1,dt*22));p.vy=0;p.air=0}
  else if(p.y-gy<.4&&p.vy<=0&&!p.air){p.y=gy;p.vy=0}
  else{p.y+=p.vy*dt;p.air=(p.air||0)+dt}
  const went=hypot(p.x-ox,p.z-oz);const was=p.walk;p.walk+=went*(run?1.3:1.6);if(floor(was/PI)!==floor(p.walk/PI)&&!p.air)personal('step',{run})
  if(p.aim>.8&&p.gun===1){p.holdB=inp.hold&&p.breath>.02;p.breath=clamp(p.breath+(p.holdB?-dt/5.5:dt/4))}else{p.holdB=false;p.breath=clamp(p.breath+dt/4)}
  // Fire, place or reload.
  if(p.tool){
   if(inp.tap&&p.place<=0)placeTrap()
  }else{
   const q=GUNS[p.gun],a=p.ammo[p.gun]
   if((q.auto?inp.fire:inp.tap)&&p.cool<=0&&p.load<=0&&p.swap<=0){
    if(a.mag<=0){if(a.spare>0)reload();else if(inp.tap)personal('dry')}
    else if(!run){
     a.mag--;p.cool=q.rate;p.shot=.127;g.stat.shots++
     const sp=lerp(q.spread,q.aimSpread,p.aim)*(1+hypot(p.vx,p.vz)*.22)*[1,.7,.45][p.stance]
     const yaw=p.yaw+(inp.sway?.[0]||0)+gauss()*sp,pitch=p.pitch+(inp.sway?.[1]||0)+gauss()*sp,[dx,dy,dz]=aimDir(yaw,pitch)
     trigger(p.x+dx*.3,p.y+p.eye+dy*.3,p.z+dz*.3,dx,dy,dz,q,q.kind);p.kick=(p.kick||0)+q.kick*(p.aim>.5?1:1.25)*[1,.75,.5][p.stance]
     if(a.mag<=0&&a.spare>0&&q.auto)reload()
    }
   }
  }
  if(!remote)help(inp,dt)
 }
 function reload(){const q=GUNS[p.gun],a=p.ammo[p.gun];if(p.load>0||a.mag>=q.mag||a.spare<=0||p.ride)return;p.load=q.load;personal('reload',{t:q.load})}
 function placeTrap(){
  const k=p.tool;if(!p.kit[k])return personal('dry')
  const q=reachPoint();if(!q.ok||p.air>.1)return personal('dry')
  if(k!=='c4'&&q.v)return personal('dry')
  p.kit[k]--;p.place=.55
  const t={kind:k,x:q.x,y:q.y,z:q.z,yaw:p.yaw,arm:g.time+1,team:p.team,by:p,i:g.traps.length,stick:q.v||null}
  if(q.v){const v=q.v,c=cos(v.yaw),s=sin(v.yaw),dx=q.x-v.x,dz=q.z-v.z;t.off=[dx*c+dz*s,q.y-v.y,-dx*s+dz*c]}
  if(remote)g.out.push(['trap',k,t.x,t.y,t.z,t.yaw,q.v?g.vehicles.indexOf(q.v):-1,...(t.off||[])]);else g.traps.push(t);say('place',{t,pid:p.pid});if(!p.kit[k])personal('empty',{k})
 }
 function spring(){
  const c=g.traps.filter(t=>t.kind==='c4'&&!t.gone&&(!t.by||t.by===p))
  c.forEach((t,i)=>{t.fuse=g.time+.05+i*.16})
  if(p.team<0){if(!c.length)orders();return}
  if(!g.sprung&&(c.length||g.launched)){g.sprung=true;say('spring')}else if(!c.length)say('spring',{none:true})
 }
 // The column commander: keep rolling through the fire, or stop and fight.
 function orders(){
  if(!g.launched||g.time<(g.orderT||0))return personal('dry');g.orderT=g.time+6
  if(g.push>g.time){
   g.push=0;say('order',{side:-1,text:'Convoy: stop and fight!'});for(const v of g.vehicles)if(v.state==='drive'){halt(v,'order')}
  }else{g.push=g.time+45;say('order',{side:-1,text:'Convoy: mount up and keep rolling!'});for(const v of g.vehicles){v.shock=0;if(v.state==='halt')v.pushT=g.time}}
 }
 function traps(dt){
  for(const t of g.traps){const p=t.by||g.player
   if(t.gone)continue
   if(t.stick){if(t.stick.state==='gone'){t.gone=true;continue}const q=local(t.stick,...t.off);t.x=q.x;t.y=q.y;t.z=q.z}
   if(t.fuse){if(g.time>=t.fuse){t.gone=true;if(t.stick)harm(t.stick,520,p,{stop:true});blast(t.x,t.y+.4,t.z,8.5,430,{by:p,big:1.7,trap:true,power:true,skip:t.stick});alarm('blast',null)}continue}
   if(g.time<t.arm)continue
   if(t.kind==='mine'){
    for(const v of g.vehicles)if(alive(v)&&v.state!=='drop'&&!(v.state==='stolen'&&v.side!==-1&&g.time-t.arm<2)&&!(t.team<0)&&nearBox(v,t.x,t.z)<.45&&abs(v.y-t.y)<1.5){
     t.gone=true;harm(v,430,p,{stop:true});if(alive(v)&&!v.K.heavy)v.tyres=4
     blast(t.x,t.y+.3,t.z,5.5,150,{by:p,big:1.4,trap:true,skip:v});say('trap',{to:p.pid,t,v});alarm('blast',null);break}
   }else if(t.kind==='claymore'){
    const fx=sin(t.yaw),fz=-cos(t.yaw)
    const prey=enemies(t.team);if(prey.some(f=>f.hp>0&&!f.ride&&f.state!=='ride'&&f.state!=='gone'&&d2(f,t)<6.5&&(f.x-t.x)*fx+(f.z-t.z)*fz>d2(f,t)*.45)){
     t.gone=true;say('blast',{x:t.x,y:t.y+.4,z:t.z,size:.8});say('trap',{to:p.pid,t});alarm('blast',null)
     for(const f of prey)if(f.hp>0&&!f.ride&&f.state!=='ride'&&f.state!=='gone'){const d=d2(f,t);if(d<15&&(f.x-t.x)*fx+(f.z-t.z)*fz>d*.5)hurt(f,190*(1-d/22),p,{trap:true})}
    }
   }
  }
 }
 function drone(inp,dt){
  const d=p.drone
  if(d.wreck>0){d.wreck-=dt;if(d.wreck<=0){d.hp=40;d.cell=1;say('radio',{to:p.pid,text:'Spare drone ready.'})}}
  if(!d.on){if(d.wreck<=0){d.cell=min(1,d.cell+dt/55);d.hp=min(40,d.hp+dt)}return}
  d.cell-=dt/d.life;d.cool-=dt
  const c=cos(d.yaw),s=sin(d.yaw),k=inp.run?1.6:1,[mx,mz]=inp.move,sp=17*k
  const f=min(1,dt*3.2);d.vx+=((mx*c+mz*s)*sp-d.vx)*f;d.vz+=((mx*s-mz*c)*sp-d.vz)*f;d.vy+=(((inp.jump?1:0)-(inp.down?1:0))*9-d.vy)*f
  d.x+=d.vx*dt;d.z+=d.vz*dt;d.y+=d.vy*dt
  const gy=max(w.height(d.x,d.z),abs(d.x-w.bridge.x)<50&&abs(d.z-w.bridge.z)<50&&!w.bridge.down&&w.toRoad(d.x,d.z).d<5?w.bridge.y:-99);d.y=clamp(d.y,gy+1.6,gy+130)
  const far=hypot(d.x-p.x,d.z-p.z);d.signal=clamp((d.range-far)/120);if(far>d.range){d.x+=(p.x-d.x)/far*(far-d.range);d.z+=(p.z-d.z)/far*(far-d.range)}
  if(inp.tap&&d.bombs>0&&d.cool<=0){d.bombs--;d.cool=.8;g.frags.push({x:d.x,y:d.y-.4,z:d.z,vx:d.vx*.7,vz:d.vz*.7,vy:-1,t:9,by:p,bomb:true});personal('bombaway')}
  tagView(d,d.yaw,d.pitch,330,.5,dt)
  d.noise=(d.noise||0)-dt
  if(d.noise<=0){d.noise=.55
   // Close passes attract rifle fire, and can tip off a convoy.
   if(p.team>0)for(const f of g.foes)if(f.hp>0&&f.state!=='gone'&&hypot(f.x-d.x,f.y-d.y,f.z-d.z)<(g.contact?70:34)&&rnd()<.5){
    if(!g.contact){g.seen=min(1,g.seen+.12);g.seenAt=g.time;if(g.seen>=1){alarm('drone',p)}}
    const e=eyes(f),l=hypot(d.x-e.x,d.y-e.y,d.z-e.z),q=.03;if(g.contact&&w.visible(e,d)){const dx=(d.x-e.x)/l+gauss()*q,dy=(d.y-e.y)/l+gauss()*q,dz=(d.z-e.z)/l+gauss()*q;fire(f,e.x,e.y,e.z,dx,dy,dz,{id:'vektor',dmg:10,v:600,drop:2});say('shot',{x:e.x,y:e.y,z:e.z,dx,dy,dz,gun:0,foe:true,who:f})}
   }}
  if(d.cell<=0){d.on=false;d.cell=0;say('drone',{to:p.pid,on:false});say('radio',{to:p.pid,text:'Drone battery is flat. It is flying home to recharge.'})}
 }
 // Anything held near the centre of an optic is marked for the whole squad.
 function tagView(e,yaw,pitch,len,cone,dt){
  p.tagT=(p.tagT||0)-dt;if(p.tagT>0)return;p.tagT=.14
  const [dx,dy,dz]=aimDir(yaw,pitch)
  const mark=(t,h,far)=>{const x=t.x-e.x,y=t.y+h-e.y,z=t.z-e.z,l=hypot(x,y,z);if(l>far||(x*dx+y*dy+z*dz)/l<cos(cone))return
   if(w.visible(e,{x:t.x,y:t.y+h,z:t.z},7)){if(!(t.mark>g.time))say('tag',{to:p.pid,t});t.mark=g.time+(t.K?40:16)}}
  if(p.team<0){for(const t of enemies(-1))if(t.hp>0&&t.state!=='gone')mark(t,1.2,len);return}
  for(const q of side(-1))if(q.hp>0)mark(q,1.2,len)
  for(const v of g.vehicles)if(alive(v)&&(v.state!=='stolen'||v.side<0))mark(v,1.8,len*1.8)
  for(const f of g.foes)if(f.hp>0&&f.state!=='ride'&&f.state!=='gone')mark(f,1.2,len)
  if(g.heli?.hp>0)mark(g.heli,1,len*2)
 }
 function frags(dt){
  g.frags=g.frags.filter(f=>{
   f.t-=dt;f.vy-=9.8*dt;let x=f.x+f.vx*dt,y=f.y+f.vy*dt,z=f.z+f.vz*dt
   const l=hypot(x-f.x,y-f.y,z-f.z)||1e-5,c=w.cast(f.x,f.y,f.z,(x-f.x)/l,(y-f.y)/l,(z-f.z)/l,l+.1)
   let hit=c.kind;if(f.bomb&&!hit)for(const v of g.vehicles)if(v.state!=='gone'&&nearBox(v,x,z)<.1&&y<v.y+v.h)hit='vehicle'
   if(hit){
    if(f.bomb){blast(f.x,f.y,f.z,7.5,300,{by:f.by,big:1.35,trap:true,power:true});alarm('blast',null);return false}
    const n=c.kind==='ground'?w.normal(f.x,f.z,.8):[-f.vx/(hypot(f.vx,f.vz)||1),0,-f.vz/(hypot(f.vx,f.vz)||1)],k=f.vx*n[0]+f.vy*n[1]+f.vz*n[2]
    f.vx=(f.vx-1.4*k*n[0])*.45;f.vy=(f.vy-1.4*k*n[1])*.45;f.vz=(f.vz-1.4*k*n[2])*.45;y=max(y,w.height(f.x,f.z)+.08);x=f.x;z=f.z
   }
   f.x=x;f.y=y;f.z=z
   if(f.t<=0){blast(f.x,f.y+.2,f.z,7.5,f.by.team>0?165:95,{by:f.by,big:1});if(f.by.team>0)alarm('blast',null);return false}
   return true
  })
 }
 function slides(dt){
  for(const s of g.slides){
   s.t+=dt
   if(s.done||s.t<1.5)continue
   s.done=true;const c=s.c
   for(const v of g.vehicles)if(alive(v)&&abs(v.s-c.s)<27){for(const q of g.players)if(q.ride===v)hurt(q,70,null,{x:c.x,z:c.z});harm(v,v.K.heavy?600:900,s.by);}
   for(const f of [...g.foes,...g.mates,...g.players])if(f.hp>0&&!f.ride&&f.state!=='ride'&&f.state!=='gone'){const r=w.toRoad(f.x,f.z);if(abs(r.s-c.s)<27&&r.d<17&&f.y<c.road.y+7)hurt(f,f.player?95/L.hurt*.9:400,s.by,{trap:true,x:c.x,z:c.z})}
   g.blocks.push({s:c.s-13,lat:0,r:7,kind:'snow',pass:false},{s:c.s+13,lat:0,r:7,kind:'snow',pass:false});say('slidehit',{c})
  }
 }
 // Convoy-wide decisions: reinforcements, clearing the road, mounting up and the end of the operation.
 let think=0
 function command(dt){
  if(!g.launched){if(!g.held)g.eta-=dt;if(g.eta<=0||versus&&g.players.every(q=>q.away||g.ready[q.pid]))launch();return}
  if(versus){
   for(const v of g.vehicles)if(v.K.cargo&&alive(v)&&v.state!=='stolen')v.far=max(v.far||0,clamp(v.s/w.length));else if(v.K.cargo&&v.side<0&&alive(v))v.far=max(v.far||0,clamp(v.s/w.length))
   if(g.time>g.end){finish('time');return}
  }
  if(g.contact)g.calm+=dt
  if(g.time-(g.seenAt||-9)>1.2&&!g.contact)g.seen=max(0,g.seen-dt*.16)
  think-=dt;if(think>0)return;think=.5
  const k=lastSeen(-1);if(k&&g.time-k.t<3)g.calm=0
  for(const b of g.blocks){
   if(b.at&&g.time<b.at)continue
   const near=g.vehicles.filter(v=>v.state==='halt'&&v.dir>0&&alive(v)&&b.s-v.s<75&&b.s>v.s),men=g.foes.filter(f=>f.hp>0&&f.home&&abs(w.toRoad(f.x,f.z).s-b.s)<80&&f.state!=='gone')
   if(near.length&&men.length+near.reduce((n,v)=>n+aboard(v).length,0)>1&&(g.calm>12||!g.contact||g.push>g.time)){
    b.work=(b.work||0)+.5;if(b.work===8)say('radio',{text:'They are clearing the '+({log:'tree',snow:'snow',wreck:'wreck'})[b.kind]+' off the road!',bad:true,esc:'Crews are clearing the road.'})
    if(b.work>(b.kind==='snow'?60:26)){b.cleared=true;say('cleared',{b})}
   }
  }
  g.blocks=g.blocks.filter(b=>!b.cleared)
  g.blocks=g.blocks.filter(b=>!b.cleared)
  for(const v of g.vehicles){
   if(v.state!=='halt'||!alive(v)||g.players.some(q=>q.ride===v&&q.seat==='drive'))continue
   const men=crewOf(v),ahead=g.blocks.some(b=>b.pass===false&&(b.s-v.s)*v.dir>0&&(b.s-v.s)*v.dir<45)||w.bridge.down&&v.s<w.bridge.s&&w.bridge.s-v.s<90
   if(v.dir<0||!men.length||ahead||v.tyres>3&&0)continue
   const go=g.push>g.time
   if(g.calm>13||!g.contact&&v.haltT>6||go){
    let all=true;const rush=go&&g.time-(v.pushT||=g.time)>8&&aboard(v).length
    const queue=g.vehicles.some(o=>o!==v&&o.dir===v.dir&&o.state==='halt'&&alive(o)&&(o.s-v.s)*v.dir>0&&(o.s-v.s)*v.dir<45&&abs(o.lat-v.lat)<3.2&&crewOf(o).length)
    for(const f of men)if(f.state!=='ride'){const q=local(v,f.side*(v.w+.6)||1.5,0,0);f.state='mount';f.spot=q;if(hypot(f.x-q.x,f.z-q.z)<2.4||v.haltT>(g.contact?70:22)&&(!g.contact||g.calm>26)){f.state='ride';f.v=v}else if(!rush)all=false}
    if(all&&!queue){const on=aboard(v).sort((a,b)=>a.seat-b.seat);if(!on.some(f=>f.seat===0))on[0].seat=0;v.state='drive';v.pushT=0;v.haltT=0;v.veer=0;v.latGoal=0;v.lost=0;if(!v.moved){v.moved=true;say('radio',{text:'The convoy is rolling again!',bad:true,esc:'The convoy is rolling again.'})}}
   }else for(const f of men)if(f.state==='mount'){f.state='cover';f.spot=null}
  }
  // A working driver in contact keeps going when the road is clear.
  const q=g.qrf
  if(q&&!q.sent&&g.time>q.at){
   q.sent=true;const live=g.vehicles.some(v=>alive(v)&&v.dir>0&&v.cargo&&v.state!=='gone')
   if(live){const s=min(w.length-20,max(q.src+420,0));for(const [t,o] of [['scout',0],['troop',26]])vehicle(t,min(w.length-12,s+o+60),-1,{target:min(w.length-60,q.src+48+o*.7)})
    say('radio',{text:'Fortress reinforcements are coming from the north!',bad:true})
    if(op.heli){const e=w.along(w.length);g.heli={x:e.x,y:e.y+50,z:e.z,yaw:0,head:0,hp:420,t:0,cool:3,look:0,round:0,vy:0};say('radio',{text:'Gunship inbound. Aim for it with everything.',bad:true})}}
  }
  for(const v of g.vehicles)if(v.dir<0&&v.state==='drive'&&v.s-v.target<1.5)halt(v,'arrive')
  // Done when no supply truck can still change hands.
  const cargo=g.vehicles.filter(v=>v.K.cargo),open=cargo.filter(v=>alive(v)&&!v.banked),hot=enemyLeft().filter(f=>f.home||f.v).length
  g.open=open.length;g.hot=hot
  const idle=open.length&&open.every(v=>v.state==='stolen'||v.state==='halt'&&!crewOf(v).length)&&!hot
  g.canFinish=!open.length||idle
  if(!open.length){g.finish+=.5;if(g.finish>=(versus?3:hot?14:6))finish('done')}else if(idle&&!g.told&&!versus){g.told=true;say('radio',{text:'Column is finished. Steal the trucks with E, or press N to end the operation.',good:true})}
 }
 function finish(why){
  if(g.over)return
  const s=g.stat
  if(versus){const c=g.vehicles.filter(v=>v.K.cargo);g.over={why,got:s.delivered,of:c.length,far:c.reduce((n,v)=>n+(v.far||0),0),medals:[],salvage:0,fort:0,list:g.players.map(q=>({name:q.name,team:q.team,kills:q.st.kills,deaths:q.st.deaths}))};say('over');return}
  for(const v of g.vehicles)if(v.K.cargo&&alive(v)&&!v.banked){if(why==='lost'&&v.state!=='stolen')s.delivered++;else s.destroyed++;v.state=v.state==='stolen'?'stolen':'gone'}
  if(!g.launched){s.delivered=op.convoy.filter(t=>KINDS[t].cargo).length}
  s.time=g.time-(g.contact||g.time);s.mates=g.mates.filter(m=>m.hp>0).length;s.squad=g.mates.length
  g.over={why,medals:medals(s),salvage:s.destroyed+s.stolen*2+medals(s).length,fort:s.delivered*9-s.destroyed*4-s.stolen*7};say('over')
 }
 function medals(s){
  const m=[],total=s.destroyed+s.stolen+s.delivered
  if(total&&!s.delivered)m.push(['Nothing gets through','No supplies reached the fortress'])
  if(s.quiet&&s.firstHalt)m.push(['Perfect ambush','They never saw it coming'])
  if(s.long>=250)m.push(['Long arm',Math.round(s.long)+' m kill'])
  if(s.traps>=5)m.push(['Trapper',s.traps+' enemies taken out by traps'])
  if(s.stolen)m.push(['Finders keepers',s.stolen+' truck'+(s.stolen>1?'s':'')+' stolen'])
  if(s.heads>=5)m.push(['Marksman',s.heads+' headshots'])
  if(s.mates===s.squad&&s.kills>3)m.push(['No one left behind','Whole squad standing'])
  return m
 }

 // ------------------------------------------------------------------ commands from the UI
 g.act={
  launch:()=>{if(versus&&!g.launched){g.ready[p.pid]=!g.ready[p.pid];return}launch()},spring,reload,finish:w=>{if(!versus)finish(w)},useTarget,reachPoint,aimDir,alarm,blast,shift,start:launch,end:finish,
  // Left behind by the column? Convoy players can jump back to it.
  rejoin(){if(p.team>0||p.hp<=0||p.ride)return;if(g.time<(p.backT||0))return say('radio',{to:p.pid,text:'You can rejoin the convoy in '+Math.ceil(p.backT-g.time)+' seconds.'});p.backT=g.time+20;regroup()},
  gun(i){if(i===2&&!p.hammer||p.ride)return;if(p.gun!==i||p.tool){p.gun=i;p.tool='';p.load=0;p.swap=.42;p.aim=0;personal('swap')}},
  tool(k){if(p.ride)return;p.tool=p.tool===k?'':k;p.load=0;p.aim=0;p.swap=.25;personal('swap')},
  stance(n){if(p.ride||p.hp<=0)return;p.stance=p.stance===n?0:n},
  frag(){if(p.frags<=0||p.hp<=0||p.ride||p.drone.on)return personal('dry');p.frags--;const [dx,dy,dz]=aimDir(p.yaw,p.pitch+.16);const f=[p.x+dx*.5,p.y+p.eye,p.z+dz*.5,dx*19+p.vx*.5,dy*19+1.5,dz*19+p.vz*.5];if(remote)g.out.push(['frag',...f]);else g.lob(f);say('toss',{f:p});p.swap=.5},
  use(){
   const t=useTarget();if(p.hp<=0||!t)return
   if(t.k==='leave')leave();else if(t.k==='ride')enter(t.r)
   else if(t.k==='climb'){p.x=t.t.x;p.z=t.t.z;p.y=t.t.y+.02;p.vy=0;personal('climb')}
   else if(t.k==='descend'){p.x=t.t.foot.x;p.z=t.t.foot.z;p.y=w.ground(p.x,p.z);personal('climb')}
   else if(t.k==='pick'){t.c.gone=true;if(t.c.team===p.team){if(p.remote)say('kit',{to:p.pid,kind:t.c.kind});else p.kit[t.c.kind]++}personal('swap')}
  },
  drone(){
   const d=p.drone;if(p.hp<=0)return
   if(d.on){d.on=false;say('drone',{to:p.pid,on:false});return}
   if(d.wreck>0||d.cell<.12||p.ride&&(p.seat==='drive'||!p.ride.K))return personal('dry')
   Object.assign(d,{on:true,x:p.x,y:p.y+4,z:p.z,vx:0,vy:5,vz:0,yaw:p.yaw,pitch:-.3});say('drone',{to:p.pid,on:true})
  },
  squad(){
   if(p.team<0)return
   // Aim at a place and send them, or aim at your feet to call them back.
   const [dx,dy,dz]=aimDir(),c=w.cast(p.x,p.y+p.eye,p.z,dx,dy,dz,240)
   if(!c.kind||c.t<5){g.act.follow();return}
   const x=p.x+dx*c.t,z=p.z+dz*c.t,r=w.toRoad(x,z),q=w.along(r.s)
   g.mates.forEach((m,i)=>{if(m.hp<=0)return;const a=i*2.1,c={x:x+cos(a)*5,z:z+sin(a)*5};m.lead=p;m.order='hold';m.spot=null;const s=pickSpot({...m,x:c.x,z:c.z},q.x,q.z,11,c.x,c.z);m.post=m.spot=s})
   say('order',{side:1,text:'Squad: set up there. Holding fire until you spring it.',x,z})
  },
  follow(){if(p.team<0)return;for(const m of g.mates){m.lead=p;m.order='follow';m.spot=null}say('order',{side:1,text:'Squad: on '+(versus?p.name:'me')})},
 }
 g.lob=([x,y,z,vx,vy,vz])=>g.frags.push({x,y,z,vx,vy,vz,t:2.7,by:p})
 g.plant=([k,x,y,z,yaw,i,...off])=>{const v=g.vehicles[i]||null,t={kind:k,x,y,z,yaw,arm:g.time+1,team:p.team,by:p,i:g.traps.length,stick:v};if(v)t.off=off;g.traps.push(t)}
 g.ouch=n=>hurt(p,n/(versus?.6:L.hurt),null,{})
 g.vehicle=vehicle;g.inside=inside;g.shotBy=fire;g.gunSeat=gunSeat
 // What one player gets to see and hear of an event, worded for their side.
 g.hear=(e,q)=>{
  if(e.heard)return e
  if(e.to!=null&&e.to!==q.pid||e.side&&e.side!==q.team||e.k==='shot'&&q.remote&&e.pid===q.pid)return null
  if(e.pid!=null)e={...e,mine:e.pid===q.pid}
  if(e.k==='radio'&&q.team<0&&e.to==null){if(e.esc===null)return null;e={...e,text:e.esc||e.text,good:e.bad,bad:e.good}}
  return e
 }
 // A match starts with the column parked at the tunnel mouth and the convoy players beside it.
 if(versus){
  const n=op.convoy.length;op.convoy.forEach((t,i)=>vehicle(t,20+(n-1-i)*19,1,{state:'wait'}))
  side(-1).forEach((q,i)=>{const v=g.vehicles[[0,3,1,4][i]],c=local(v,v.w+1.8,0,0);q.x=c.x;q.z=c.z;q.y=w.ground(q.x,q.z);q.yaw=v.yaw-PI/2})
  // Nobody picked the ambush: the computer digs in on its own somewhere along the road.
  if(!raiders.length&&!remote){
   const z=w.zones.filter(z=>z.id!=='bridge')[floor(rnd()*3)],s0=lerp(z.from,z.to,.35+rnd()*.3),c=w.along(s0)
   g.mates.forEach((m,i)=>{const a=w.along(s0-25+i*18,(i%2?1:-1)*(34+rnd()*10)),q=pickSpot({...m,x:a.x,z:a.z},c.x,c.z,14,a.x,a.z);Object.assign(m,put(q.x,q.z),{order:'hold',post:q,spot:q})})
   for(let i=0;i<5;i++){const q=w.along(s0-12+i*7,(rnd()-.5)*5);g.traps.push({kind:'mine',x:q.x,y:q.y,z:q.z,yaw:q.yaw,arm:0,team:1,by:{team:1},i:g.traps.length,stick:null})}
   g.nest=s0
  }
 }
 g.seat=seat;g.local=local;g.alive=alive;g.crewOf=crewOf;g.eyes=eyes;g.tagView=tagView
 g.step=(inp,dt)=>{
  if(remote){ // Only our own soldier and our own tracers run here. The host sends the rest.
   if(!g.over)movePlayer(inp,dt);g.shots=g.shots.filter(s=>bullet(s,dt));for(const f of [...g.foes,...g.mates])f.shot=max(0,f.shot-dt);for(const q of g.players)if(q!==p)q.shot=max(0,q.shot-dt);return
  }
  g.time+=dt
  if(!g.over){for(const q of g.players)if(!q.away)as(q,()=>{if(q.remote)friend(dt);else{movePlayer(inp,dt);drone(inp,dt)}});command(dt)}
  if(g.nest&&!g.sprung&&g.vehicles.some(v=>v.cargo&&v.s>g.nest-20))g.sprung=true
  for(const v of g.vehicles){drive(v,dt);guns(v,dt)}
  for(const f of g.foes)brain(f,dt);for(const m of g.mates)brain(m,dt)
  for(const m of g.mates)if(m.hp>0&&m.hp<170&&m.supp<=0)m.hp=min(170,m.hp+dt*5)
  heli(dt);traps(dt);frags(dt);slides(dt)
  if(players)remember()
  g.shots=g.shots.filter(s=>bullet(s,dt))
  if(p.aim>.8&&!p.drone.on)tagView({x:p.x,y:p.y+p.eye,z:p.z},p.yaw,p.pitch,p.gun===1?620:220,p.gun===1?.025:.05,dt)
 }
 return g
}
export const campaign=()=>({op:0,fort:60,salvage:0,gear:{},best:0,level:'easy'})
export function settle(c,over){
 const n=structuredClone(c);n.fort=clamp(n.fort+over.fort,0,100);n.salvage+=over.salvage;n.op++
 n.end=n.fort<=0?'won':n.fort>=100?'lost':'';return n
}
