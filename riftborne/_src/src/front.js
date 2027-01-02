// One campaign clock, one ground simulation, two independently piloted flight layers.
// Only the host mutates shared resources, orders or the transport manifest.
import {prime,detonate,support} from './battery.js'
import {fresh,deploy,encounter,worlds,groundDist as dist,clamp,record,mark,guardMax,hullMax} from './campaign.js'
import {newDefence,emptyRecord,step,spawn,installation,arrival,effect,roads,residents,refuge,begin,autoBuild,build,rally,nearestCivilian,count,route} from './colony.js'
import {control,hurt,projectiles,tick} from './sim.js'
import {flyOrdnance} from './ordnance.js'
import {intercept} from './strike.js'
import {sites} from './sites.js'
import {safeY} from './flight.js'

export const roles=['Rescue','Command','Air support','Orbit']
export const commands=['Defend','Patrol','Evacuate','Follow me']
export const houses=[
 ['Barracks',4,-20,3,'Two more troops each wave'],
 ['Hospital',4,11,-3,'Heals nearby crews and pilots'],
 ['Factory',5,12,12,'Produces supply every 24 s'],
 ['Shield generator',5,-8,8,'Absorbs 60 shelter damage'],
 ['Landing pad',4,-11,19,'Resupplies fighters over the base']
]
export const cultures=['Kestrel Union','Salt Nomads','Ice Choir','Spore Kin','Ash Guild','Crown Keepers']
export const hatch={x:-12,z:-16,y:.5},exit={x:-12,z:-31,y:.5}
const markets=[[-3,-8],[5,-10],[5,-4],[7,2],[7,10],[-6,10],[-7,2],[-6,-4]]
const shell=()=>({bots:[],bolts:[],events:[],pods:[],ordnance:[]})
const home=()=>({...emptyRecord(),stock:12,base:100,works:[-1,-1,-1,-1,-1],unrest:0,stockTime:0,rebellions:0,raid:0,visits:0})
export function ensure(s){
 if(!s.districts)s.districts=worlds.map(home)
 return s.districts[s.world]
}
const duty=p=>p.duty||0
export const onGround=p=>duty(p)<2
const sector=i=>i===3?'orbit':i===2?'sky':null
export function perspective(s,id){
 if(!s?.colony)return s
 const pilot=s.pilots.find(p=>p.id===id)||s.pilots[0],i=duty(pilot),part=sector(i)
 const pilots=s.pilots.filter(p=>sector(duty(p))===part)
 const state={...s,...(part?s.colony[part]:{}),pilots,phase:i===3?'orbit':i===2?'air':'ground',crew:s.pilots,raid:null}
 if(i===2)state.bots=[...state.bots,...s.bots.filter(b=>b.evil&&b.hp>0)]
 return state
}
function stationPilot(s,p,i){
 delete p.aiding;delete p.aidTime
 p.duty=i;p.under=false
 const air=i>=2
 const st={...s,phase:i===3?'orbit':air?'air':'ground'}
 deploy(st,p)
 Object.assign(p,air?{x:p.id*3,y:i===3?0:66,z:i===3?0:68,yaw:0,pitch:i===3?0:-.19,throttle:0,vx:0,vy:0,vz:0,hp:hullMax(s),shield:guardMax(s)}:{x:.1+p.id,z:-12.4,yaw:0,pitch:.05})
 p.changeAt=s.time+3
}
export function joinDuty(s,p){
 if(!s.colony)return
 stationPilot(s,p,[1,3,2,0][p.id]);p.gun=4;p.shells=3;p.loading=0;p.changeAt=s.time
 s.colony.players=s.pilots.length
}
function patrol(s){
 s.bots=[]
 const c=s.colony
 for(let j=0;j<(c.works[0]>0?3:1);j++)spawn(s,j,8,j-1,'crew')
}
export function visit(s){
 if(s.colony||s.phase!=='ground'||!s.owners[s.world]||s.pilots.some(p=>p.evil)||s.operation||s.pilots[0].dead)return false
 const r=ensure(s),c=newDefence(s.world,'protect',r).colony
 r.visits++
 Object.assign(c,{phase:'peace',front:true,works:[...r.works],trust:r.trust,supply:r.stock,base:Math.max(25,r.base),people:[],
  players:s.pilots.length,order:1,lane:1,lead:0,sky:shell(),orbit:shell(),stopped:0,landed:0,shield:0,
  labor:0,nextTrade:0,produced:r.stockTime,night:0,damageAt:0,weather:0,created:s.time,story:0,settled:false,
  camp:{x:-12+(s.world%2?-3:3),z:-31,y:1.6},found:false,ambush:false,jammed:false,
  towns:residents[s.world].map((name,id)=>({id,name,x:markets[id][0],z:markets[id][1],y:1.3,to:(id+1)%8,yaw:0,walk:0,rest:0,job:'Travel'}))})
 s.colony=c;prime(s);s.bolts=[];s.events=[];s.cache=-1
 for(const p of s.pilots)joinDuty(s,p)
 patrol(s);mark(s,'Find the service lift to trace the Veyr signal')
 return true
}
function storeDistrict(s){
 const c=s.colony,r=ensure(s)
 Object.assign(r,{trust:c.trust,stock:Math.min(30,c.supply),works:[...c.works],base:c.base,stockTime:c.produced,fort:c.built.map(a=>a?.hp?a.type:-1)})
}
function depart(s){
 const c=s.colony
 storeDistrict(s)
 delete s.colony
 for(const p of s.pilots){if(!s.guns.includes(p.gun))p.gun=0;delete p.shells;delete p.loading;delete p.aiding;delete p.aidTime;delete p.duty;delete p.under;delete p.changeAt}
 encounter(s,'ground')
 mark(s,s.owners[s.world]?'Back at the hangar  /  Approach your fighter':worlds[s.world][0]+' has fallen  /  Take back the relay')
}
// The opening distress call belongs to Haven's first defence, not to every town.
export const opening=s=>s.colony?.phase==='peace'&&!s.world&&!s.won&&!s.liberated&&!s.districts?.[0].held
export function muster(s,mode){
 const c=s.colony
 if(!c||c.phase!=='peace'||!['protect','occupy'].includes(mode))return false
 const free=mode==='protect'
 c.trust=clamp(c.trust+(free?12:-22),0,100)
 c.supply+=free?2:7
 c.mode=mode;c.timer=90;c.phase='prepare';c.wave=1
 c.shield=c.works[3]>0?60:0
 c.created=s.time;c.damageAt=9;c.players=s.pilots.length
 c.previous=structuredRecord(ensure(s))
 patrol(s);arrival(s)
 if(s.raid?.world===s.world){s.raid=null;s.cleared[s.world]=true}
 record(s,(free?'Civilian protection':'Military occupation')+'  /  '+worlds[s.world][0])
 return true
}
const structuredRecord=r=>({...r,works:[...r.works],fort:[...r.fort]})
function outcome(s){
 const c=s.colony,r=ensure(s),o=c.outcome,win=o.mode!=='lost'
 c.settled=true;c.trust=o.trust;c.supply+=o.supplies
 if(!win){c.built.fill(null);c.supply=Math.min(4,c.supply);c.base=25;s.owners[s.world]=0;s.cleared[s.world]=false;s.won=false}
 storeDistrict(s)
 r.mode=o.mode;r.held=o.held
 if(win){s.defended++;s.credits+=550+count(s)*60+c.stopped*40;s.nextRaid=220}
 record(s,worlds[s.world][0]+(win?' held. ':' fell. ')+count(s)+' residents secured, '+c.stopped+' transports intercepted.')
}
export function contextual(s,p){
 const c=s.colony
 if(!c||!p||p.dead||!onGround(p))return ''
 if(p.under)return p.z< -28?'Surface at camp':p.z> -19?'Return to town':''
 if(nearestCivilian(s,p))return (c.mode==='occupy'?'Detain ':'Escort ')+nearestCivilian(s,p).name
 if(dist(p,hatch)<3.7)return 'Enter passage'
 if(dist(p,c.camp)<3.55&&c.found&&!c.jammed)return 'Disable uplink'
 if(dist(p,exit)<3.6)return 'Enter north lift'
 if(c.phase==='peace'&&s.time>=c.nextTrade&&c.towns.some(a=>dist(p,a)<3.5))return 'Trade 50 CR for 2 supply'
 return ''
}
function interact(s,p){
 const c=s.colony,a=contextual(s,p)
 if(!a)return false
 if(p.under){
  const end=p.z< -28
  Object.assign(p,{under:false,x:-12,y:1.7,z:end?-31:-16,yaw:end?(c.camp.x< -12?1.57:-1.57):Math.PI,pitch:0})
  if(end){c.found=true;c.ambush=true;mark(s,'Behind the camp  /  Disable the uplink')}
 }else if(a.startsWith('Enter')){
  const end=a==='Enter north lift'
  if(p.gun===4)p.gun=0
  Object.assign(p,{under:true,x:-12,z:end?-30:-16,y:-6.3,yaw:end?Math.PI:0,pitch:0})
  mark(s,'Maintenance tunnel  /  Walk to the opposite lift')
 }else if(a==='Disable uplink'){
  c.jammed=true;c.supply+=3;c.trust=Math.min(100,c.trust+5)
  const targets=c.queue.filter(q=>q.drop).slice(-2)
  c.queue=c.queue.filter(q=>!targets.includes(q))
  record(s,'Uplink offline  /  Fewer reinforcements · +3 supply')
  detonate(s,c.camp,4.3);effect(s,c.camp,'snare')
 }else if(a.startsWith('Trade')){
  if(s.credits<50)return false
  c.nextTrade=s.time+15;s.credits-=50;c.supply+=2;c.trust=Math.min(100,c.trust+1)
  mark(s,'Trade completed  /  +2 supply')
 }else return rally(s,p)
 return true
}
export function issue(s,id,action){
 if(typeof action!=='string'||action.length>25)return false
 const c=s.colony,p=s.pilots.find(p=>p.id===id)
 if(!p||p.evil||!c)return false
 const host=id===0,officer=host||p.duty===1
 const [op,u,v]=action.split('-'),i=Number(u),j=Number(v)
 const valid=max=>Number.isInteger(i)&&i>=0&&i<max
 if(c.phase==='done'){
  if(op!=='return'||!host)return false
  const won=c.outcome.mode!=='lost';depart(s)
  if(won)visit(s)
  return true
 }
 if(op==='strike')return support(s,p)
 if(op==='equip'&&valid(5)&&!p.dead&&onGround(p)){
  if(p.gun!==i){p.gun=i;p.heat=0;p.cool=.17;p.jam=0}
  return true
 }
 if(op==='role'&&valid(4)&&!p.dead){
  if(i===p.duty)return true
  if(c.phase==='raid'&&p.changeAt>s.time)return false
  stationPilot(s,p,i);if(i<=1)c.lead=p.id
  mark(s,'P'+(id+1)+'  /  '+roles[i]);return true
 }
 if(op==='interact')return interact(s,p)
 if(!officer)return false
 if(op==='order'&&valid(4)){
  c.order=i;c.lead=id
  if(Number.isInteger(j)&&j>=0&&j<3)c.lane=j
  mark(s,'Squad  /  '+commands[i]+(i===0?' · '+roads[c.lane]:''));return true
 }
 if(host&&op==='depart'&&c.phase==='peace'){depart(s);return true}
 if(host&&op==='muster')return muster(s,u)
 if(host&&op==='attack'&&c.phase==='prepare')return begin(s)
 if(!['prepare','peace'].includes(c.phase))return false
 if(op==='slot'&&valid(6)&&Number.isInteger(j)&&j>=0&&j<=5)return build(s,i,c.built[i]?.type===j?-1:j)
 if(op==='auto'){autoBuild(s);return true}
 if(op==='house'&&valid(5)){
  const hp=c.works[i],price=hp<0?houses[i][1]:2
  if(hp>=100||c.supply<price)return false
  c.works[i]=100;c.supply-=price
  if(i===3)c.shield=60
  if(i===0)patrol(s)
  if(i===4)for(const q of s.pilots)if(!onGround(q))q.hp=hullMax(s)
  mark(s,houses[i][0]+' ready');return true
 }
 if(op==='aid'&&c.supply>=2&&c.trust<=95){
  c.supply-=2;c.trust=Math.min(100,c.trust+10);c.base=Math.min(100,c.base+10)
  mark(s,'Relief delivered  /  Trust +10');return true
 }
 return false
}
function walk(a,d,speed,dt){
 const r=dist(a,d),f=Math.min(1,dt*speed/(r||1))
 a.yaw=Math.atan2(a.x-d.x,a.z-d.z);a.walk=1
 a.x+=(d.x-a.x)*f;a.z+=(d.z-a.z)*f
 return r<.55
}
function civilLife(s,dt){
 const c=s.colony
 if(c.works[2]>0&&(c.produced+=dt)>=24){c.produced=0;c.supply=Math.min(40,c.supply+1)}
 const broken=c.works.findIndex(v=>v>=0&&v<100),site=s.integrity[s.world].findIndex((v,i)=>i<8&&v<130)
 const repair=broken>=0?{x:houses[broken][2],z:houses[broken][3]}:site>=0?sites(s.world)[site]:c.base<100?refuge:null
 for(const a of c.towns){
  if(c.phase!=='peace'){
   if(!c.people.some(b=>b.id===a.id)&&!a.hidden)a.hidden=walk(a,refuge,4.1,dt)
   continue
  }
  if(a.id===0&&repair){
   a.job='Building';a.rest=0
   if(dist(a,repair)>(repair.r||2)+.8)walk(a,repair,2.7,dt)
   else{
    a.walk=0
    if(broken>=0)c.works[broken]=Math.min(100,c.works[broken]+dt*1.9)
    else if(site>=0)s.integrity[s.world][site]=Math.min(130,s.integrity[s.world][site]+dt*1.45)
    else c.base=Math.min(100,c.base+dt)
   }
   continue
  }
  if(a.rest>0){a.rest-=dt;a.walk=0;continue}
  const [x,z]=markets[a.to]
  a.job='Travel'
  if(walk(a,{x,z},1.6,dt)){
   a.job=a.to%2?'Trading':'Working';a.rest=3+(a.id%3);a.walk=0
   if(a.job==='Trading')s.credits+=2
   a.to=(a.to+1)%markets.length
  }
 }
}
function strikeTown(s){
 const c=s.colony
 if(c.shield>0){c.shield=Math.max(0,c.shield-20);effect(s,refuge,'signal');return}
 const active=c.works.flatMap((hp,i)=>hp>0?[i]:[])
 const idx=active[(s.world+c.story)%active.length]
 const slot=(s.world+c.story)%6
 let a
 if(idx!==undefined&&c.story%2===0){
  const [name,,x,z]=houses[idx]
  c.works[idx]=Math.max(0,c.works[idx]-55);a={x,z,y:2}
  mark(s,name+(c.works[idx]?' hit':' destroyed'))
 }else{
  a=sites(s.world)[slot]
  const hp=s.integrity[s.world]
  hp[slot]=Math.max(0,hp[slot]-85)
  mark(s,a.name+(hp[slot]?' hit':' destroyed'))
 }
 detonate(s,a,6);c.story++
}
function civilClock(s,dt){
 for(const [i,r] of s.districts.entries()){
  if(!s.owners[i])continue
  if(r.trust>=40){r.unrest=0;continue}
  if(i===s.world)continue
  const before=r.unrest
  r.unrest+=dt
  if(before<1&&r.unrest>=1||before<60&&r.unrest>=60)record(s,worlds[i][0]+' uprising in '+Math.ceil(90-r.unrest)+' s  /  Return with aid')
  if(r.unrest>=90){
   s.owners[i]=0;s.cleared[i]=false;r.unrest=0;r.rebellions++;r.mode='revolt';s.won=false
   if(s.raid?.world===i)s.raid=null
   record(s,worlds[i][0]+' overthrew your government. Retake the relay.')
  }
 }
}
function skyStep(s,name,level,inputs,dt){
 const c=s.colony,a=c[name],pilots=s.pilots.filter(p=>p.duty===level),air=level===2
 const view={...s,...a,pilots,phase:air?'air':'orbit',raid:null}
 view.events=view.events.filter(e=>s.time-e.at<(e.kind==='burst'?2.1:1))
 if(air)view.bots=[...a.bots,...s.bots.filter(b=>b.evil&&b.hp>0)]
 for(const p of pilots){
  const dead=p.dead
  control(view,p,inputs[p.id]||{},dt,[],true)
  if(dead&&!p.dead)stationPilot(s,p,level)
  if(c.works[4]>0&&dist(p,{x:-11,z:19})<135){
   p.hp=Math.min(hullMax(s),p.hp+dt*4);p.shield=Math.min(guardMax(s),p.shield+dt*7);p.boost=Math.min(1,p.boost+dt*.5)
  }
 }
 if(pilots.some(p=>p.fieldUntil>s.time))intercept(view)
 flyOrdnance(view,dt,hurt)
 projectiles(view,dt,[],true)
 for(const k of ['events','ordnance','bolts','pods'])a[k]=view[k]
 for(const k of ['uid','credits','kills','falls'])s[k]=view[k]
 for(const b of a.bots){
  if(b.hp<=0){
   c.stopped++;c.supply++
   mark(s,(air?'Air support':'Orbit')+' intercepted a transport · +1 supply');continue
  }
  b.eta-=dt;b.cool-=dt
  const f=1-b.eta/10
  if(air){
   const goal=route(b.lane,38)
   b.x=(b.lane-1)*40;b.z=-166+f*(166+goal.z);b.y=90-f*70
  }else{b.x=(b.lane-1)*35+Math.sin(s.time)*6;b.z=-175+f*149;b.y=8-f*22}
  if(pilots.length&&b.cool<0){
   const p=pilots[b.id%pilots.length],l=Math.hypot(p.x-b.x,p.y-b.y,p.z-b.z)||1
   a.bolts.push({id:++s.uid,x:b.x,y:b.y,z:b.z,vx:(p.x-b.x)*120/l,vy:(p.y-b.y)*120/l,vz:(p.z-b.z)*120/l,evil:true,target:p.id,owner:b.id,life:2.8})
   b.cool=1.4
  }
  if(b.eta>0)continue
  if(!air){
   c.sky.bots.push({...b,eta:10,x:(b.lane-1)*40,y:90,z:-166})
   mark(s,'Transport entering atmosphere  /  '+roads[b.lane])
  }else{
   c.landed++
   c.queue.unshift({at:0,lane:b.lane,role:'raider',side:b.side})
   strikeTown(s)
  }
 }
 a.bots=a.bots.filter(b=>b.eta>0&&b.hp>0)
 a.pods=a.pods.filter(b=>b.until>s.time)
}
export function advance(s,inputs,dt,obstacles=[]){
 ensure(s);civilClock(s,dt)
 const c=s.colony
 if(!c){
  const own=s.owners[s.world],start=s.world,old=s.phase
  tick(s,inputs,dt,obstacles)
  if(!own&&start===s.world&&s.owners[s.world]){
   const r=ensure(s);r.trust=Math.max(45,r.trust);r.unrest=0;r.mode='liberated';r.stock=Math.max(10,r.stock)
  }
  if(s.phase==='ground'&&s.owners[s.world]&&(!own||old==='land'||old==='approach'||s.raid?.world===s.world)&&s.pilots.every(p=>!p.evil)){
   const news=own?'':s.msg
   if(visit(s)){
    if(news)mark(s,news)
    if(s.raid?.world===s.world)muster(s,'protect')
   }
  }
  return
 }
 if(c.phase==='done')return
 prime(s);c.players=s.pilots.length
 if(c.phase==='raid'){
  skyStep(s,'orbit',3,inputs,dt);skyStep(s,'sky',2,inputs,dt)
  if(c.raidTime>=c.damageAt){c.damageAt=c.raidTime+14;strikeTown(s)}
 }else if(s.pilots.some(p=>!onGround(p))){
  skyStep(s,'orbit',3,inputs,dt);skyStep(s,'sky',2,inputs,dt)
 }
 const crew=s.pilots
 for(const p of crew){
  if(!onGround(p)||p.dead||p.under)continue
  if(c.works[1]>0&&dist(p,{x:11,z:-3})<12)p.hp=Math.min(100,p.hp+dt*9)
  if(dist(p,c.camp)<10&&!c.jammed){
   c.found=true
   if(!c.ambush&&c.phase!=='prepare'){
    c.ambush=true
    for(let i=0;i<2;i++){
     const b=spawn(s,i*2,8,0,'hunter')
     b.x=c.camp.x+4*(2*i-1);b.z=c.camp.z-1;b.born=s.time
    }
    mark(s,'Hidden camp  /  Ambush!')
   }
  }
 }
 civilLife(s,dt)
 const oldWave=c.wave
 s.pilots=crew.filter(onGround)
 step(s,{},dt,obstacles.filter(o=>o.site===undefined||s.integrity[s.world][o.site]>0),inputs)
 s.pilots=crew
 if(c.wave!==oldWave){c.damageAt=9;patrol(s)}
 if(c.outcome&&!c.settled)outcome(s)
}
