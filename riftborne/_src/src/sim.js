import {rack,fireRocket} from './battery.js'
import {drop,recover} from './salvage.js'
import {advanceStrike,exitGate,pulse,intercept,coreReach} from './strike.js'
import {equipment,flyOrdnance,damageSite} from './ordnance.js'
import {hostileSites,siteDepth} from './sites.js'
import {throttle,moveSpace,flightMode,moveAir,nextGate,gateCheck,startAir,safeY,altitude} from './flight.js'
import {command,clamp,dist,groundDist,relay,pad,worlds,guns,isAllied,secure,mark,record,deploy,raid,encounter,hullMax,guardMax,capture,facing,threatened,space} from './campaign.js'
const {sin,cos,min,max,hypot}=Math
const wrap=x=>Math.atan2(sin(x),cos(x))
const aim=(p,a)=>({yaw:Math.atan2(p.x-a.x,p.z-a.z),pitch:Math.asin(clamp((a.y-p.y)/(dist(p,a)||1),-1,1))})
const hostile=(p,a)=>p.evil!==a.evil&&a.hp>0&&!a.dead
const live=s=>[...s.pilots,...s.bots].filter(a=>a.hp>0&&!a.dead)
const point=(p,v,t)=>({x:p.x+v.x*t,y:p.y+v.y*t,z:p.z+v.z*t})
export const entry={x:38,y:-35,z:-204}
export const cacheSpot={x:-6.5,z:-8,y:1}
function emit(s,event){s.events.push({...event,id:++s.uid,at:s.time})}
function repel(p,o,rad){
 let x=p.x-o.x,z=p.z-o.z,d=hypot(x,z)
 if(d<rad){p.x=o.x+(d?x/d:1)*rad;p.z=o.z+(d?z/d:0)*rad}
}
function collide(p,obs){
 const r=hypot(p.x,p.z)
 if(r>51){p.x*=51/r;p.z*=51/r}
 for(const o of obs)if(p.y<o.h+1.62)repel(p,o,o.r+.48)
 repel(p,pad,4.7)
}
function obstruction(p,v,limit,obs){
 const flat=v.x*v.x+v.z*v.z
 if(flat<.000001)return limit
 for(let o of obs){
  let x=o.x-p.x,z=o.z-p.z,t=(x*v.x+z*v.z)/flat
  if(t<0||t>limit+o.r)continue
  let m=o.r*o.r-(x-v.x*t)**2-(z-v.z*t)**2
  if(m<0)continue
  let near=max(0,t-Math.sqrt(m/flat))
  if(p.y+v.y*near<o.h)limit=min(limit,near)
 }
 return limit
}
function hurt(s,p,dmg,source){
 if(p.dead||p.hp<=0||s.match&&p.protection>s.time)return
 const shooter=s.bots.find(a=>a.id===source)||s.pilots.find(a=>a.id===source)
 if(p.part===3&&(!shooter||dist(p,shooter)>coreReach))return
 p.attacker=shooter?{id:source,x:shooter.x,y:shooter.y,z:shooter.z}:null
 const absorbed=min(dmg,p.shield||0)
 if(absorbed){p.shield-=absorbed;dmg-=absorbed}
 if(flightMode(s)&&!p.ai){
  p.shieldAt=s.time;p.absorbed=absorbed;p.penetration=dmg
  emit(s,{kind:'shield',source:p.id,absorbed,broken:absorbed>0&&p.shield<=0})
 }
 p.hp=max(0,p.hp-dmg);p.hurt=s.time
 if(!s.colony&&flightMode(s)&&!p.evil&&(p.ai||p.id===0))s.hulls[p.ai?p.type:s.ship]=Math.max(1,p.hp)
 if(!p.hp){
  emit(s,{kind:'burst',power:p.role==='walker'?6.6:undefined,x:p.x,y:p.y,z:p.z,big:flightMode(s),leader:!!p.leader,velocity:{x:p.vx||0,y:p.vy||0,z:p.vz||0}})
  if(p.ai){
   if(p.evil){drop(s,p);s.kills++;if(!s.operation)s.credits+=flightMode(s)?120:75}
   else if(!s.colony)s.hulls[p.type]=1
  }else{
   p.dead=4.2
   if(p.id===0){if(threatened(s))s.raid.left=Math.max(0,s.raid.left-35);s.falls++;s.credits=max(0,s.credits-100);if(!s.colony&&flightMode(s))s.hulls[s.ship]=Math.ceil(hullMax(s)*.7)}
  }
  let killer=s.pilots.find(a=>a.id===source)
  if(killer)killer.score++
  // An automatic gun can free an engineer, but cannot lead them home.
  if(s.colony?.front&&p.carrier>=0&&s.colony.people[p.carrier]){
   s.colony.people[p.carrier].needsGuide=!killer&&s.colony.order!==2
  }
 }
}
export function nearest(s,p,byAim=false){
 let d=Infinity,t=null,v=facing(p)
 for(let a of live(s)){
  if(!hostile(p,a)||!!p.under!==!!a.under)continue
  let r=dist(a,p),score=byAim?1-((a.x-p.x)*v.x+(a.y-p.y)*v.y+(a.z-p.z)*v.z)/(r||1)+r*.0005:r
  if(score<d){d=score;t=a}
 }
 return t
}
function fire(s,p,obs,sky,damageNow=hurt){
 const g=sky?0:p.gun,v=facing(p),range=sky?620:[112,4.8,32,160,100][g]
 const buildings=hostileSites(s,p)
 let limit=sky?range:obstruction(p,v,range,obs.filter(o=>!buildings.some(a=>a.index===o.site)))
 let building=null
 for(const a of buildings){
  const d=siteDepth(a,p,v)
  if(d<limit){building=a;limit=d}
 }
 if(s.phase==='air'){
  for(let d=5;d<limit;d+=5)if(p.y+v.y*d<altitude(p.x+v.x*d,p.z+v.z*d)){limit=d;building=null;break}
 }
 let t=null,depth=limit,nearestOffset=Infinity
 const spread=g===2&&s.colony?[]:null
 for(let a of live(s)){
  if(!hostile(p,a)||!!p.under!==!!a.under)continue
  let x=a.x-p.x,y=a.y-p.y,z=a.z-p.z,along=x*v.x+y*v.y+z*v.z
  if(along<=0||along>limit)continue
  let r=hypot(x-v.x*along,(y-v.y*along)*(sky?1:.67),z-v.z*along)
  let len=sky?(a.part?8.7:a.leader?12:3.9)+along*.026:(a.role==='walker'?1:0)+[.78+along*.021,2.9,1.4+along*.17,.8+along*.018,1.29+along*.051][g]
  if(spread&&r<len)spread.push({a,along})
  if(r<len&&(r/len+along*.0005)<nearestOffset){
   t=a;depth=along;nearestOffset=r/len+along*.0005
  }
 }
 if(g===4&&s.colony){fireRocket(s,p,v,t,limit);return}
 p.firingAt=t?.id??null;p.shot=s.time;p.cool=sky?.135:[.175,.42,.61,.86][g]
 p.heat+=sky?.088:[.123,0,.32,.41][g]
 if(p.heat>=1){p.jam=1.35;p.heat=1}
 if(t){
  let damage=sky?(14+4.2*s.laser+s.ship*1.6)*clamp(1.5-depth/170,.42,1):[25,105,84,118][g]
  damageNow(s,t,damage,p.id);p.hit=s.time
 }
 if(!t&&building)damageSite(s,p,building,sky?17+s.laser*4:[13,18,27,48][g])
 if(spread){
  const others=spread.filter(entry=>entry.a!==t).sort((a,b)=>a.along-b.along)
  for(let i=0;i<4;i++){
   const yaw=p.yaw+[-.17,.17,-.086,.086][i],tilt=p.pitch+(i<2?-.028:.035)
   const dir={x:-sin(yaw)*cos(tilt),y:sin(tilt),z:-cos(yaw)*cos(tilt)}
   const side=others[i]?.a
   if(side)hurt(s,side,42,p.id)
   const end=side?{x:side.x,y:side.y,z:side.z}:point(p,dir,obstruction(p,dir,range,obs))
   emit(s,{kind:'ray',secondary:true,source:p.id,evil:p.evil,start:{x:p.x,y:p.y,z:p.z},end,hit:!!side,big:false,g})
  }
 }
 const end=t?{x:t.x,y:t.y,z:t.z}:point(p,v,depth)
 emit(s,{kind:g===1?'arc':'ray',source:p.id,evil:p.evil,start:{x:p.x,y:p.y,z:p.z},end,hit:!!t||!!building,big:sky,g})
}
function control(s,p,k,dt,obs,sky,volley=null){
 if(p.dead>0){
  p.dead=max(0,p.dead-dt)
  if(!p.dead)deploy(s,p)
  return
 }
 const d=s.time-p.hurt
 if(d>(sky&&s.barrier?2.8:p.regen||4))p.shield=min(sky?guardMax(s):p.guard||50,p.shield+dt*(sky?s.barrier?18:12:7))
 if(!sky&&d>8)p.hp=min(p.vital||100,p.hp+dt*3)
 if(sky&&s.droid&&!p.evil&&d>2.4)p.hp=min(hullMax(s),p.hp+dt*3.8)
 if(sky&&p.id===0&&!s.colony)s.hulls[s.ship]=p.hp
 p.cool=max(0,p.cool-dt);p.jam=max(0,p.jam-dt);p.heat=max(0,p.heat-dt*(p.jam?.82:.28))
 if(sky){throttle(p,k,dt);if(k.pulse)pulse(s,p);k.pulse=false}
 const turnRate=sky?1+.32*p.agility:1
 // Tapping a site temporarily lines up a bombing pass. Pilot input always wins.
 if(s.phase==='air'){
  if(Number.isInteger(k.designate)){
   const pick=hostileSites(s,p).find(a=>a.index===k.designate)
   if(pick&&dist(pick,p)<560){p.siteAim=pick.index;p.siteUntil=s.time+2.4}
  }
  if(k.dx||k.dy||k.turn||k.tilt||k.flip||k.lock||s.time>=p.siteUntil)p.siteAim=-1
 }
 delete k.designate
 const before=p.yaw
 if(k.flip){p.turnLeft=.32;k.flip=false}
 let halfTurn=0
 if(p.turnLeft>0){
  const fade=q=>.5-.5*cos(Math.PI*q/.32)
  const left=max(0,p.turnLeft-dt)
  halfTurn=Math.PI*(fade(p.turnLeft)-fade(left))
  p.turnLeft=left
 }
 p.yaw=wrap(p.yaw+halfTurn+(k.dx||0)+(k.turn||0)*dt*2.2*turnRate)
 p.pitch=clamp(p.pitch+(k.dy||0)+(k.tilt||0)*dt*1.55*turnRate,-1.52,1.52)
 k.dx=0
 if(!sky&&rack(s).includes(k.gun)&&p.gun!==k.gun){p.gun=k.gun;p.cool=.17;p.heat=0;p.jam=0}
 if(s.phase==='air'&&p.siteAim>=0&&!halfTurn){
  const site=hostileSites(s,p).find(a=>a.index===p.siteAim)
  if(site){
   const target=aim(p,site),angle=wrap(target.yaw-p.yaw),f=1-Math.exp(-dt*11)
   if(Math.abs(angle)<1.22&&dist(site,p)>28){
    p.yaw+=angle*f;p.pitch+=(target.pitch-p.pitch)*f
   }else p.siteAim=-1
  }else p.siteAim=-1
 }
 if(k.lock&&!halfTurn){
  const a=s.operation?.stage==='escape'&&!p.evil?exitGate(s):nearest(s,p,true)||(s.phase==='air'&&!s.colony?nextGate(s):null)
  if(a){
   const target=aim(p,a),f=min(1,dt*(s.operation?.stage==='escape'?9:sky?6.5:8))
   p.yaw+=wrap(target.yaw-p.yaw)*f;p.pitch+=(target.pitch-p.pitch)*f
  }
 }
 if(sky){
  const angle=wrap(p.yaw-before)
  if(s.phase==='air')moveAir(s,p,k,dt,angle)
  else moveSpace(s,p,k,dt,angle)
  equipment(s,p,k,dt,hurt)
 }else{
  const xf=k.strafe||0,fw=k.forward||0,up=k.up||0
  const fast=k.boost&&p.boost>.03&&(fw||xf||up)
  p.boost=clamp(p.boost+dt*(fast?-.29:.14),0,1)
  const speed=6.6*(fast?1.68:1)/max(1,hypot(xf,fw))
  const blend=1-Math.exp(-dt*13)
  p.vx+=((cos(p.yaw)*xf-sin(p.yaw)*fw)*speed-p.vx)*blend
  p.vz+=((-cos(p.yaw)*fw-sin(p.yaw)*xf)*speed-p.vz)*blend
  p.x+=p.vx*dt;p.z+=p.vz*dt
  p.moving=clamp(hypot(p.vx,p.vz)/6,0,1.6)
  p.reverse=fw<-.08
  if(up>0&&p.y<=1.7)p.vy=6.4
  p.vy-=dt*18;p.y=max(1.7,p.y+p.vy*dt)
  if(p.under){
   p.x=clamp(p.x,-13.55,-10.45);p.z=clamp(p.z,-31.5,-15);p.y=-6.3;p.vy=0
  }else collide(p,obs)
  if(!p.evil&&s.cache>0&&groundDist(p,cacheSpot)<2.8){
   if(!s.guns.includes(s.cache))s.guns.push(s.cache)
   mark(s,guns[s.cache]+' recovered');p.gun=s.cache;s.cache=-1
  }
 }
 k.dy=0;k.gun=-1
 // Remember one early tap. Never extend a held trigger past release,
 // swap the requested weapon, auto-fire on respawn or skip a cooldown.
 const tool=sky?'ship':p.gun
 if(p.tapUntil!=null&&(p.tapUntil<s.time||p.tapTool!==tool||p.jam||p.dead)){
  delete p.tapUntil;delete p.tapTool
 }
 if(k.tap&&!p.jam&&p.cool>0&&p.cool<=.15){
  p.tapUntil=s.time+.17;p.tapTool=tool
 }
 if((k.fire||k.tap||p.tapUntil!=null)&&!p.cool&&!p.jam){
  delete p.tapUntil;delete p.tapTool
  if(volley)volley.push(p)
  else fire(s,p,obs,sky)
 }
 k.tap=false
}
// Two ships circling each other have no anchor, so a dogfight could slide past
// the patrol boundary where no pilot can follow. Keep it around the squad.
const dogfight=150
function ai(s,b,dt,obs,sky){
 if(!b.hp||b.part)return
 const t=nearest(s,b),target=t||s.pilots[0],n=b.seed,u=s.time
 let x,y,z
 if(sky){
  const a=u*(.22+.023*n)+n*2
  x=target.x+sin(a)*(t?44+3*n:21)
  y=target.y+cos(n+u*.35)*(t?16:4)
  z=target.z+(t?cos(a)*42-26:-28)
 }else{
  x=target.x+sin(n*3+u*.66)*(6+n)
  z=target.z+cos(n*2+u*.35)*(9+n)-4;y=1.3
 }
 if(s.phase==='air'){
  const off=b.evil?60:20,side=b.seed%2===0?1:-1
  const lead=b.evil?100+sin(u*.6)*80:30+cos(u*.53)*8
  const home=b.evil?target:s.pilots[0]
  // Scouts commit to a heading and react late. Mirroring every turn kept them
  // permanently off the nose, so a pilot who tracked one circled forever.
  if(b.evil)b.course=b.course===undefined?home.yaw:b.course+wrap(home.yaw-b.course)*min(1,1.1*dt)
  const theta=b.evil?b.course+.52*sin(u*.71+b.seed):home.yaw
  x=home.x-sin(theta)*lead+side*off*cos(theta)
  z=home.z-cos(theta)*lead-side*off*sin(theta)
  y=max(safeY(x,z,s.world)+12,home.y+(b.evil?12*sin(u*.61):4+cos(u*1.1)*4))
 }
 if(b.leader){z=target.z-95;y=target.y+18*sin(u*.4);x=target.x+64*sin(u*.215)}
 if(s.phase==='orbit'){
  const home=s.pilots.reduce((a,p)=>dist(p,b)<dist(a,b)?p:a),away=hypot(x-home.x,y-home.y,z-home.z)
  if(away>dogfight){
   const f=dogfight/away
   x=home.x+(x-home.x)*f;y=home.y+(y-home.y)*f;z=home.z+(z-home.z)*f
  }
 }
 let length=hypot(x-b.x,y-b.y,z-b.z)||1, step=min(1,(s.phase==='air'?(b.evil?74:130):sky?22:2.35)*dt/length)
 b.x+=(x-b.x)*step;b.z+=(z-b.z)*step;b.y+=(y-b.y)*step
 if(s.phase==='air')b.y=max(b.y,safeY(b.x,b.z,s.world))
 if(!sky)collide(b,obs)
 b.moving=min(1,length*.7)
 let a=s.phase==='air'&&!b.evil&&!t?target:aim(b,target);b.yaw+=wrap(a.yaw-b.yaw)*min(1,6*dt);b.pitch=a.pitch
 b.cool-=dt
 if(t&&b.cool<=0&&dist(t,b)<(sky?280:58)&&s.grace<=0){
  const sp=sky?68:24,len=dist(b,t)/sp,miss=(sky?2.5:.68)*sin(u*11+n)
  let v={x:t.x-b.x+miss,y:t.y-b.y+miss*.29,z:t.z-b.z-miss*.6}
  let f=sp/(hypot(v.x,v.y,v.z)||1)
  s.bolts.push({id:++s.uid,owner:b.id,target:t.id,evil:b.evil,x:b.x,y:b.y,z:b.z,vx:v.x*f,vy:v.y*f,vz:v.z*f,life:len+.42})
  b.firingAt=t.id;b.shot=u;b.cool=(b.leader?.51:sky?1.21:1.7)+.47*(1+cos(n+u))-.064*s.world
 }
}
function projectiles(s,dt,obs,sky){
 for(let m of s.bolts){
  m.life-=dt;m.x+=m.vx*dt;m.y+=m.vy*dt;m.z+=m.vz*dt
  if(s.phase==='air'&&m.y<altitude(m.x,m.z,s.world)){m.life=0;continue}
  if(!sky&&obs.some(o=>m.y<o.h&&groundDist(m,o)<o.r)){m.life=0;continue}
  for(let p of live(s))if(hostile(m,p)&&dist(m,p)<(sky?3.7:.88)){
   if(!sky&&p.gun===1&&s.time-p.shot<.36){
    m.evil=p.evil;m.target=m.owner;m.owner=p.id;m.vx*=-1;m.vy*=-1;m.vz*=-1;m.life=2.7
   }else{hurt(s,p,sky?(m.evil?11:18):10,m.owner);m.life=0}
   break
  }
 }
 s.bolts=s.bolts.filter(m=>m.life>0)
}
// A second wave arrives from the planet's limb once the patrol breaks.
function commandWing(s){
 const p=s.pilots[0],count=1+Math.floor(s.world/2)+Math.floor(s.pilots.length/2)
 s.wave=1
 for(let j=0;j<count;j++){
  const leader=!j,hp=leader?410+s.world*72:120+s.world*12
  s.bots.push({id:++s.uid,evil:true,ai:true,leader,x:p.x+Math.sin(j*2)*58,y:p.y+22-j*11,z:p.z-156-j*8,yaw:Math.PI,pitch:0,hp,max:hp,seed:7+j,cool:1+j*.52,shot:-100,hurt:-100})
 }
 mark(s,'Veyr strike leader inbound  /  Close range for full damage')
}
function threats(s,dt){
 if(s.won)return
 if(s.raid){
  if((s.raid.left-=dt)<=0){
   const i=s.raid.world;s.owners[i]=0;s.cleared[i]=false;s.raid=null
   if(s.world===i&&['ground','orbit'].includes(s.phase))encounter(s,s.phase)
   record(s,worlds[i][0]+' fell to the Veyr. Reclaim its relay.')
  }
 }else if(s.nextRaid>0&&(s.nextRaid-=dt)<=0){
  let options=s.owners.flatMap((o,i)=>o&&i!==s.world?[i]:[])
  const sent=options.length?raid(s,options[s.defended%options.length]):!isAllied(s)||raid(s,s.world)
  // The fleet cannot launch while the lead pilot is down. Try again shortly.
  if(!sent)s.nextRaid=5
 }
}
export function tick(s,inputs,dt,obstacles=[]){
 s.time+=dt;s.grace=max(0,s.grace-dt)
 s.events=s.events.filter(e=>s.time-e.at<(e.kind==='burst'?2.1:1))
 if(!s.operation&&!s.match)threats(s,dt)
 if(s.phase==='seated'){
  // A parked pilot can look around without moving the character waiting outside.
  for(const p of s.pilots){
   const k=inputs[p.id]||{}
   p.pan=clamp((p.pan||0)+(k.dx||0)+(k.turn||0)*2.2*dt,-1.5,1.5)
   p.lean=clamp((p.lean||0)+(k.dy||0)+(k.tilt||0)*1.55*dt,-.73,1.05)
   k.dx=k.dy=0
  }
  return
 }
 if(!['orbit','ground','air'].includes(s.phase)){
  if(s.timer>0&&(s.timer-=dt)<=0){
   if(s.phase==='board')s.phase='seated'
   else if(s.phase==='lift'||s.phase==='descent'){encounter(s,'air');startAir(s);mark(s,'Fly the gold ring or torpedo the red silo')}
   else if(s.phase==='launch'||s.phase==='climb')encounter(s,'orbit')
   else if(s.phase==='land'||s.phase==='approach')encounter(s,'ground')
   else {s.world=s.trip;encounter(s,'orbit')}
  }
  return
 }
 let sky=flightMode(s),obs=sky?[]:[...obstacles.filter(o=>o.site===undefined||s.integrity[s.world][o.site]>0),{...pad,h:2.36,r:3.75}]
 // Finish everyone's movement, then resolve all simultaneous primary shots
 // against the same living targets. Controller order cannot cancel a reply.
 const volley=s.match?[]:null
 for(let p of s.pilots)control(s,p,inputs[p.id]||{},dt,obs,sky,volley)
 if(volley?.length){
  const hits=[]
  for(const p of volley)fire(s,p,obs,sky,(_s,target,damage,id)=>hits.push({target,damage,id}))
  for(const h of hits)hurt(s,h.target,h.damage,h.id)
 }
 for(let b of s.bots)ai(s,b,dt,obs,sky)
 if(sky&&s.pilots.some(p=>p.fieldUntil>s.time))intercept(s)
 if(sky&&s.ordnance.length)flyOrdnance(s,dt,hurt)
 projectiles(s,dt,obs,sky)
 s.bots=s.bots.filter(b=>b.hp>0)
 if(sky&&s.pods.length)recover(s,dt)
 if(s.match)return
 if(s.operation){advanceStrike(s,hurt);return}
 if(s.phase==='air'){gateCheck(s,record,dt);return}
 if(!s.bots.some(b=>b.evil)){
  if(sky&&s.cleared[s.world]&&dist(s.pilots[0],entry)<23){command(s,'use');return}
  if(sky&&!s.cleared[s.world]&&!s.wave){commandWing(s);return}
  if(sky&&!s.cleared[s.world]){
   s.cleared[s.world]=true
   if(threatened(s)){
    s.raid=null;s.defended++;s.credits+=900
    record(s,'Raid repelled  /  +900 CR')
    if(s.owners.every(Boolean)){s.won=true;record(s,'Six gates restored. The fleet is coming home.')}
    else s.nextRaid=260
   }else{record(s,'Blockade broken  /  Land to take the relay');s.credits+=250}
  }else if(!sky&&!isAllied(s)){
   let inside=s.pilots.filter(p=>!p.dead&&groundDist(p,relay)<5)
   const taking=inside.some(p=>!p.evil)&&!inside.some(p=>p.evil)
   s.progress=clamp(s.progress+dt*(taking?.23:-.09),0,1)
   if(s.progress>=1)capture(s)
  }
 }
}

export {control,hurt,projectiles,obstruction,collide}
