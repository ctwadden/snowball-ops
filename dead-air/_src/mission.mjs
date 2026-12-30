import {terrain,dist,trace,clamp,blocked} from './world.mjs'
import {steer} from './unit.mjs'
const at=(x,z)=>({x,z,y:terrain(x,z)})
const angle=(p,q)=>Math.atan2(q.x-p.x,p.z-q.z)
const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a))
const patrols=[
 [[225,-7],[250,-7],[270,-7],[270,-28],[246,-28],[225,-24]],
 [[290,-30],[274,-30],[274,14],[249,14],[249,1],[290,1]],
 [[254,39],[225,37],[223,8],[252,8]],
 [[285,-46],[238,-40],[232,-20],[250,-30]],
 [[301,46],[328,36],[321,0],[287,3]]
]
export function deploy(g){
 const hunt=g.cfg.hunt&&g.cfg.human===2
 const m=g.mission={carrier:-1,tape:at(259,-18),exits:[at(319,-74),at(319,73)],alerts:0,first:'',noise:[],echo:[],tread:[],report:[],progress:0,bonus:false,log:at(253,28),wind:false,alarm:0,hunt}
 g.nextCache=Infinity;g.until=1
 for(const p of g.players){
  const j=p.i-g.cfg.human,enemy=p.bot||hunt&&p.i===1
  const route=patrols[j]
  const n=p.bot?(g.cfg.seed+j)%route.length:0
  let place=p.bot?at(...route[n]):enemy?at(304,6):[at(85,0),at(113,-47),at(103,49)][g.cfg.route||0]
  if(!enemy&&p.i)place=at(place.x+2,place.z+2)
  Object.assign(p,place,{drop:false,pitch:-.03,team:enemy?1:0,yaw:p.bot?angle(place,at(...route[(n+1)%route.length])):angle(place,m.tape),gun:p.bot?0:2,roleID:2})
  if(p.bot){
   Object.assign(g.brains[p.i],{point:(n+1)%route.length,level:0,search:0,react:0,radio:0})
   m.report[j]={state:'Patrol',level:0}
  }else{
   p.parts=32;p.builds[2]=4;p.bag=7;p.plates=2
   m.noise[p.i]=0
  }
 }
 return g
}
export function target(g,p){
 const m=g.mission
 if(m.carrier<0)return m.tape
 if(p.team===1)return null
 if(m.carrier!==p.i)return g.players[m.carrier]
 return dist(p,m.exits[0])<dist(p,m.exits[1])?m.exits[0]:m.exits[1]
}
export function interact(g,p){
 const m=g.mission
 if(p.bot||p.down||p.dead||p.ride>=0||p.drop)return
 if(p.team===0&&m.carrier===-1&&dist(p,m.tape)<2.9&&Math.abs(p.y-m.tape.y)<1.7)return {kind:'take',label:'Recover recorder'}
 if(p.team===0&&!m.bonus&&dist(p,m.log)<3&&Math.abs(p.y-m.log.y)<1.7)return {kind:'log',label:'Copy flight log'}
 const n=g.traps.findIndex(t=>dist(t,p)<4.5&&Math.abs(p.y-t.y)<1.7&&clear(g,p,t))
 if(n>=0)return {kind:'disarm',n,label:g.traps[n].i===p.i?'Retrieve snare':'Disarm snare'}
 const wire=g.alpine.wires.findIndex(t=>dist(t,p)<4.6&&Math.abs(p.y-t.y)<1.7&&clear(g,p,t))
 if(wire>=0)return {kind:'cut',n:wire,label:g.alpine.wires[wire].i===p.i?'Recover wire':'Disarm wire'}
}
export function drop(g,p,emit){
 const m=g.mission
 if(m.carrier!==p.i)return
 m.carrier=-1;m.progress=0;m.tape=at(p.x,p.z)
 if(blocked(g.w,p.x,m.tape.y,p.z))m.tape=at(259,-18)
 emit(g,'lost',p)
}
function clear(g,p,q){
 const dx=q.x-p.x,dz=q.z-p.z,h=p.y+(p.low?1:1.56),dy=q.y+(q.low?.84:1.12)-h,l=Math.hypot(dx,dz,dy)||.01
 return trace(g.w,p.x,h,p.z,dx/l,dy/l,dz/l,l)>=l-.015
}
export function echo(g,p,emit){
 if(p.ride>=0||p.drop||p.scan>g.time)return
 const m=g.mission
 let q=at(p.x,p.z)
 for(let i=1;i<=23;i++){
  let r=at(p.x+i*Math.sin(p.yaw),p.z-i*Math.cos(p.yaw))
  if(blocked(g.w,r.x,r.y,r.z,.25)||!clear(g,p,r))break
  q=r
 }
 p.scan=g.time+18;m.echo.push({...q,i:p.i,at:g.time,end:g.time+6});emit(g,'echo',p,q)
}
function remember(b,o,t,seconds){
 b.clue={x:o.x,z:o.z,y:o.y};b.search=t+seconds
}
export function guard(g,p,dt,emit){
 const t=g.time,b=g.brains[p.i],j=p.i-g.cfg.human,m=g.mission,r=m.report[j],path=patrols[j],easy=g.cfg.skill!=='regular'
 let seen=null,near=Infinity
 for(const v of g.players){
  if(v.dead||v.down||v.off||v.team===p.team)continue
  const d=dist(p,v),a=Math.abs(wrap(angle(p,v)-p.yaw))
  if(d<near&&d<(v.ride>=0?100:v.low?32:62)*(m.wind?.67:1)&&a<(b.level>=1?1.32:.88)&&clear(g,p,v)){near=d;seen=v}
  if(b.level>=1)continue
  const loud=t-v.fired<.22?(v.silent?12:122):v.ride>=0?55:(m.noise[v.i]||0)
  if(loud&&d<loud&&(t>(b.listen||0))){
   remember(b,v,t,6);b.listen=t+.75
  }
 }
 if(!seen&&b.level<1)for(const e of m.echo)if(g.players[e.i].team!==p.team&&dist(e,p)<52&&e.at!==b.lastEcho){
  b.lastEcho=e.at;remember(b,e,t,8)
 }
 if(seen){
  remember(b,seen,t,8)
  b.level=Math.min(1,b.level+dt*(seen.low?.45:.88)*(near<10?1.8:1)*(easy?.85:1.35))
  if(b.level>=1&&!b.confirmed){
   b.confirmed=true;b.radio=t+2;b.react=t+.75;m.alerts++
   if(!m.first)m.first='Spotted by '+p.name+' at '+Math.floor(t)+'s'
   emit(g,'seen',p)
  }
 }else{
  if(b.confirmed){b.confirmed=false;b.radio=0;b.level=.54}
  b.level=Math.max(0,b.level-dt*.65)
 }
 if(b.radio&&t>=b.radio){
  b.radio=0;m.alarm=t+5;emit(g,'alert',p)
  for(const a of g.players)if(a.bot&&!a.dead&&a!==p&&dist(a,p)<70&&!g.brains[a.i].confirmed)remember(g.brains[a.i],b.clue,t,8)
 }
 let state=b.confirmed?(b.radio?'Calling':'Contact'):seen?'Suspicious':t<b.search?'Searching':'Patrol'
 r.level=b.level;r.state=state
 if(r.state==='Patrol')r.level=0
 if(b.confirmed){
  let fire=false
  if(t>=b.react&&near<65&&Math.abs(wrap(angle(p,seen)-p.yaw))<.14){
   b.react=t+(easy?.62:.38)+g.rng()*.33
   fire=true
  }
  const err=fire?(g.rng()-.5)*(easy?.105:.058):0
  return {yaw:angle(p,seen)+err,pitch:Math.atan2(seen.y+(seen.low?.76:1.05)-p.y-1.57,near)+err*.38,fire,m:near>26?.45:0}
 }
 const search=t<b.search,goal=search?b.clue:at(...path[b.point])
 let desired=angle(p,goal),moving=dist(p,goal)>1.4
 if(!moving){
  if(search)desired=p.yaw+dt*.87
  else {b.point=(b.point+1)%path.length; b.wait=t+1.2}
 }else if(!seen)desired=steer(g,p,goal,b)
 let delta=wrap(desired-p.yaw)
 return {yaw:p.yaw+clamp(delta,-dt*2,dt*2),pitch:0,m:!seen&&moving&&(search||!(t<b.wait))&&Math.abs(delta)<.8?(search?.55:.34):0}
}
export function footprint(g,p,c,emit){
 const m=g.mission,t=g.time,b=g.brains[p.i]
 if(p.down||p.dead||p.drop||p.ride>=0||p.off){if(!p.bot)m.noise[p.i]=0;return}
 const moving=c.m||c.s
 if(!p.bot)m.noise[p.i]=moving?(p.low?2.2:c.run?28:13)*(m.wind?.37:1):0
 if(!moving||Math.abs(p.vy)>.6||b.lastStep&&dist(b.lastStep,p)<(p.low?1.05:1.7))return
 b.lastStep={x:p.x,z:p.z};b.side=!b.side
 const a={x:p.x+.14*(b.side?1:-1)*Math.cos(p.yaw),y:p.y,z:p.z+.14*(b.side?1:-1)*Math.sin(p.yaw),yaw:p.yaw,t,i:p.i}
 m.tread.push(a);if(m.tread.length>75)m.tread.shift()
 emit(g,'step',p,{x:p.x,z:p.z,low:p.low,metal:p.y>terrain(p.x,p.z)+2})
}
export function finish(g,dt,emit){
 const m=g.mission,t=g.time
 m.wind=(t+g.cfg.seed%28)%32>23
 m.echo=m.echo.filter(e=>e.end>t)
 m.tread=m.tread.filter(a=>t-a.t<(m.wind?5:15))
 const live=g.players.filter(p=>!p.bot&&!p.dead&&!p.down&&!p.off)
 const carrier=g.players[m.carrier]
 if(carrier&&!live.includes(carrier))drop(g,carrier,emit)
 const escaping=m.carrier>=0&&carrier.ride<0&&!carrier.drop&&m.exits.some(o=>dist(carrier,o)<6&&Math.abs(carrier.y-o.y)<3)
 m.progress=escaping?m.progress+dt:0
 if(t>=g.cfg.seconds||!live.some(p=>p.team===0)&&!g.players.some(p=>!p.bot&&!p.dead&&!p.off&&p.down&&p.team===0))g.winner=1
 else if(m.progress>=2.5)g.winner=0
}
