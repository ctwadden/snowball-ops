import {dist,bearing,wrap,sight,clamp,floor} from './fields.mjs'
import {ally,side} from './teams.mjs'

export const homeHeli=(g,i)=>g.vehicles.find(v=>v.type==='heli'&&Math.sign(v.oz)===side(i))
export function scramble(g,a,p,log){
 const v=homeHeli(g,a.i)
 if(!v||v.driver>=0||v.respawn||v.patrol||v.nextPatrol>g.time){
  log(g,'message',a.i,{text:'Helicopter unavailable'});return
 }
 v.patrol={i:a.i,x:p.x,z:p.z,since:g.time,until:0,next:0,burst:0}
 v.nextPatrol=g.time+90
 log(g,'sortie',a.i,{x:p.x,z:p.z})
}
export function flightStep(g,dt,{damage,eye,log,concealed,sheltered}){
 for(const v of g.vehicles){
  const m=v.patrol
  if(!m)continue
  if(v.respawn||v.driver>=0){delete v.patrol;continue}
  const returning=m.until&&g.time>=m.until
  const ang=g.time*.45+Math.PI*(m.i%2)
  const dest=returning?{x:v.ox,z:v.oz}:!m.until?m:{x:clamp(m.x+20*Math.sin(ang),4-g.span,g.span-4),z:clamp(m.z+20*Math.cos(ang),-196,196)}
  const d=dist(v,dest)
  if(returning&&d<.6){
   v.y=Math.max(0,v.y-11*dt)
   if(!v.y){Object.assign(v,{x:v.ox,z:v.oz,speed:0,yaw:v.oz>0?0:Math.PI});delete v.patrol;log(g,'message',m.i,{text:'Pilot landed · Helicopter available'})}
   continue
  }
  v.y=Math.min(32,v.y+dt*12)
  if(v.y<31)continue
  if(!m.until&&d<8){m.until=g.time+30;m.next=g.time+.95}
  v.speed=Math.min(d/dt,returning||!m.until?39:14)
  const f=v.speed*dt/Math.max(.001,d)
  v.x+=(dest.x-v.x)*f;v.z+=(dest.z-v.z)*f
  const target=!returning&&m.until&&g.players.filter(b=>!b.off&&!b.dead&&!b.shield&&!ally(m.i,b.i)&&dist(m,b)<55&&!concealed(v,b)&&!sheltered(g,b)&&sight(g,v,b,v.y+1.3,eye(b)-.12)).sort((a,b)=>dist(m,a)-dist(m,b))[0]
  v.yaw+=clamp(wrap(bearing(v,target||dest)-v.yaw),-dt*3,dt*3)
  if(!target||g.time<m.next)continue
  const hit=Math.random()<.36
  m.burst=(m.burst+1)%3;m.next=g.time+(m.burst?.16:2.1)
  log(g,'squadFire',m.i,{x:v.x,y:v.y+1.3,z:v.z,X:target.x+(hit?0:2),Y:eye(target)-.15,Z:target.z+(hit?0:1.5)})
  if(hit)damage(g,target.i,10,m.i,'Air support',v)
 }
}
export function airTarget(g,a,other){
 let best=other,score=b=>Math.abs(wrap(bearing(a,b)-a.yaw))+Math.abs(Math.atan2(b.y+1.4-a.y-1.5,dist(a,b))-a.pitch)
 for(const [ride,v] of g.vehicles.entries())if(v.patrol&&!ally(a.i,v.patrol.i)&&!v.respawn&&(!best.air||score(v)<score(best)))
  best={...v,i:100+ride,air:true,ride,flight:v.patrol.since}
 return best
}
export function covert(a,b){
 if(!b.knife||b.scan||b.dead||b.ride>=0||!b.silent||a.ir||a.thermal&&a.aim)return false
 return Math.abs(wrap(bearing(a,b)-(a.yaw||0)))>1.48
}
export function stab(g,a,c,damage,log,hurt){
 a.shield=a.camo=a.blend=0;a.seq=c.seq||0;a.cd=.68;a.swing=.39
 const viable=b=>!ally(a.i,b.i)&&!b.dead&&!b.off&&b.hp>0&&!b.shield&&!(b.ride>=0)&&!b.air&&Math.abs(b.y-a.y)<1.25&&dist(a,b)<2.45&&Math.abs(wrap(bearing(a,b)-a.yaw))<.84&&sight(g,a,b,a.y+(a.prone?.4:a.low?.7:1.24),b.y+(b.prone?.4:b.low?.7:1.16))
 const b=[...g.players,...g.squad].filter(viable).sort((u,v)=>dist(a,u)-dist(a,v))[0]
 const rear=b&&Math.abs(wrap(bearing(b,a)-b.yaw))>2.19
 log(g,'slash',a.i,{rear:!!rear,hit:!!b})
 if(!b)return
 if(b.slot!=null)hurt(g,b,rear?b.hp:44,log)
 else damage(g,b.i,44,a.i,rear?'Silent takedown':'Knife',a,false,rear)
}
export function collapse(g,h,i,damage,log,hurt){
 const inside=a=>Math.abs(a.x-h.x)<h.w+.2&&Math.abs(a.z-h.z)<h.d+.2&&a.y<=(h.levels?4*h.levels:4.6)+.6&&!a.air
 for(const a of g.players)if(!a.dead&&!a.off&&inside(a)&&!ally(a.i,i)&&a.ride<0){
  damage(g,a.i,150,i,'Building collapse',h,false,true)
 }
 for(const q of g.squad)if(!ally(q.i,i)&&inside(q))hurt(g,q,q.hp,log)
 h.repair=g.time+3.1
}
export function repair(g){
 for(const h of [...g.huts,...g.halls]){
  if(!h.repair||g.time<h.repair)continue
  if([...g.players,...g.squad,...g.vehicles,g.yeti].some(a=>a&&!a.dead&&!a.off&&!a.respawn&&a.y<=(h.levels?4*h.levels:4.6)+1&&Math.abs(a.x-h.x)<h.w+(a.type?3:1)&&Math.abs(a.z-h.z)<h.d+(a.type?3:1)))continue
  g.structure(h.id,h.maxHP,!!h.levels)
  h.repair=0
 }
}
