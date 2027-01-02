// Secondary weapons and crew run in the same host simulation as the cannons.
import {dist,clamp,facing,capacities,record} from './campaign.js'
import {hostileSites,siteDepth} from './sites.js'
import {altitude} from './flight.js'
const {min,max,hypot}=Math
const at=o=>({x:o.x,y:o.y,z:o.z})
const dot=(a,b,v)=>((b.x-a.x)*v.x+(b.y-a.y)*v.y+(b.z-a.z)*v.z)/(dist(a,b)||1)
const enemy=(p,a)=>p.evil!==a.evil&&!a.dead&&a.hp>0
const emit=(s,e)=>s.events.push({...e,at:s.time,id:++s.uid})
function clearSky(s,p,a){
 if(s.phase!=='air')return true
 for(let i=1;i<10;i++){
  const f=i*.1,x=p.x+(a.x-p.x)*f,y=p.y+(a.y-p.y)*f,z=p.z+(a.z-p.z)*f
  if(y<altitude(x,z,s.world))return false
 }
 return true
}
export function damageSite(s,p,a,damage){
 const hp=s.integrity[s.world]
 if(!hp[a.index])return
 hp[a.index]=max(0,hp[a.index]-damage)
 p.hit=s.time
 if(!hp[a.index]){
  emit(s,{kind:'burst',...at(a),big:s.phase==='air',site:a.index})
  const pay=p.evil?0:a.index>=8?180:100
  s.credits+=pay
  record(s,a.name+' destroyed'+(pay?'   +'+pay+' CR':''))
 }
}
function reload(p,amount,time,cap,period,dt){
 if(p[amount]>=cap){p[time]=0;return}
 p[time]=max(0,p[time]-dt)
 if(!p[time]){p[amount]++;if(p[amount]<cap)p[time]=period}
}
function launch(s,p,heavy,target){
 const v=facing(p),side=(heavy?p.torpedoes:p.missiles)%2?1:-1
 const speed=heavy?205:262
 const m={id:++s.uid,owner:p.id,evil:p.evil,target:target?.id??null,heavy,life:heavy?3.3:4,
  x:p.x+Math.cos(p.yaw)*side*1.55,y:p.y-.52,z:p.z-Math.sin(p.yaw)*side*1.55,
  vx:v.x*speed,vy:v.y*speed,vz:v.z*speed}
 const amount=heavy?'torpedoes':'missiles',time=heavy?'torpedoTime':'missileTime'
 p[amount]--;if(!p[time])p[time]=heavy?18:12
 p.lastCooldown=p.launcher=heavy?1.45:.76;p.queued=0
 s.ordnance.push(m);emit(s,{kind:'launch',source:p.id,heavy})
}
export function equipment(s,p,k,dt,hurt){
 const [capM,capT]=capacities(s)
 reload(p,'missiles','missileTime',capM,12,dt)
 reload(p,'torpedoes','torpedoTime',capT,18,dt)
 p.launcher=max(0,p.launcher-dt);p.gunnerTime=max(0,p.gunnerTime-dt)
 const front=facing(p)
 let best=null,score=-Infinity,rear=null,range=170
 for(const a of [...s.bots,...s.pilots]){
  if(!enemy(p,a))continue
  const d=dist(p,a),align=dot(p,a,front)
  if(!a.part&&align<-.35&&d<range&&s.gunner&&!p.evil&&clearSky(s,p,a)){rear=a;range=d}
  const rank=align+(a.id===p.lockId ? .025 : 0)-d*.00008
  if(d<=480&&align>(a.id===p.lockId ? .88 : .94)&&rank>score&&clearSky(s,p,a)){score=rank;best=a}
 }
 p.gunnerId=rear?.id??null
 if(rear&&!p.gunnerTime){
  p.gunnerTime=.34;p.gunnerShot=s.time
  emit(s,{kind:'gunner',source:p.id,start:at(p),end:at(rear)})
  hurt(s,rear,12,p.id)
 }
 if(p.lockId!==best?.id){p.lockTime=0;p.lockId=best?.id??null}
 const was=p.lockTime
 if(best)p.lockTime=min(1,p.lockTime+dt/.62)
 if(was<1&&p.lockTime===1)emit(s,{kind:'lock',source:p.id})
 p.queued=max(0,p.queued-dt)
 if(k.missile&&p.missiles)p.queued=1.8
 if(k.torpedo&&p.torpedoes&&!p.launcher){
  // A torpedo follows the barrel. Small aim correction helps with rooftops.
  let site=null,bestDot=.996
  for(const a of hostileSites(s,p)){
   const n=dot(p,a,front)
   if(n>bestDot&&dist(p,a)<610&&clearSky(s,p,a)){site=a;bestDot=n}
  }
  launch(s,p,true,site)
 }else if(p.queued&&p.missiles&&p.lockTime===1&&best&&!p.launcher)launch(s,p,false,best)
 k.missile=k.torpedo=false
}
function burst(s,m,p,direct,hurt){
 const heavy=m.heavy,blast=heavy?36:15,amount=(heavy?235:128)*(s.rack?1.25:1)
 emit(s,{kind:'burst',...at(m),big:true,impact:true,heavy})
 for(const a of [...s.bots,...s.pilots]){
  if(!enemy(p,a))continue
  const strength=a===direct?1:clamp(1-dist(m,a)/blast,0,1)*.78
  if(strength>0){hurt(s,a,Math.round(strength*amount),p.id);p.hit=s.time}
 }
 for(const a of hostileSites(s,p)){
  const f=direct===a||a.id===direct?.id?1:max(0,1-dist(m,a)/blast)
  if(f>0)damageSite(s,p,a,Math.ceil(amount*f))
 }
}
export function flyOrdnance(s,dt,hurt){
 for(const m of s.ordnance){
  const p=s.pilots.find(a=>a.id===m.owner)
  if(!p){m.life=0;continue}
  const units=[...s.bots,...s.pilots].filter(a=>enemy(p,a)),buildings=hostileSites(s,p)
  const target=m.heavy?buildings.find(a=>a.id===m.target):units.find(a=>a.id===m.target)
  const speed=m.heavy?205:262
  if(target){
   const d=dist(m,target)||1,f=m.heavy?1:min(1,dt*(9+550/d))
   m.vx+=((target.x-m.x)*speed/d-m.vx)*f;m.vy+=((target.y-m.y)*speed/d-m.vy)*f;m.vz+=((target.z-m.z)*speed/d-m.vz)*f
   const scale=speed/(hypot(m.vx,m.vy,m.vz)||speed)
   m.vx*=scale;m.vy*=scale;m.vz*=scale
  }
  const v={x:m.vx/speed,y:m.vy/speed,z:m.vz/speed}
  let step=speed*dt,direct=null
  for(const a of buildings){
   const d=siteDepth(a,m,v)
   if(d<=step){step=d;direct=a}
  }
  for(const a of units){
   const f=clamp((a.x-m.x)*v.x+(a.y-m.y)*v.y+(a.z-m.z)*v.z,0,step)
   if(hypot(m.x+v.x*f-a.x,m.y+v.y*f-a.y,m.z+v.z*f-a.z)<(a.part?9:a.leader?13:5)){step=f;direct=a}
  }
  m.x+=v.x*step;m.y+=v.y*step;m.z+=v.z*step;m.life-=dt
  if(direct||s.phase==='air'&&m.y<=max(-1,altitude(m.x,m.z,s.world))){
   burst(s,m,p,direct,hurt);m.life=0
  }
 }
 s.ordnance=s.ordnance.filter(m=>m.life>0)
}
