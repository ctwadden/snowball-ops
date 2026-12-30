import {damageSite} from './outposts.mjs'
import {dist,ray,sight,clamp,floor,vehicleName,extent,radius} from './fields.mjs'
import {hurtTrooper} from './support.mjs'

// The offsets are in the hull's local frame so a planted charge follows turns and takeoff.
function follow(p,v){
 const s=Math.sin(v.yaw),c=Math.cos(v.yaw)
 p.x=v.x+c*p.u-s*p.w;p.z=v.z+c*p.w+s*p.u;p.y=v.y+p.h
}
function contact(g,p,log){
 for(const [n,v] of g.vehicles.entries()){
  if(v.respawn||dist(p,v)>4)continue
  const tank=v.type==='tank',heli=v.type==='heli'
  const s=Math.sin(v.yaw),c=Math.cos(v.yaw),dx=p.x-v.x,dz=p.z-v.z
  let u=c*dx+s*dz,w=c*dz-s*dx,h=p.y-v.y
  const W=tank?2.05:heli?1.38:.72,D=tank?3.05:heli?2.53:1.54,H=tank?2.68:heli?2.86:1.37
  if(Math.abs(u)>W||Math.abs(w)>D||h>H||h<0)continue
  if(!p.sticky){p.at=g.time;return true}
  if(Math.abs(u)/W>Math.abs(w)/D)u=(Math.sign(u)||1)*(tank?2.22:W)
  else w=(Math.sign(w)||1)*(tank?(w>0?2.9:3.1):D)
  Object.assign(p,{u,w,h:clamp(h,.52,tank?1.26:heli?1.7:.83),mount:n,rest:true})
  follow(p,v)
  log(g,'message',p.i,{text:'C4 attached · '+vehicleName[v.type]+' · Tap Detonate'})
  return true
 }
 return false
}
export function toss(g,a,c,eye,log){
 const planted=g.bombs.find(p=>p.sticky&&p.i===a.i)
 if(c.plastic&&planted){
  if(g.time>=planted.at&&!(a.ride>=0&&a.ride===planted.mount))planted.trigger=true
  return
 }
 if(a.ride>=0||g.time<a.throwAt||a.shield||a.freeze)return
 const sticky=!!c.plastic
 if(sticky?!a.charges:!a.frags)return
 if(sticky)a.charges--;else a.frags--
 const speed=sticky?13:20,angle=clamp(a.pitch+(sticky?.1:.085),-1.35,1.49)
 const v=speed*Math.cos(angle)
 const p={i:a.i,sticky,x:a.x,y:eye(a)-.18,z:a.z,vx:Math.sin(a.yaw)*v,vz:-Math.cos(a.yaw)*v,vy:speed*Math.sin(angle),
  at:g.time+(sticky?.45:1.8),mount:-1,rest:false}
 a.throwAt=g.time+.66;a.cd=Math.max(a.cd,.38);a.camo=a.blend=0;a.last=g.time
 g.bombs.push(p)
 log(g,'toss',a.i,{x:a.x,y:p.y,z:a.z,sticky})
}
function travel(g,p,dt,log){
 p.vy-=16*dt
 const speed=Math.hypot(p.vx,p.vy,p.vz),d=speed*dt
 if(!speed)return
 const dx=p.vx/speed,dy=p.vy/speed,dz=p.vz/speed,hit={}
 const length=ray(g,p.x,p.y,p.z,dx,dy,dz,d,.085,hit)
 const step=length<d?Math.max(0,length-.025):length
 p.x+=step*dx;p.y+=step*dy;p.z+=step*dz
 const land=floor(p.x,p.z,g.map)+.115
 if(contact(g,p,log))return
 if(!p.sticky){
  for(const b of g.players)if(b.i%2!==p.i%2&&!b.dead&&b.ride<0&&dist(p,b)<.62&&p.y>b.y&&p.y<b.y+(b.low?1.1:2))p.at=g.time
 }
 if(p.y<=land||length<d||Math.abs(p.x)>=radius||Math.abs(p.z)>=extent){
  let axis=Math.abs(hit.face)||2
  if(p.y<=land){p.y=land;axis=2}
  if(Math.abs(p.x)>=radius||Math.abs(p.z)>=extent||p.sticky||speed<4||p.bounced){p.rest=true;return}
  p.bounced=true
  p.vx*=axis===1?-.26:.31;p.vz*=axis===3?-.26:.31;p.vy*=axis===2?-.28:.36
 }
}
function explode(g,p,{log,damage,destroy}){
 const kind=p.sticky?'C4':'Grenade'
 log(g,'burst',p.i,{x:p.x,y:p.y,z:p.z})
 const power=(o,height=1)=>{
  const d=Math.hypot(dist(p,o),p.y-o.y-height)
  if(d>7||!sight(g,p,o,p.y,o.y+height))return 0
  return Math.max(0,Math.round((p.sticky?180:145)*(1-d/7)))
 }
 for(const b of g.players)if(b.i%2!==p.i%2&&b.ride<0&&!b.dead){
  const amount=power(b,b.low?.55:.95)
  if(amount)damage(g,b.i,amount,p.i,kind,p)
 }
 for(const [n,v] of g.vehicles.entries()){
  if(v.respawn||v.driver===p.i)continue
  const amount=n===p.mount?v.max:power(v)
  if(!amount)continue
  if(v.driver>=0)damage(g,v.driver,amount,p.i,kind,p)
  else if((v.hp=Math.max(0,v.hp-amount))===0)destroy(g,v,p.i)
 }
 for(const q of g.squad)if(q.i%2!==p.i%2&&q.hp){
  const amount=power(q)
  if(amount)hurtTrooper(g,q,amount,log)
 }
 damageSite(g,p,p.sticky?200:55,p.sticky?1.6:3,p.i,log)
 const y=g.yeti
 if(y?.hp&&y.owner%2!==p.i%2){
  const amount=power(y,1.3)
  if(amount){
   y.hp=Math.max(0,y.hp-amount);y.hit=.22
   if(!y.hp){y.fall=1.15;log(g,'slain',p.i,{x:y.x,y:y.y+.8,z:y.z})}
  }
 }
}
export function tickBombs(g,dt,hooks){
 if(!g.bombs.length)return
 g.bombs=g.bombs.filter(p=>{
  const v=g.vehicles[p.mount]
  if(v?.respawn||p.sticky&&g.players[p.i].dead)return false
  if(v)follow(p,v)
  else if(!p.rest)travel(g,p,dt,hooks.log)
  if(p.trigger||!p.sticky&&g.time>=p.at){explode(g,p,hooks);return false}
  return true
 })
}
