import {drag as snowDrag} from '../alpine.mjs'
import {blocked,bearing,dist,clamp,floor,sight,path,wrap} from './fields.mjs'
import {command,ordersFor,aid,treating} from './squad.mjs'
import {footstep} from './lodges.mjs'
import {validTarget} from './artillery.mjs'

import {ally,rival as nearestEnemy} from './teams.mjs'
export const accuracy=(range,moving=false)=>clamp(.285-range*.0045,.06,.26)*(moving?.72:1)
// Anchor flanking routes to the first contact, so turning does not spin the formation.
function approach(g,q,b){
 const d=dist(q,b)
 if(d>52){q.wing=null;return b}
 if(!q.slot)return d>22?b:null
 if(!q.wing||dist(q.wing.origin,b)>11||q.wing.id!==b.i){
  const angle=bearing(g.players[q.i],b),sign=q.slot===1?-1:1
  const x=Math.cos(angle)*sign,z=Math.sin(angle)*sign
  q.wing=null
  for(const offset of [17,12,21,8])for(const retreat of [4,11,-6]){
   const point={x:b.x+x*offset+z*retreat*sign,z:b.z+z*offset-x*retreat*sign}
   if(blocked(g,point.x,point.z,.85))continue
   const clear=sight(g,point,b,floor(point.x,point.z,g.map)+1.4,b.y+1.2)
   if(!q.wing||clear)q.wing={...point,id:b.i,origin:{x:b.x,z:b.z}}
   if(clear)return q.wing
  }
 }
 return q.wing&&dist(q,q.wing)>2?q.wing:null
}
const targets=new WeakMap()
import {firePath,insideFire,sample,lengthOf} from './routes.mjs'
export {insideFire}
const canLand=(g,p)=>!blocked(g,p.x,p.z,1.15)&&!g.ceilings.some(o=>Math.abs(o.x-p.x)<o.w+1&&Math.abs(o.z-p.z)<o.d+1)
 &&!g.vehicles.some(o=>!o.respawn&&dist(o,p)<4)&&!g.players.some(o=>dist(o,p)<(o.i===p.i?3:10))
 &&!g.fires.some(s=>insideFire(s,p))
