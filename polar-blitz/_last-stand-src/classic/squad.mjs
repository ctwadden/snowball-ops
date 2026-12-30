import {floor} from './fields.mjs'
import {insideFire} from './routes.mjs'
import {ally} from './teams.mjs'
import {blocked,path,dist,sight} from './fields.mjs'
import {hallAt} from './lodges.mjs'
import {validTarget} from './artillery.mjs'
import {orders} from './routes.mjs'

export function command(g,a,o,log){
 if(!validTarget(o,g.span)||!orders.includes(o.job))return
 const unit=g.squad.filter(q=>ally(q.i,a.i)&&q.hp)
 if(!unit.length)return
 if(o.job==='Medic'&&!unit.some(q=>q.slot===0))return log(g,'message',a.i,{text:'Medic down'})
 if(o.job==='Medic')return request(g,a,unit.find(q=>q.slot===0),log)
 for(const q of unit){
  q.order=o.job;q.leader=a.i;q.mark={x:o.x,z:o.z};q.think=0;q.wing=null
 }
 log(g,'message',a.i,{text:'Orders received · '+o.job})
}
function route(g,q,p){
 // Route through a landing at each end, then across to the opposite flight.
 const here=hallAt(g,q),there=hallAt(g,p)
 if(here){
  const h=here,x=q.x-h.x,z=q.z-h.z
  const dest=there===h?Math.round(p.y/4):0
  let k=Math.round(q.y/4)
  const onFlight=Math.abs(x)>3&&Math.abs(z)<3.65&&(x>0?q.y<=4:h.levels===3&&q.y>=4)
  if(onFlight||dest!==k){
   const level=onFlight?(x>0?0:1):Math.min(k,dest<k?k-1:k)
   const side=level? -1:1,up=dest>level?1:-1
   const X=h.x+side*4.1,Z=h.z+side*up*4.3
   if(onFlight||Math.abs(q.x-X)<.72&&Math.abs(q.z-Z)<.85)return {x:X,z:h.z-side*up*4.45}
   if(Math.abs(q.z-Z)>.75)return {x:h.x,z:Z}
   return {x:X,z:Z}
  }
  if(there!==h)return {x:h.x,z:h.z+Math.sign(p.z-h.z||1)*7}
  if(Math.sign(p.z-h.z)!==Math.sign(z)&&Math.abs(z)>1)return {x:h.x,z:h.z}
 }else if(there){
  const s=q.z>there.z?1:-1
  if(Math.abs(q.x-there.x)>1.2||Math.abs(q.z-there.z)>7.8)return {x:there.x,z:there.z+s*7}
  return {x:there.x,z:there.z+s*4}
 }
 return p
}
export function direct(g,q,p,stop=1.6){
 if(!p||dist(q,p)<stop&&Math.abs((p.y??q.y)-q.y)<2)return null
 const target=route(g,q,p)
 if(hallAt(g,q)){
  q.waypoint=target
  return Math.atan2(target.x-q.x,q.z-target.z)
 }
 return path(g,q,target)
}
const hurt=p=>p!=null&&p.hp>0&&!p.dead&&!p.off
export function treating(g,q){
 return q.patientSlot!=null?g.squad.find(p=>p.i===q.i&&p.slot===q.patientSlot):g.players[q.patient]
}
function choosePatient(g,q,limit){
 const candidates=[]
 for(const p of [...g.players,...g.squad]){
  if(!ally(p.i,q.i)||!hurt(p)||p===q||p.air||p.climb||p.leap||p.ride>=0||p.roof>=0)continue
  const cap=p.slot==null?limit:110
  if(p.hp>=cap-.15)continue
  const d=dist(q,p)
  if(p===q.unreachable&&q.retryAt>g.time&&!(p.i===q.call&&p.slot==null&&q.request>g.time))continue
  const urgency=(1-p.hp/cap)*100+(p.retreat?16:0)+(p.i===q.call&&p.slot==null&&q.request>g.time?28:0)
  // Bias toward finishing a treatment without ignoring a critical casualty.
  const score=urgency-Math.min(47,d*.44)+(p===treating(g,q)?(q.healing?26:12):0)
  candidates.push({p,score})
 }
 return candidates.sort((a,b)=>b.score-a.score)[0]?.p
}
function findCover(g,q,enemy){
 let best=null,score=-Infinity
 const medic=g.squad.find(o=>o.i===q.i&&!o.slot&&hurt(o))
 for(const o of g.walls){
  if(o.h<1||o.k==='lintel'||dist(q,o)>26||o.k==='pine')continue
  for(const s of [-1,1])for(const axis of ['x','z']){
   const x=o.x+(axis==='x'?s*(o.w+1):0),z=o.z+(axis==='z'?s*(o.d+1):0)
   const p={x,z,y:floor(x,z,g.map)}
   if(blocked(g,x,z,.61)||dist(q,p)>23||Math.abs(q.y-p.y)>4||g.fires.some(f=>!ally(f.i,q.i)&&insideFire(f,p)))continue
   if(sight(g,p,enemy,p.y+1.35,enemy.y+1.4))continue
   const rank=-dist(q,p)-.22*dist(p,medic||q)+.35*dist(enemy,p)
   if(rank>score){score=rank;best=p}
  }
 }
 return best||((medic&&medic!==q)?{x:medic.x,z:medic.z,y:medic.y}:null)
}
export function ordersFor(g,q,enemy,spotted,approach,limit){
 const leader=g.players[q.leader]||g.players[q.i]
 const follow=!leader.off&&!leader.dead
 const medical=q.slot===0
 const patient=medical?choosePatient(g,q,limit):null
 q.patient=q.patientSlot=null
 if(q.hp<=49&&!q.retreat){q.retreat=true;q.nextCover=0}
 if(q.retreat){
  if(q.hp>=91||g.time-q.lastHit>13){q.retreat=false;q.cover=null}
  else{
   if(g.time>=q.nextCover){q.cover=findCover(g,q,enemy);q.nextCover=g.time+4}
   if(q.cover&&dist(q,q.cover)>1.05)return direct(g,q,q.cover,.8)
   if(!medical||!patient||dist(q,patient)>3.5)return null
  }
 }
 if(patient){
  const d=dist(q,patient)+Math.abs(q.y-patient.y)
  if(q.seeking!==patient||d<q.bestDistance-.8||q.healing){
   q.seeking=patient;q.bestDistance=d;q.progressAt=g.time
  }else if(g.time-q.progressAt>5){
   q.unreachable=patient;q.retryAt=g.time+9;q.seeking=null;q.request=0
   return null
  }
  if(patient.slot==null)q.patient=patient.i
  else q.patientSlot=patient.slot
  const clear=sight(g,q,patient,q.y+1.1,patient.y+.86)
  return direct(g,q,patient,clear?2.55:.55)
 }
 if(medical){
  q.seeking=null
  const team=g.squad.filter(o=>o.i===q.i&&o.slot&&hurt(o)&&!o.air)
  const anchor=team[0]||leader
  const yaw=Math.atan2(enemy.x-anchor.x,enemy.z-anchor.z)
  // Keep the medic behind the rifle team and out of the player's sights.
  for(const angle of [0,.95,-.95,1.6,-1.6]){
   const x=anchor.x-7*Math.sin(yaw+angle),z=anchor.z-7*Math.cos(yaw+angle)
   const p={x,z,y:floor(x,z,g.map)}
   if(blocked(g,x,z,.65)||dist(p,leader)<5.5)continue
   return direct(g,q,p,1.8)
  }
  return null
 }

 if(q.order==='Cover'&&q.mark){
  const x=q.mark.x+(q.slot===1?-4:4),z=q.mark.z
  return direct(g,q,blocked(g,x,z,.5)?q.mark:{x,z})
 }
 if(q.order==='Protect'&&follow){
  const x=leader.x+(q.slot===1?-5:5),z=leader.z
  return direct(g,q,hallAt(g,leader)||blocked(g,x,z,.5)?leader:{x,z,y:leader.y},2.3)
 }
 if(q.mark&&q.order==='Attack'){
  if(dist(q,q.mark)>5&&!spotted)return direct(g,q,q.mark,3)
  q.mark=null
 }
 if(enemy.dead||enemy.off)return null
 let p=approach(g,q,enemy)
 if(q.slot===1&&q.wing&&dist(q,enemy)<25&&spotted)p=null
 return direct(g,q,p)
}
export function aid(g,q,dt,limit){
 q.healing=false
 const p=treating(g,q),cap=p?.slot==null?limit:110
 if(!hurt(p)||p.hp>=cap||p.ride>=0||p.leap||p.climb||p.roof>=0||q.hit||p.hit||g.time-(p.lastHit??p.last??-20)<1.5||dist(q,p)>3.6||Math.abs(p.y-q.y)>1.75||!sight(g,q,p,q.y+1.1,p.y+.86))return
 p.hp=Math.min(cap,p.hp+dt*14);q.healing=true
 if(p.hp>cap-.25){p.hp=cap;q.think=0;if(q.patient===q.call)q.request=0}
}
function request(g,a,medic,log){
 medic.request=g.time+12;medic.call=a.i;medic.think=0
 log(g,'message',a.i,{text:a.hp>=125?'Full health · Medic on team duty':a.roof>=0?'Meet medic at ground level':'Medic requested · Find cover'})
}
