import {dist,terrain,blocked,clamp,trace} from './world.mjs'
export const orders=['Protect','Attack','Cover','Medic']
const roles=['Medic','Raider','Gunner']
const angle=(a,b)=>Math.atan2(b.x-a.x,a.z-b.z)
const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a))
export function reserves(players,cfg){
 if(!cfg.support)return
 const leaders=players.filter(p=>!p.bot&&(!cfg.coop||!p.i))
 for(const leader of leaders)for(let role=0;role<3;role++){
  const gun=[2,0,5][role]
  players.push({...leader,i:players.length,bot:true,unit:true,leader:leader.i,role,name:roles[role],dead:true,ready:true,reserve:false,gun,bag:1<<gun,ammo:leader.ammo.slice(),builds:leader.builds.slice()})
 }
}
export function command(g,p,order,emit){
 if(!Number.isInteger(order)||!orders[order])return
 const team=g.players.filter(a=>a.unit&&a.team===p.team)
 const flag=g.marks.find(a=>a.team===p.team)
 for(const a of team){
  if(a.ready){
   const yaw=p.yaw+(a.role-1)*1.6+Math.PI
   const x=clamp(p.x+Math.sin(yaw)*9,-390,390),z=clamp(p.z-Math.cos(yaw)*9,-390,390)
   Object.assign(a,{ready:false,dead:false,drop:true,hp:135,shield:30,x,z,y:terrain(x,z)+30,guard:g.time+4})
  }
  a.leader=p.i;a.order=order
  const b=g.brains[a.i];b.point=flag?{...flag}:{x:p.x,z:p.z};b.next=0
 }
 emit(g,'radio',p,{order})
}
export function covered(g,p,v){
 const d=dist(p,v),dy=v.y-p.y,l=Math.hypot(d,dy)||1
 return trace(g.w,p.x,p.y+1.25,p.z,(v.x-p.x)/l,dy/l,(v.z-p.z)/l,l)<l-.1
}
export function steer(g,p,goal,b){
 const yaw=angle(p,goal)
 const open=a=>{
  const x=p.x+Math.sin(a)*1.55,z=p.z-Math.cos(a)*1.55
  return !blocked(g.w,x,terrain(x,z),z,.54)
 }
 if(open(yaw)){b.slide=0;return yaw}
 if(!b.slide)b.slide=p.i%2?1:-1
 for(const d of [.6,1.1,1.6,2.1,2.65])if(open(yaw+d*b.slide))return yaw+d*b.slide
 b.slide*=-1;return yaw+Math.PI
}
export function unitInput(g,p,dt,emit){
 if(p.drop)return {}
 const b=g.brains[p.i],t=g.time
 let leader=g.players[p.leader]
 if(leader.dead)leader=g.players.find(o=>!o.bot&&o.team===p.team&&!o.dead)
 if(!leader){p.dead=true;p.looted=true;p.fell=t;return {}}
 const medic=p.role===0,attack=p.order===1,hold=p.order===2
 if(t>=b.next){
  b.next=t+.25+g.rng()*.17
  const mates=g.players.filter(o=>o.team===p.team&&!o.dead&&!o.drop&&o.ride<0)
  b.patient=medic?mates.filter(o=>o!==p&&(o.down||o.hp<108)).sort((a,c)=>Number(!a.down)-Number(!c.down)||a.hp-c.hp)[0]:null
  let best=attack?105:72,target=null
  for(const v of g.players){
   if(v.team===p.team||v.dead||v.down||v.drop||v.guard>t||!v.bot&&t<(g.cfg.skill==='regular'?25:45))continue
   const d=dist(v,p)
   if(d>=best||covered(g,p,v))continue
   best=d;target=v
  }
  if(b.enemy!==target)b.react=t+.82+g.rng()*.44
  b.enemy=target
 }
 const enemy=b.enemy&&!b.enemy.dead&&!b.enemy.down?b.enemy:null
 const patient=b.patient&&!b.patient.dead&&b.patient.ride<0?b.patient:null
 const retreat=p.hp<49,urgent=dist(p,g.ring)>g.ring.r-12
 const mark=g.marks.find(o=>o.team===p.team)||b.point||leader
 let base=hold||attack?mark:leader
 const lane=(p.role-1)*7
 let goal={x:base.x+lane,z:base.z+(medic?6:hold?-3:4)},radius=3
 if(attack&&enemy&&!retreat){
  const a=angle(enemy,p)+(p.role===1?.85:-.85)
  goal={x:enemy.x+Math.sin(a)*16,z:enemy.z-Math.cos(a)*16}
 }
 if(retreat)goal=g.players.find(o=>o.unit&&o.team===p.team&&!o.dead&&o.role===0&&o!==p)||leader
 if(patient){
  goal=patient;radius=2.1
  // Approach the door instead of pushing into a solid side wall.
  const h=g.w.homes.find(o=>o.hp&&Math.abs(patient.x-o.x)<6&&Math.abs(patient.z-o.z)<5)
  if(h&&Math.abs(p.x-h.x)<9.7&&Math.abs(p.z-h.z)<8.7&&patient.y>=h.top-.2&&p.y<h.top-1){
   p.y=h.top;p.x=clamp(p.x,h.x-5,h.x+5);p.z=clamp(p.z,h.z-4,h.z+4)
  }else if(h&&patient.y<h.top-.2&&(Math.abs(p.x-h.x)>6||Math.abs(p.z-h.z)>5)&&Math.abs(p.x-h.x)>1.2){
   goal={x:h.x,z:h.z+(p.z>h.z?6.4:-6.4)};radius=.45
  }
 }
 if(urgent){goal=g.next;radius=5}
 if(patient&&dist(p,patient)<4&&Math.abs(p.y-patient.y)<1.8&&!covered(g,p,patient)&&!patient.down&&t-patient.last>1){
  patient.hp=Math.min(125,patient.hp+dt*(p.order===3?17:10))
  if(t>(b.pulse||0)){b.pulse=t+2;emit(g,'heal',p,{v:patient.i})}
 }
 const heading=steer(g,p,goal,b),walking=dist(p,goal)>radius
 let yaw=heading,pitch=0,fire=false
 if(enemy&&!urgent&&(!patient||p.order!==3)){
  const d=dist(p,enemy)
  if(t>(b.burst||0)){
   b.burst=t+.93+g.rng()*.47;b.error=(g.rng()-.5)*(.03+1.7/Math.max(d,6))
   b.vert=(g.rng()-.5)*.024
  }
  yaw=angle(p,enemy)+b.error;pitch=Math.atan2(enemy.y-p.y-.37,d)+b.vert
  fire=t>b.react&&b.burst-t>.8&&!retreat
 }
 const delta=wrap(heading-yaw)
 return {yaw,pitch,m:walking?Math.cos(delta):0,s:walking?Math.sin(delta):0,run:urgent||dist(p,goal)>17,fire,low:hold&&!walking}
}