function drop(g,i,target){
 const group=[]
 for(let j=0;j<3;j++){
  let found=false
  search:for(let r of [6,11,15,20,26,33,42])for(let n=0;n<24;n++){
   const theta=j*2.094+n*.262
   const x=target.x+r*Math.cos(theta),z=target.z+r*Math.sin(theta)
   if(!canLand(g,{x,z,i})||group.some(o=>dist(o,{x,z})<5))continue
   group.push({i,slot:j,x,z,y:floor(x,z,g.map)+27+3*j,hp:110,order:"Attack",leader:i,until:g.time+80,yaw:i?Math.PI:0,
    air:true,walk:0,hit:0,next:0,think:0})
   found=true;break search
  }
  if(!found)return []
 }
 return group
}
export function callSupport(g,a,c,log){
 const i=a.i
 if(c.directive)command(g,a,c.directive,log)
 if(validTarget(c.drop,g.span)&&g.dropAt[i]<=g.time){
  const team=drop(g,i,c.drop)
  if(team.length!==3){log(g,'message',i,{text:'No clear drop zone · Choose open snow'});return}
  for(const o of g.players)if(ally(o.i,i))g.dropAt[o.i]=g.time+90;g.squad.push(...team)
  log(g,'drop',i,{x:c.drop.x,z:c.drop.z})
 }
 if(validTarget(c.burn,g.span)&&a.napalm){
  if(g.fires.some(s=>ally(i,s.i))){log(g,'message',i,{text:'Team napalm already active · Charge saved'});return}
  const line=firePath(c.burn,g.span);if(!line.length)return
  a.napalm=false
  const {x,z}=sample(line,lengthOf(line)/2)
  g.fires.push({x,z,i,line,start:g.time+2.4,end:g.time+11.4,next:g.time+2.4,lit:false})
  log(g,'napalm',i,{x,z})
 }
}
export function hurtTrooper(g,q,power,log,head=false){
 if(q.hp<=0)return
 q.hp=Math.max(0,q.hp-power);q.hit=.22;q.lastHit=g.time;q.think=0
 log(g,'trooper',q.i,{head,x:q.x,y:q.y+(head?1.68:1),z:q.z,down:!q.hp})
}
export function supportStep(g,dt,{log,damage,eye,concealed,whiteout,sheltered,destroy,maxHP}){
 g.fires=g.fires.filter(s=>{
  if(g.time>=s.end)return false
  if(g.time<s.next)return true
  if(!s.lit){
   s.lit=true
   for(let d=0;d<=lengthOf(s.line);d+=12){
    const {x,z}=sample(s.line,d);log(g,'burst',s.i,{x,y:floor(x,z,g.map),z})
   }
  }
  s.next+=.5
  const exposed=o=>insideFire(s,o)&&Math.abs(o.y-floor(o.x,o.z,g.map))<2.7&&!sheltered(g,o)
  for(const b of g.players)if(!ally(b.i,s.i)&&exposed(b))damage(g,b.i,18,s.i,'Napalm')
  for(const q of g.squad)if(!ally(q.i,s.i)&&exposed(q))hurtTrooper(g,q,18,log)
  for(const v of g.vehicles)if(!v.respawn&&v.driver<0&&exposed(v)){
   v.hp=Math.max(0,v.hp-18)
   if(!v.hp)destroy(g,v,s.i)
  }
  return true
 })
 for(const q of g.squad){
  if(q.until<=g.time||!q.hp)continue
  let enemy=nearestEnemy(g,q)
  q.hit=Math.max(0,q.hit-dt)
  if(q.air){
   const land=floor(q.x,q.z,g.map)
   q.y=Math.max(land,q.y-6.5*dt)
   if(q.y===land){q.air=false;q.next=g.time+.65+.3*q.slot}
   continue
  }
  // Share the player's cover, visibility and navigation rules.
  if(g.time>=q.think){
   q.think=g.time+.26+q.slot*.035
   const blind=whiteout(g,q)
   const canSee=p=>!blind&&dist(q,p)<65&&sight(g,q,p,q.y+1.5,p===enemy?eye(p)-.18:p.y+.96)
   const visible=g.players.filter(p=>!ally(p.i,q.i)&&!p.dead&&!p.off&&!p.shield&&!concealed(q,p)&&!blind&&dist(q,p)<55&&sight(g,q,p,q.y+1.5,eye(p)-.18)).sort((a,b)=>dist(q,a)-dist(q,b))
   const spotted=!!visible.length
   if(spotted)enemy=visible[0]
   const rival=g.squad.find(p=>!ally(p.i,q.i)&&p.hp>0&&canSee(p))
   targets.set(q,spotted?enemy:rival);q.dir=null;q.waypoint=null
   if(!blind&&(q.retreat||q.hp<=49||q.order!=='Attack'||q.slot===0||q.mark||!concealed(q,enemy)))q.dir=ordersFor(g,q,enemy,spotted,approach,maxHP)
  }
  if(q.slot===0)aid(g,q,dt,maxHP)
  if(q.retreat&&g.time-q.lastHit>5&&(!q.slot||!g.squad.some(o=>o.i===q.i&&!o.slot&&o.hp)))q.hp=Math.min(110,q.hp+dt*6)
  const p=q.healing||q.retreat?null:targets.get(q)
  if(p&&g.players[p.i]===p)enemy=p
  if(p&&p.hp&&!p.dead&&!p.shield){
   q.yaw=bearing(q,p)
   if(q.next<=g.time){
    q.next=g.time+1.12+Math.random()*.82
    const y=p===enemy?eye(p)-.22:p.y+1
    if(whiteout(g,q)||p===enemy&&concealed(q,enemy)||!sight(g,q,p,q.y+1.46,y))continue
    const hit=Math.random()<accuracy(dist(q,p),q.dir!=null)
    log(g,'squadFire',q.i,{slot:q.slot,x:q.x,y:q.y+1.46,z:q.z,X:p.x+(hit?0:1.55*Math.cos(q.yaw)),Y:y+(hit?0:.36),Z:p.z+(hit?0:1.55*Math.sin(q.yaw))})
    if(hit){
     if(p===enemy)damage(g,p.i,5,q.i,'Reinforcements',q)
     else hurtTrooper(g,p,12,log)
    }
   }
  }
  if(q.dir!=null){
   if(q.healing&&dist(q,treating(g,q))<2.6){q.dir=null;continue}
   if(q.waypoint&&dist(q,q.waypoint)<.22){q.think=0;continue}
   if(!p)q.yaw+=clamp(wrap(q.dir-q.yaw),-dt*8,dt*8)
   const pace=dt*snowDrag(g,q)*(q.retreat||q.slot===0&&treating(g,q)?9:7.2+q.slot*.4)
   let dx=Math.sin(q.dir)*pace,dz=-Math.cos(q.dir)*pace
   for(const o of g.squad)if(!q.waypoint&&o!==q&&dist(o,q)<1.4){
    dx+=(q.x-o.x)*dt*2;dz+=(q.z-o.z)*dt*2
   }
   for(const door of g.doors)if(!door.open&&Math.abs(door.base-q.y)<1.5&&dist(q,door)<2.25&&dx*(door.x-q.x)+dz*(door.z-q.z)>0){
    door.open=true;log(g,'door',q.i,{x:door.x,z:door.z})
    for(const t of g.traps)if(g.doors[t.door]===door&&!ally(t.i,q.i)&&t.arm<=0){hurtTrooper(g,q,70,log);t.life=0}
   }
   footstep(g,q,q.x+dx,q.z,.4,blocked,floor)
   footstep(g,q,q.x,q.z+dz,.4,blocked,floor)
   q.walk+=dt*10
  }
 }
 g.squad=g.squad.filter(q=>q.hp>0&&q.until>g.time)
}
// Keep AI targets and pathfinding state on the host.
export function squadState({i,slot,x,y,z,yaw,air,hp,walk,hit,until,order,leader,mark,patient,patientSlot,healing,retreat,lastHit}){
 return {i,slot,x,y,z,yaw,air,hp,walk,hit,until,order,leader,mark,patient,patientSlot,healing,retreat,lastHit}
}
