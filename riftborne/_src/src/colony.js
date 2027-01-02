import {prime,replenish,resolveShells,deploySiege,battery,siegeAI} from './battery.js'
import {fresh,encounter,groundDist as distance,clamp,mark} from './campaign.js'
import {control,hurt,projectiles,obstruction} from './sim.js'

export const refuge={x:0,y:1.4,z:-10.6}
export const roads=['West','North','East']
export const locations=['Glacier Reach','Dustfall','Winter Port','Verdant Bay','Ember Crater','Sunspire']
export const kit=[
 {name:'Rangers',cost:3,icon:'team',text:'Two rifle troops patrol this street.'},
 {name:'Arc snare',cost:2,icon:'bolt',text:'A shock field stops groups for 3 seconds, then recharges.'},
 {name:'Sentry',cost:4,icon:'target',text:'An automatic cannon covers nearby streets.'},
 {name:'Shield',cost:3,icon:'shield',text:'An energy wall stops attackers until they break it.'},
 {name:'Mortar',cost:5,icon:'mortar',text:'Lobs a shell every 4 seconds. Put it on the inner line to hit groups on several roads.'},
 {name:'Skyguard',cost:4,icon:'skyguard',text:'Launches guided missiles at transports in the atmosphere. Two hits prevent a landing.'}
]
const residents=[
 ['Jae','Ira','Dev','Elin','Oli','Ash'],['Ari','Nyx','Tala','Nico','Kei','Lux'],
 ['Fen','Isla','Snow','Bo','Yve','Lev'],['Nia','Kito','Mara','Sol','Eli','Pax'],
 ['Kai','Leo','Rae','Ena','Bryn','Max'],['Aster','Gale','Rio','Uma','Eden','Vic']
]
export const locals=[['Finn','Noa'],['Zed','Luz'],['Edda','Rune'],['Tavi','Rin'],['Nova','Ren'],['Tao','Lyra']]
const {min,max,sin,cos,atan2,hypot}=Math
export const emptyRecord=()=>({trust:50,held:0,supplies:0,mode:'',fort:Array(6).fill(-1)})
export const route=(lane,d,side=0)=>{
 const x=lane===1?side+2.9*Math.exp(-((d-15)**2)/23):(lane-1)*d
 const z=refuge.z-(lane===1?d:.37*min(d,18)-side)
 return {x,z,y:1.3}
}
export const station=i=>route(Math.floor(i/2),i%2?23:13.6,i%2?-.55:.3)
export const count=s=>s.colony.people.filter(a=>a.state==='safe').length
export const hostiles=s=>s.bots.filter(a=>a.evil&&a.hp>0)
const at=p=>({x:p.x,y:p.y,z:p.z})
const emit=(s,e)=>s.events.push({...e,at:s.time,id:++s.uid})
const effect=(s,p,kind)=>emit(s,{kind,...at(p)})
const point=(p,a)=>{p.yaw=atan2(p.x-a.x,p.z-a.z)}
const allies=s=>s.bots.filter(b=>!b.evil&&b.hp>0)
function resident(world,id,lane,d){
 return {id,name:residents[world][id],state:'waiting',lane,d,...route(lane,d,.92),yaw:lane===1?Math.PI:(lane===0?-1:1)*1.78,walk:0}
}
function arrival(s){
 const c=s.colony
 for(let j=0;j<3;j++){
  const lane=(c.key+j+c.wave-1)%3
  c.people.push(resident(s.world,c.people.length,lane,17+(j*3+c.wave*2+s.world)%7))
 }
}
export function newDefence(i=0,mode='protect',record=emptyRecord()){
 const s=fresh()
 s.world=i;s.owners[i]=1;s.cleared[i]=true;s.guns=[0,1,2,3];encounter(s,'ground');s.cache=0
 Object.assign(s.pilots[0],{x:.1,z:-12.4,yaw:0,pitch:.02})
 const free=mode==='protect'
 const key=(i+record.held)%3
 s.colony={key,mode,previous:record,trust:clamp(record.trust+(free?12:-22),0,100),
  supply:(free?10:15)+record.supplies,people:[],base:100,wave:1,phase:'prepare',timer:90,
  built:record.fort.map((type,i)=>type<0?null:installation(i,type)),queue:[],raidTime:0,air:[],last:-1,
  militia:0,rescues:0,lost:0,rebels:0,recovered:0,started:0,outcome:null}
 arrival(s)
 return s
}
function installation(i,type){
 return {i,type,...station(i),hp:type===3?230:130,cd:0,at:-5,yaw:0}
}
export function build(s,i,type){
 const c=s.colony
 if(!['peace','prepare'].includes(c.phase)||!Number.isInteger(i)||i<0||i>5||!Number.isInteger(type)||type< -1||type>=(c.front?kit.length:4))return false
 const old=c.built[i],price=(kit[type]?.cost||0)-(kit[old?.type]?.cost||0)
 if(c.supply<price)return false
 c.supply-=price;c.built[i]=type===-1?null:installation(i,type)
 return true
}
export function autoBuild(s){
 const c=s.colony
 if(c.front){
  // Fill gaps in the network first. Keep every existing player placement.
  const lead=(c.key+c.wave-1)%3
  for(const [type,slot] of [[4,2],[2,lead*2],[5,5]]){
   if(c.built.some(post=>post?.type===type))continue
   const i=[slot,0,2,4,5,3,1].find(i=>!c.built[i])
   if(i!==undefined)build(s,i,type)
  }
 }
 for(const off of [0,1,2]){
  const j=(c.key+off+c.wave-1)%3
  if(!c.built[2*j])build(s,2*j,[2,0,2][off])||build(s,2*j,1)
 }
 for(const off of [0,1,2]){
  const j=(c.key+off+c.wave-1)%3
  if(!c.built[2*j+1])build(s,2*j+1,off?1:3)||build(s,2*j+1,1)
 }
}
function spawn(s,lane,d,side,role,slot=-1){
 const enemy=role==='raider'||role==='rebel'||role==='hunter'
 const hp=enemy?(role==='rebel'?69:90+4*s.world+9*s.colony.wave):110
 const b={...route(lane,d,side),id:++s.uid,role,slot,evil:enemy,ai:true,moving:0,lane,d,home:d,side,
  hp,max:hp,seed:s.uid,cool:1.2,yaw:0,pitch:0,shot:-9,hurt:-9,stun:0,carrier:-1}
 if(role==='rebel'){b.x=lane?14:-14;b.z=3}
 if(enemy)point(b,refuge)
 s.bots.push(b);return b
}
export function begin(s){
 const c=s.colony
 if(c.phase!=='prepare')return false
 const lead=(c.key+c.wave-1)%3
 c.phase='raid';c.sweepAt=0;c.started=s.time;c.raidTime=0;c.timer=0
 s.bots=[]
 if(c.front){
  prime(s);deploySiege(s)
  const n=c.works[0]>0?3:1
  for(let i=0;i<n;i++)spawn(s,i,8,i-1,'crew')
 }
 for(const a of c.built)if(a?.type===0)for(const side of [-1,1])spawn(s,a.i>>1,a.i%2?21:12.8,side*1.54,'ranger',a.i)
 c.militia=c.trust>=58?2:c.trust>=42?1:0
 for(let j=0;j<c.militia;j++){
  const b=spawn(s,(lead+2*j)%3,9,j?.8:-.8,'scout')
  b.name=locals[s.world][j];b.local=j
 }
 c.rebels=c.trust<40?2:0
 const n=(c.wave===1?7:10)+Math.floor(s.world/2)+(c.front?Math.min(4,(c.players-1)*2)-(c.jammed?2:0):0)
 for(let j=0;j<n;j++){
  const lane=(lead+[0,0,1,2,1,0,2,1,2,0,2,1][j%12])%3
  c.queue.push({at:1.8+Math.floor(j/2)*6.6+j%2*1.8,lane,side:j%2?.75:-.7,role:'raider',drop:!!c.front&&(j%2===1||j===0)})
 }
 for(let j=0;j<c.rebels;j++)c.queue.push({at:6+j*11,lane:j*2,side:.3,role:'rebel'})
 c.queue.sort((a,b)=>a.at-b.at)
 effect(s,refuge,'alarm')
 mark(s,c.front&&c.wave===1?'Vale  /  Take out the walker before it fires!':roads[lead]+' approach  /  '+(c.militia?locals[s.world][0]+' is on patrol':'Incoming transports'))
 return true
}
export function nearestCivilian(s,p=s.pilots[0]){
 if(!p||p.under)return null
 // Manual radio contact has a longer reach than the walk-up fallback.
 const radius=s.colony.front&&s.colony.mode==='protect'?10:7
 return s.colony.people.filter(a=>a.state==='waiting'&&distance(a,p)<radius).sort((a,b)=>distance(a,p)-distance(b,p))[0]
}
export function rally(s,p=s.pilots[0]){
 const a=nearestCivilian(s,p)
 if(!a||p.dead)return false
 a.state='running';a.protected=true
 mark(s,a.name+(s.colony.mode==='protect'?' is heading to shelter':' is under guard'))
 effect(s,a,'signal')
 return true
}
// A short stop at a gold marker is enough. Keep the longer-range manual
// interaction for fly-bys. Occupation always requires an explicit command.
function closeEscort(s,p,dt,obs){
 const c=s.colony
 const a=c.mode==='protect'&&!p.dead&&!p.under&&p.duty<2&&p.moving<.42&&nearestCivilian(s,p)
 const range=a?distance(p,a):Infinity
 let exposed=false
 if(range<=4.25){
  const dir={x:(a.x-p.x)/(range||1),y:0,z:(a.z-p.z)/(range||1)}
  exposed=obstruction(p,dir,range,obs)>=range
 }
 if(!exposed){delete p.aiding;delete p.aidTime;return}
 if(p.aiding!==a.id){p.aiding=a.id;p.aidTime=0}
 p.aidTime+=dt
 if(p.aidTime>=.45){rally(s,p);delete p.aidTime;delete p.aiding}
}
function citizens(s,dt){
 const c=s.colony
 for(const a of c.people){
  if(a.state!=='running'&&a.state!=='taken')continue
  const captor=a.state==='taken'&&s.bots.find(b=>b.hp>0&&b.carrier===a.id)
  if(a.state==='taken'&&!captor){
   c.recovered++
   if(a.needsGuide&&c.order!==2){
    a.needsGuide=false;a.state='waiting';a.walk=0
    mark(s,a.name+' freed  /  Escort or order Squad → Evacuate')
    continue
   }
   a.needsGuide=false;a.state='running';a.protected=true
   mark(s,a.name+' freed   /   Returning to shelter')
  }
  a.walk=1
  if(captor){
   a.d=captor.d-1.35
   if(captor.d>=39){a.state='lost';c.lost++;c.trust=max(0,c.trust-9);captor.carrier=-1;captor.hp=0;mark(s,a.name+' taken off-world')}
  }else a.d-=dt*3.2
  const q=route(a.lane,a.d,.92)
  point(a,q);Object.assign(a,q)
  if(a.d<=1){
   a.state='safe';c.rescues++
   const free=c.mode==='protect'
   c.trust=clamp(c.trust+(free?5:-2),0,100);if(a.protected)c.supply++
   c.base=min(100,c.base+3)
   mark(s,a.name+(free?' sheltered':' detained')+(a.protected?'   /   +1 supply':''))
   effect(s,refuge,'signal')
  }
 }
}
function blast(s,origin,b,damage,danger=false){
 emit(s,{kind:'ray',source:origin.id??-1,start:at(origin),end:at(b),hit:true,evil:danger,g:0})
 origin.shot=s.time;origin.firingAt=b.id
 if(b===refuge){
  const c=s.colony
  if(c.front&&c.shield>0){
   const absorbed=min(damage,c.shield);damage-=absorbed;c.shield-=absorbed
   effect(s,refuge,'signal')
  }
  c.base=max(0,c.base-damage)
 }
 else if(b.type===3&&b.i!==undefined)b.hp=max(0,b.hp-damage)
 else hurt(s,b,damage,origin.id??-1)
}
function forts(s,dt){
 for(const a of s.colony.built){
  if(!a||!a.hp||a.type===0||a.type===3)continue
  if(s.bots.some(b=>b.role==='rebel'&&b.hp>0&&b.lane===(a.i>>1)))continue
  a.cd=max(0,a.cd-dt)
  if(a.type>=4){battery(s,a);continue}
  const radius=a.type===1?5.7:18
  const targets=hostiles(s).filter(b=>distance(b,a)<radius).sort((b,d)=>distance(b,a)-distance(d,a))
  const target=targets[0]
  if(!target)continue
  point(a,target)
  if(a.cd)continue
  a.at=s.time
  if(a.type===1){
   for(const b of targets){b.stun=3;blast(s,a,b,21)}
   effect(s,a,'snare');a.cd=6.4
  }else{
   blast(s,a,target,9);a.cd=.77
  }
 }
}
function soldier(s,b,dt){
 b.cool-=dt
 const enemies=hostiles(s).filter(a=>distance(a,b)<15).sort((a,d)=>distance(a,b)-distance(d,b))
 const target=enemies[0]
 const desired=b.home+sin(s.time*1.17+b.seed)*(b.role==='scout'?4:1.6)
 const old={...b}
 const c=s.colony
 if(c.front&&(b.role==='crew'||b.role==='ranger')){
  const p=s.pilots.find(x=>x.id===c.lead&&!x.under)||s.pilots.find(x=>!x.under)||refuge
  const a=c.people.find(a=>a.state==='waiting')
  const angle=b.seed*1.8
  const dest=c.order===3?p:c.order===2?a||refuge:c.order===1?route(Math.floor((s.time/8+b.seed)%3),15):route(c.lane,10)
  const x=dest.x+2.1*cos(angle),z=dest.z+2.1*sin(angle)
  const f=min(1,dt*5.2/(hypot(x-b.x,z-b.z)||1))
  b.x+=(x-b.x)*f;b.z+=(z-b.z)*f;point(b,{x,z})
  if(c.order===2&&a&&distance(a,b)<3.4){a.state='running';mark(s,'Squad escort  /  '+a.name)}
 }else{
 b.d+=clamp(desired-b.d,-dt*2.3,dt*2.3)
 Object.assign(b,route(b.lane,b.d,b.side))
 }
 b.moving=clamp(distance(old,b)/dt*.4,0,1)
 if(!target){if(!c.front||b.role==='scout')point(b,route(b.lane,b.d+3));return}
 point(b,target)
 if(b.cool<=0){
  blast(s,b,target,b.role==='scout'?8:10);b.cool=b.role==='scout'?1.03:.72
 }
}
function attacker(s,b,dt){
 if(b.role==='walker'){siegeAI(s,b,dt);return}
 const c=s.colony,rebel=b.role==='rebel'||b.role==='hunter'
 const team=s.pilots.filter(a=>!a.dead&&!a.under)
 const p=team.sort((a,g)=>distance(a,b)-distance(g,b))[0]||{dead:1}
 if(b.role==='hunter'){
  if(p.dead||distance(p,b)>28){b.moving=0;return}
  const f=Math.min(1,dt*3/(distance(p,b)||1))
  if(distance(p,b)>5){b.x+=(p.x-b.x)*f;b.z+=(p.z-b.z)*f;b.moving=1}else b.moving=0
 }
 if(b.stun>0){b.stun=max(0,b.stun-dt);b.moving=0;return}
 b.cool-=dt
 const active=c.people.find(a=>a.lane===b.lane&&a.state==='waiting'&&Math.abs(b.d-a.d)<1.65)
 if(!rebel&&b.carrier<0&&active){
  active.state='taken';b.carrier=active.id
  effect(s,b,'alarm')
  mark(s,'Intercept the captor   /   '+active.name+'   ·   '+roads[b.lane])
 }
 const wall=c.built.find(a=>a?.type===3&&a.hp>0&&distance(a,b)<3.2)
 const old=at(b)
 let target=null
 if(wall){target=wall}
 else if(b.role==='hunter')target=p
 else if(rebel){
  // Resistance fighters emerge behind the front, then relocate between bursts.
  const f=s.time-b.born,side=b.lane===0?-1:1
  const x=side*(6+sin(f*1.36)*3),z=-6+5*cos(f*.87)
  const factor=min(1,dt*4/(hypot(x-b.x,z-b.z)||1))
  b.x+=(x-b.x)*factor;b.z+=(z-b.z)*factor
  target=!p.dead&&distance(p,b)<16?p:refuge
 }else if(b.carrier>=0){
  b.d+=dt*2.08
  Object.assign(b,route(b.lane,b.d,b.side))
 }else{
  const nearest=[...allies(s),...(!p.dead?[p]:[])].filter(a=>distance(a,b)<12).sort((a,d)=>distance(a,b)-distance(d,b))[0]
  if(b.d>2.5){
   b.d-=dt*(nearest?1.11:2.27+.09*c.wave)
   Object.assign(b,route(b.lane,b.d,b.side))
  }
  target=b.d<=3?refuge:nearest
 }
 b.moving=clamp(distance(old,b)/dt*.44,0,1)
 if(!target){point(b,route(b.lane,b.d+(b.carrier>=0?3:-2),b.side));return}
 point(b,target)
 if(b.cool>0)return
 if(target===p){
  const vx=p.x-b.x,vz=p.z-b.z,f=20/(hypot(vx,vz)||1)
  const drift=sin(b.seed+s.time*5)*.57
  s.bolts.push({id:++s.uid,x:b.x,y:b.y,z:b.z,vx:vx*f+drift,vy:(p.y-b.y)*f,vz:vz*f-drift,evil:true,target:p.id,owner:b.id,life:1.6})
  b.firingAt=p.id;b.shot=s.time
 }else blast(s,b,target,target===refuge?rebel?3:6:wall?27:17,true)
 b.cool=(rebel?1.8:1.35)+.26*cos(s.time*2+b.seed)
}
function conclude(s,won){
 const c=s.colony
 c.phase='done'
 c.outcome={trust:clamp(c.trust+(won?3:-7),0,100),held:c.previous.held+Number(won),supplies:won?min(6,1+count(s)):0,mode:won?c.mode:'lost',
  fort:won?c.built.map(a=>a?.hp?a.type:-1):Array(6).fill(-1)}
}
export function step(s,k,dt,obstacles=[],team=null){
 const c=s.colony,p=s.pilots[0]
 if(c.outcome)return
 s.time+=dt
 if(c.front){prime(s);resolveShells(s,hurt)}
 s.events=s.events.filter(e=>s.time-e.at<(e.kind==='burst'?(e.power?3.6:2.1):1))
 const obs=[...obstacles,{x:0,z:4,h:2.36,r:3.75}]
 for(const unit of s.pilots){
  const dead=unit.dead,input=team?team[unit.id]||{}:k
  if(c.front)replenish(unit,dt)
  control(s,unit,input,dt,obs,false)
  if(dead&&!unit.dead)Object.assign(unit,{x:.1,z:-12.4,yaw:0,under:false})
  if(input.rally)rally(s,unit)
  if(c.front&&c.people.length)closeEscort(s,unit,dt,obs)
  input.rally=false
 }
 citizens(s,dt)
 if(c.phase==='peace'){
  for(const b of s.bots)if(b.hp>0)b.evil?attacker(s,b,dt):soldier(s,b,dt)
  projectiles(s,dt,obs,false);s.bots=s.bots.filter(b=>b.hp>0)
  return
 }
 if(c.phase==='prepare'){
  if(c.front)projectiles(s,dt,obs,false)
  if(c.front)for(const b of s.bots)if(!b.evil)soldier(s,b,dt)
  if(Math.ceil(c.timer)<=5&&Math.ceil(c.timer-dt)<Math.ceil(c.timer))effect(s,refuge,'beep')
  c.timer=max(0,c.timer-dt)
  if(!c.timer)begin(s)
  return
 }
 c.raidTime+=dt
 const next=c.queue[0]
 if(next&&next.at<=c.raidTime){
  if(next.drop){
   const id=++s.uid
   c.orbit.bots.push({id,seed:id,type:2,role:'transport',lane:next.lane,side:next.side,x:(next.lane-1)*35,y:8,z:-175,yaw:Math.PI,pitch:0,evil:true,ai:true,hp:110,max:110,shot:-10,hurt:-10,eta:10,cool:1.4})
   mark(s,'Orbital contact  /  '+roads[next.lane])
  }else{
  const b=spawn(s,next.lane,next.role==='raider'?38:10,next.side,next.role)
  b.born=s.time
  if(next.role==='rebel'){
   b.local=b.lane===0?0:1;b.name=locals[s.world][b.local]
   mark(s,b.name+' jammed the '+roads[b.lane].toLowerCase()+' road')
   effect(s,b,'jammer')
  }else{
   c.air.push({at:s.time,lane:b.lane,id:b.id})
   effect(s,b,'transport')
  }
  }
  c.queue.shift()
 }
 c.air=c.air.filter(e=>s.time-e.at<6)
 forts(s,dt)
 for(const b of s.bots)if(b.hp>0)b.evil?attacker(s,b,dt):soldier(s,b,dt)
 projectiles(s,dt,obs,false)
 for(const b of s.bots){
  if(b.hp>0)continue
  if(b.role==='rebel')mark(s,roads[b.lane]+' equipment back online')
  if(b.slot>=0&&!s.bots.some(a=>a.slot===b.slot&&a.hp>0))c.built[b.slot].hp=0
 }
 s.bots=s.bots.filter(b=>b.hp>0)
 if(!c.base||c.lost>2){conclude(s,false);return}
 if(!c.queue.length&&!hostiles(s).length&&(!c.front||!c.orbit.bots.length&&!c.sky.bots.length)){
  // The carrier gets a lock on anyone still stranded once the roads clear.
  // Escorted civilians are safe from the sweep, including those still running.
  const left=c.people.filter(a=>a.state==='waiting')
  if(c.front&&left.length){
   if(!c.sweepAt){
    c.sweepAt=s.time+35
    mark(s,'Carrier lock! Escort the engineers or order Squad / Evacuate')
    effect(s,refuge,'alarm')
   }
   const remaining=c.sweepAt-s.time
   if(remaining<6&&Math.ceil(remaining)!==Math.ceil(remaining+dt))effect(s,refuge,'beep')
   if(remaining>0)return
   for(const a of left){
    a.state='lost';c.lost++;c.trust=max(0,c.trust-9)
    effect(s,a,'jammer')
   }
   mark(s,'The carrier took '+left.map(a=>a.name).join(', '))
   if(c.lost>2){conclude(s,false);return}
  }else if(!c.front)for(const a of left)a.state='running'
  c.sweepAt=0
  if(c.people.some(a=>a.state==='running'||a.state==='taken'))return
  if(c.wave===2){conclude(s,count(s)>=4);return}
  c.wave++;c.phase='prepare';c.timer=45;c.supply+=5;c.base=min(100,c.base+15)
  s.bots=[];s.bolts=[];c.air=[]
  for(let i=0;i<6;i++)if(c.built[i]&&!c.built[i].hp)c.built[i]=null
  arrival(s);mark(s,'Second convoy inbound   /   Reinforce your lines')
 }
}

export {spawn,installation,arrival,effect,residents}
