// Blackwake is an optional, host-authoritative sortie. Only ordinary JSON is
// stored here so a checkpoint can resume halfway through a charged attack.
import {fresh,encounter,mark,record,dist,secure,guardMax,clamp} from './campaign.js'
const {max,min,hypot,cos,sin}=Math
export const carrier={x:0,y:0,z:-188}
export const gates=[{x:-116,y:45,z:-81},{x:35,y:11,z:133},{x:126,y:-32,z:-113}]
export const exitGate=s=>gates[s.operation.gate]
export const coreReach=132
export const banks=[{x:-60,y:6,z:-161},{x:60,y:6,z:-161},{x:0,y:5,z:-153}]
export const newRecords=()=>Array.from({length:6},()=>({time:0,rank:0}))
export const available=s=>s.phase==='orbit'&&!s.operation&&!s.raid&&secure(s)&&!s.pilots[0].dead&&!s.bots.some(b=>b.evil)
const event=(s,e)=>s.events.push({...e,id:++s.uid,at:s.time})
const at=p=>({x:p.x,y:p.y,z:p.z})
export const payout=s=>950+s.world*225

function spawn(s,pos,hp,part,seed){
 s.bots.push({...pos,id:++s.uid,evil:true,ai:true,hp,max:hp,part,seed,cool:1.8+seed*.2,shot:-100,hurt:-100,yaw:Math.PI,pitch:0})
}
function escort(s,j){
 const side=j%2?1:-1
 spawn(s,{x:side*(33+j*4),y:16-j*9,z:-107-4*j},105+s.world*9,0,j+1)
}
export function startStrike(s){
 if(!available(s))return false
 encounter(s,'orbit')
 const allies=s.pilots.filter(p=>!p.evil).length
 const factor=1+.24*(allies-1)+.09*s.world
 s.operation={stage:'arrays',started:s.time,phaseAt:s.time,falls:s.falls,frags:s.kills,
  next:s.time+5.5,blast:null,cycles:0,bursts:0,gate:0,scale:factor}
 for(let i=0;i<2;i++)spawn(s,banks[i],Math.round(260*factor),i+1,9+i)
 for(let i=0;i<min(4,2+Math.floor(s.world/2)+allies-1);i++)escort(s,i)
 for(const p of s.pilots){
  if(!p.evil){p.throttle=.25;p.z=32;p.x=p.id*17}
 }
 mark(s,'Blackwake   /   Destroy both shield emitters')
 return true
}
export function practice(){
 const s=fresh()
 Object.assign(s,{training:true,rack:true,barrier:true,gunner:true,laser:1})
 encounter(s,'orbit');startStrike(s);return s
}
export function abortStrike(s){
 if(!s.operation||s.training)return
 s.operation=null
 encounter(s,'orbit');record(s,'Blackwake   /   Returned to patrol')
}
export function validateStrike(s){
 if(s.training)throw Error('Quick strike uses a separate scorecard')
 if(s.records===undefined)s.records=newRecords()
 if(!Array.isArray(s.records)||s.records.length!==6||s.records.some(r=>!r||!Number.isFinite(r.time)||r.time<0||!Number.isInteger(r.rank)||r.rank<0||r.rank>3))throw Error('Invalid medal record')
 const o=s.operation
 if(o==null)return
 const point=p=>p&&[p.x,p.y,p.z].every(Number.isFinite)
 if(s.phase!=='orbit'||!['arrays','reactor','escape'].includes(o.stage)||
  ![o.started,o.phaseAt,o.falls,o.frags,o.next,o.cycles,o.bursts,o.scale].every(Number.isFinite)||
  (!Number.isInteger(o.gate)||!gates[o.gate])||o.blast&&(!point(o.blast)||!Number.isFinite(o.blast.at)||!Number.isFinite(o.blast.target))||
  s.bots.some(a=>a.part&&(!Number.isInteger(a.part)||a.part<1||a.part>3)))throw Error('Invalid strike checkpoint')
}
// The enemy follows the telegraph for the first second, then commits.
// A pilot can strafe, use the pulse field, or clear the line by flying past.
export function lanceRange(point,p){
 const root=banks[2]
 const x=point.x-root.x,y=point.y-root.y,z=point.z-root.z
 const t=clamp(((p.x-root.x)*x+(p.y-root.y)*y+(p.z-root.z)*z)/(x*x+y*y+z*z||1),0,1.45)
 return hypot(p.x-root.x-x*t,p.y-root.y-y*t,p.z-root.z-z*t)
}
function battery(s,o,hurt){
 const t=s.time
 if(!o.blast&&t>=o.next){
  const crew=s.pilots.filter(p=>!p.dead&&!p.evil)
  if(!crew.length)return
  const p=crew[o.cycles++%crew.length]
  o.blast={...at(p),at:t+2.35,target:p.id}
 }
 const beam=o.blast
 if(!beam)return
 const p=s.pilots.find(a=>a.id===beam.target)
 if(p&&!p.dead&&beam.at-t>1.27)Object.assign(beam,at(p))
 if(t<beam.at)return
 event(s,{kind:'lance',end:at(beam)})
 for(const a of s.pilots){
  if(a.evil||a.dead||lanceRange(beam,a)>10)continue
  if(a.fieldUntil>t)mark(s,'Pulse field   /   Lance deflected')
  else hurt(s,a,48+3*s.world,s.bots.find(b=>b.part)?.id)
 }
 o.blast=null;o.next=t+(o.stage==='reactor'?4.7:7.1)
}
// This ellipsoid keeps fighters in front of the hull while allowing close flybys.
function repelHull(p){
 const x=p.x/105,y=p.y/26,z=(p.z-carrier.z)/41
 const d=hypot(x,y,z)
 if(d>=1)return
 const f=(1-d)/(hypot(x/105,y/26,z/41)||1)
 const length=hypot(x/105,y/26,z/41)||1
 const nx=x/105/length,ny=y/26/length,nz=z/41/length
 const incoming=min(0,p.vx*nx+p.vy*ny+p.vz*nz)
 p.x+=nx*f;p.y+=ny*f;p.z+=nz*f
 p.vx-=incoming*nx;p.vy-=incoming*ny;p.vz-=incoming*nz
}
function finish(s,o){
 const seconds=Math.max(.01,s.time-o.started)
 const falls=s.falls-o.falls,rank=falls?1:seconds<60?3:2
 const stats=s.records[s.world]
 const reward=!s.training&&!stats.rank?payout(s):0
 stats.time=stats.time?min(seconds,stats.time):seconds
 stats.rank=max(stats.rank,rank)
 s.report={seconds,falls,rank,reward,kills:s.kills-o.frags,best:stats.time}
 s.credits+=reward;s.operation=null
 encounter(s,'orbit')
 record(s,'Blackwake   /   '+seconds.toFixed(1)+' s'+(reward?'    +'+reward+' CR':''))
}
export function advanceStrike(s,hurt){
 const o=s.operation,t=s.time
 if(o.stage==='escape'){
  const age=t-o.phaseAt
  while(o.bursts<13&&age>=o.bursts*.156){
   const j=o.bursts++,x=(j%2?1:-1)*(12-j)*7
   event(s,{kind:'burst',x,y:12*sin(j*1.7),z:-174+cos(j*1.7)*15,big:true,leader:j===12||j===6})
  }
  const gate=exitGate(s),pilot=s.pilots.find(p=>!p.evil&&!p.dead&&dist(p,gate)<23)
  if(age>.55&&pilot){
   event(s,{kind:'gate',...at(gate),source:pilot.id})
   for(let p of s.pilots)if(!p.evil)p.boost=1
   o.gate++
   if(o.gate===gates.length)finish(s,o)
   else mark(s,'Gate '+o.gate+' / 3   ·   Boost recharged')
  }
  return
 }
 for(const p of s.pilots)repelHull(p)
 if(o.stage==='arrays'&&!s.bots.some(b=>b.part)){
  o.stage='reactor';o.phaseAt=t
  spawn(s,banks[2],Math.round(725*o.scale),3,11)
  for(let i=0;i<2;i++)escort(s,i)
  mark(s,'Reactor exposed   /   Close to 132 m and fire')
 }
 if(o.stage==='reactor'&&!s.bots.some(b=>b.part===3)){
  o.stage='escape';o.phaseAt=t;o.blast=null
  // The escort withdraws with the fleet. Only destroyed ships count as kills.
  s.bots=s.bots.filter(b=>!b.evil);s.bolts=[];s.ordnance=[]
  mark(s,'Carrier breaking up   /   Escape through the blue gates')
  return
 }
 battery(s,o,hurt)
}
export function pulse(s,p){
 if(p.readyAt>s.time)return false
 p.fieldUntil=s.time+1.55;p.readyAt=s.time+11
 p.shield=min(guardMax(s),p.shield+18)
 event(s,{kind:'pulse',source:p.id,...at(p)})
 return true
}
export function intercept(s){
 for(const p of s.pilots){
  if(!(p.fieldUntil>s.time)||p.dead)continue
  const incoming=m=>m.evil!==p.evil&&dist(p,m)<36
  for(const list of [s.bolts,s.ordnance])for(const shot of list){
   if(shot.life>0&&incoming(shot)){
    shot.life=0;event(s,{kind:'burst',...at(shot),impact:true,big:false})
   }
  }
 }
 s.bolts=s.bolts.filter(b=>b.life>0)
 s.ordnance=s.ordnance.filter(b=>b.life>0)
}
