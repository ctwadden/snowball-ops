import {field,terrain,sites,dist,blocked,trace,rng,clamp} from './world.mjs'
export const guns=[
 {name:'Vektor',dmg:23,cap:32,delay:.105,load:2},
 {name:'Lynx 6',dmg:97,cap:6,delay:1.12,load:2.7},
 {name:'Mistral',dmg:16,cap:48,delay:.071,load:1.6}]
export const types={heli:'Helicopter',tank:'Tank',sled:'Snowmobile'}
export const names=['Rook','Kestrel','Echo','Finn','Wolf','Nova']
export function start(cfg){
 const {seed,human=1,count=8,coop=false}=cfg,w=field(),random=rng(seed),players=[],circles=[]
 const order=sites.slice()
 for(let i=9;i>0;i--){let j=Math.floor(random()*(i+1));[order[i],order[j]]=[order[j],order[i]]}
 let final=order.find(o=>dist(o,{x:0,z:0})<320)
 let fx=final.x+(random()-.5)*12,fz=final.z+(random()-.5)*12
 for(let [t,r,f] of [[0,570,0],[.2,570,0],[.39,343,.38],[.45,343,.38],[.62,196,.65],[.66,196,.65],[.8,93,.86],[.83,93,.86],[.92,39,.96],[.97,12,1],[1,0,1]])circles.push({t,r,x:fx*f,z:fz*f})
 for(let i=0;i<human+count;i++){
  const bot=i>=human,site=bot?order[(i-human+1)%10]:order[coop?0:i]
  let angle=bot?random()*6.283:i*.46,x,z,drop=bot?68+random()*47:35
  for(let j=0;j<50;j++){
   x=site.x+Math.sin(angle)*drop;z=site.z+Math.cos(angle)*drop
   if(!blocked(w,x,terrain(x,z),z,1)&&!players.some(p=>dist(p,{x,z})<(bot?95:7))&&!w.homes.some(o=>dist({x,z},o)<10))break
   angle+=.68;drop=62+random()*65
  }
  const yaw=Math.atan2(site.x-x,z-site.z)
  players.push({i,name:bot?['Scout','Ranger','Hunter','Sentry'][i%4]+' '+(i+1):names[i],bot,team:!bot&&coop?0:i,x,z,y:terrain(x,z)+44,yaw,pitch:-.021,hp:125,shield:bot?0:50,ride:-1,gun:bot?i%3:0,ammo:[32,6,48],reload:0,cd:0,shot:0,last:-20,hit:0,kills:0,drop:true,vy:0,walk:0,low:false,dead:false})
 }
 return {w,cfg,players,rides:w.rides,boxes:w.loot.map(()=>true),rng:random,brains:players.map(()=>({next:0,angle:0,stuck:0})),time:0,circles,events:[],seq:0,winner:-1,...zone(circles,0)}
}
function zone(circles,t){
 const k=circles.findIndex(o=>o.t>t),b=k<0?circles.at(-1):circles[k],a=k<0?b:circles[k-1]
 const progress=(t-a.t)/(b.t-a.t||1),mix=key=>a[key]+(b[key]-a[key])*progress
 return {ring:{x:mix('x'),z:mix('z'),r:Math.max(0,mix('r'))},next:a.r===b.r&&k>0?circles[k+1]||b:b,until:b.t,moving:a.r!==b.r}
}
const emit=(g,k,p,data={})=>{g.events.push({id:++g.seq,k,i:p.i,t:g.time,...data});if(g.events.length>40)g.events.shift()}
export const eye=p=>p.y+(p.low?1.04:1.57)
export const hp=p=>p.hp+p.shield
export const grace=g=>g.cfg.skill==='regular'?25:45
function damage(g,v,amt,p,head=false,storm=false){
 if(v.dead||!storm&&p.team===v.team)return
 if(!storm&&p.bot&&!v.bot){
  if(g.time<grace(g))return
  const easy=g.cfg.skill!=='regular'
  if(easy&&g.time-v.last<.3)return
  amt=Math.round(amt*(easy?.55:.82))
 }
 let car=g.rides[v.ride]
 if(car&&!storm){
  car.hp=Math.max(0,car.hp-amt)
  if(!car.hp){emit(g,'blast',p,{x:v.x,y:v.y+1,z:v.z});car.driver=-1;v.ride=-1;v.vy=0;amt=72}
  else amt=0
 }
 const soak=storm?0:Math.min(v.shield,amt)
 v.shield-=soak;v.hp=Math.max(0,v.hp-amt+soak)
 if(!storm){v.hit=.27;v.last=g.time;g.brains[v.i].foe=p.i;emit(g,'hit',p,{v:v.i,head})}
 if(v.hp<=0){
  v.dead=true;v.fell=g.time
  if(!storm)p.kills++
  if(v.ride>=0){car.driver=-1;car.y=terrain(car.x,car.z);v.ride=-1}
  emit(g,'out',p||v,{v:v.i,storm,head})
 }
}
export function action(g,p){
 if(p.dead||p.drop)return null
 if(p.ride>=0)return {label:'Exit',kind:'leave'}
 const w=g.w
 let n=g.rides.findIndex(v=>v.hp&&v.driver<0&&dist(p,v)<5.5&&Math.abs(p.y-v.y)<3)
 if(n>=0)return {label:types[g.rides[n].type],kind:'ride',n}
 n=w.loot.findIndex((v,j)=>g.boxes[j]&&dist(v,p)<3.5&&Math.abs(v.y-p.y)<2)
 if(n>=0)return {label:'Supply',kind:'loot',n}
 n=w.homes.findIndex(v=>Math.abs(p.x-v.x)<9.7&&Math.abs(p.z-v.z)<8.7&&p.y<v.y+.5)
 if(n>=0)return {label:'Climb roof',kind:'climb',n}
}
function use(g,p){
 const op=action(g,p);if(!op)return
 const {n,kind}=op
 if(kind==='leave'){
  let v=g.rides[p.ride]
  for(let i=0;i<12;i++){
   let x=v.x+Math.cos(i*.524)*4.6,z=v.z+Math.sin(i*.524)*4.6
   if(blocked(g.w,x,terrain(x,z),z,.65))continue
   v.driver=-1;p.ride=-1;p.x=x;p.z=z;p.drop=v.type==='heli';p.vy=0;v.y=terrain(v.x,v.z);return
  }
 }else if(kind==='ride'){
  p.ride=n;g.rides[n].driver=p.i;p.reload=0;p.low=false
 }else if(kind==='loot'){
  g.boxes[n]=false;p.hp=125;p.shield=50;p.ammo=[32,6,48];p.reload=0;emit(g,'loot',p)
 }else if(kind==='climb'){
  const h=g.w.homes[n]
  p.y=h.top;p.x=clamp(p.x,h.x-5,h.x+5);p.z=clamp(p.z,h.z-4,h.z+4);p.vy=0
 }
}
function floorAt(g,p){
 for(const o of g.w.homes)if(Math.abs(o.x-p.x)<6.45&&Math.abs(o.z-p.z)<5.5&&p.y>=o.top-.25)return o.top
 return terrain(p.x,p.z)
}
export function move(g,p,c,dt){
 const v=g.rides[p.ride],heli=v?.type==='heli',floor=floorAt(g,p)
 p.low=!!c.low&&!p.drop&&!v;p.aim=!!c.aim&&!p.drop
 const speed=heli?55:v?.type==='tank'?17:v?39:p.drop?14:p.low?3.6:p.aim?4.6:c.run?11.3:7.8
 const s=c.s||0,m=c.m||0,step=dt*speed/Math.max(1,Math.hypot(s,m))
 const u=Math.sin(p.yaw),t=Math.cos(p.yaw)
 const x=clamp(p.x+(m*u+s*t)*step,-395,395),z=clamp(p.z+(s*u-m*t)*step,-395,395)
 const clear=(x,z)=>heli||p.drop||!blocked(g.w,x,Math.max(p.y,terrain(x,z)),z,v?1.5:.45,v?2.6:1.73)
 if(clear(x,p.z))p.x=x
 if(clear(p.x,z))p.z=z
 p.walk+=Math.min(1,Math.hypot(m,s))*dt*speed*1.35
 const ground=terrain(p.x,p.z)
 if(v){
  v.x=p.x;v.z=p.z;v.yaw=p.yaw;v.y=p.y=heli?Math.max(ground+2,Math.min(ground+40,p.y+dt*14)):ground
  return
 }
 const base=floorAt(g,p)
 if(p.drop){
  p.y-=dt*8
  if(p.y<=base+.15){
   p.y=base;p.drop=false;p.vy=0
   if(blocked(g.w,p.x,p.y,p.z)){
    for(let j=0;j<180;j++){
     const x=p.x+Math.sin(j*2.4)*j*.1,z=p.z+Math.cos(j*2.4)*j*.1
     if(!blocked(g.w,x,terrain(x,z),z)){p.x=x;p.z=z;p.y=terrain(x,z);break}
    }
   }
  }
 }else{
  if(c.jump&&p.y<=floor+.06)p.vy=6.5
  p.vy-=dt*19;p.y+=p.vy*dt
  if(p.y<=base||p.vy<0&&p.y<base+.33){p.y=base;p.vy=0}
 }
}
function fire(g,p){
 const car=g.rides[p.ride],tank=car?.type==='tank',wp=guns[p.gun]
 if(!car)p.ammo[p.gun]--
 p.fired=g.time;p.shot=.135;p.cd=tank?1.75:car?.type==='heli'?.14:wp.delay
 const spread=(p.bot?.012:.001)*(p.aim?.22:1)
 const pitch=p.pitch+spread*(g.rng()-.5),yaw=p.yaw+spread*(g.rng()-.5)
 const dx=Math.sin(yaw)*Math.cos(pitch),dz=-Math.cos(yaw)*Math.cos(pitch),dy=Math.sin(pitch)
 const h=eye(p)+(tank?.7:0)
 let length=trace(g.w,p.x,h,p.z,dx,dy,dz,530),victim=null,head=false
 for(const o of g.players){
  if(o.dead||o===p||o.team===p.team)continue
  const x=o.x-p.x,z=o.z-p.z,v=g.rides[o.ride]
  const l=(x*dx+z*dz)/(1-dy*dy)
  if(l<.1||l>length||Math.hypot(x-l*dx,z-l*dz)>(v?1.9:.445))continue
  const y=h+dy*l-o.y
  if(y<0||y>(v?3:o.low?1.28:1.93))continue
  victim=o;length=l;head=!v&&y>(o.low?.99:1.53)&&Math.hypot(x-l*dx,z-l*dz)<.285
 }
 const end={x:p.x+dx*length,z:p.z+dz*length,y:h+dy*length}
 emit(g,'shot',p,{...end,tank,sx:p.x,sy:h,sz:p.z})
 if(tank){
  emit(g,'blast',p,end)
  for(let o of g.players)if(o!==p&&!o.dead&&o.team!==p.team){
   const d=Math.hypot(dist(end,o),o.y+1-end.y)
   if(d<8)damage(g,o,Math.round(145*(1-d/9)),p)
  }
 }else if(victim)damage(g,victim,head&&p.gun===1&&!car&&!p.bot?220:Math.round((car?21:wp.dmg)*(head?1.65:1)*(p.bot?.49:1)),p,head)
}
const angle=(a,b)=>Math.atan2(b.x-a.x,a.z-b.z)
const signed=a=>Math.atan2(Math.sin(a),Math.cos(a))
function think(g,p){
 const b=g.brains[p.i],rand=g.rng,t=g.time
 if(p.drop)return {}
 const easy=g.cfg.skill!=='regular'
 const safe=t<grace(g)
 if(safe){
  const human=g.players.find(o=>!o.dead&&!o.bot&&dist(o,p)<86)
  if(human)return {yaw:angle(human,p),m:.78}
 }
 if(t>=b.next){
  b.next=t+.22+rand()*.27
  let best=Infinity,target=null
  for(const v of g.players){
   if(v.team===p.team||v.dead||v.drop)continue
   const d=dist(v,p),urgent=b.foe===v.i&&t-p.last<4
   if(!v.bot){
    if(safe||d>(p.gun===1?(easy?82:110):(easy?54:72)))continue
    if(easy&&!urgent&&g.brains.filter((r,k)=>r.enemy===v&&k!==p.i&&!g.players[k].dead).length>=2)continue
   }
   if(d>=best||d>(p.gun===1?143:83)||!urgent&&d>40&&Math.abs(signed(angle(p,v)-p.yaw))>1.37&&v.shot<=0)continue
   const dy=eye(v)-.43-eye(p),l=Math.hypot(d,dy)
   if(trace(g.w,p.x,eye(p),p.z,(v.x-p.x)/l,dy/l,(v.z-p.z)/l,l)<l-.01)continue
   target=v;best=d
  }
  if(target!==b.enemy)b.react=t+(!target||target.bot?.58:easy?1.75:1.03)+rand()*.76
  b.enemy=target
  if(b.last&&dist(p,b.last)<.44)b.stuck=t+1.1
  b.last={x:p.x,z:p.z}
  if(!b.goal||t>b.timeout||dist(p,b.goal)<6){
   const role=p.i%4
   const o=role===3?sites.reduce((a,b)=>dist(p,a)<dist(p,b)?a:b):sites[Math.floor(rand()*sites.length)]
   b.goal={x:o.x+rand()*58-29,z:o.z+rand()*58-29}
   b.timeout=t+17+rand()*19
   if(role===0){
    const crates=g.w.loot.filter((o,i)=>g.boxes[i])
    if(crates.length)b.goal=crates.reduce((a,b)=>dist(p,a)<dist(p,b)?a:b)
   }
   if(role===1){
    const noise=g.players.find(o=>!o.dead&&o.team!==p.team&&(o.bot||!safe)&&t-o.fired<5&&dist(p,o)<(o.bot?185:85))
    if(noise)b.goal={x:noise.x,z:noise.z}
   }
  }
  if(rand()<.32&&p.i%4===2){
   let ride=g.rides.find(v=>v.driver<0&&v.hp&&v.type==='sled'&&dist(p,v)<65)
   if(ride&&p.ride<0)b.goal=ride
  }
  const op=action(g,p)
  if(op&&(op.kind==='loot'||op.kind==='ride'&&g.rides[op.n].type==='sled'&&p.i%4===2||op.kind==='leave'&&target))use(g,p)
 }
 const v=b.enemy&&!b.enemy.dead?b.enemy:null
 const danger=dist(p,g.ring)>g.ring.r-15||dist(p,g.next)>g.next.r-15&&g.moving
 let a,m=1,s=0,f=false,pitch=0
 if(v&&(!danger||dist(p,g.ring)<g.ring.r&&g.ring.r<55)){
  const d=dist(p,v)
  a=angle(p,v);pitch=Math.atan2(eye(v)-eye(p)-.43,d)
  m=d>46?.8:d<10?-.42:0;s=.52*Math.sin(p.i+t*1.7)
  if(t>=b.react&&t>=(b.pause||0)&&Math.abs(signed(a-p.yaw))<.16){
   if(p.cd<=0){
    b.error=(rand()-.5)*(.064+1.65/Math.max(8,d));b.lift=(rand()-.5)*.026
    if(!v.bot){
     b.error*=easy?1.85:1.26;b.lift*=easy?1.75:1.28
     if(rand()<(easy?.58:.46))b.pause=t+(easy?1.8:1.4)+rand()*1.3
    }else if(rand()<.38)b.pause=t+1.22+rand()*1.3
   }
   f=true
  }
  a+=b.error||0;pitch+=b.lift||0
 }else{
  a=angle(p,danger?g.next:b.goal)
  if(danger&&dist(p,g.next)<4)m=.14
  if(t<b.stuck)a+=p.i%2?1.35:-1.35
 }
 return {yaw:p.yaw+clamp(signed(a-p.yaw),-.19,.19),pitch,m,s,fire:f,run:danger,jump:t<b.stuck}
}
export function step(g,controls,dt){
 if(g.winner!==-1)return
 g.time+=dt
 const fraction=g.time/g.cfg.seconds
 Object.assign(g,zone(g.circles,fraction))
 for(const p of g.players){
  if(p.dead)continue
  const c=p.bot?think(g,p):controls[p.i]||{}
  p.yaw=c.yaw??p.yaw;p.pitch=clamp(c.pitch??p.pitch,-1.46,1.46)
  for(let k of ['cd','shot','hit'])p[k]=Math.max(0,p[k]-dt)
  if(c.use)use(g,p)
  if(c.swap&&!p.drop&&p.ride<0){p.gun=(p.gun+1)%3;p.reload=0;p.cd=.25}
  move(g,p,c,dt)
  if(p.drop&&g.time<9)continue
  if(p.reload>0){p.reload=Math.max(0,p.reload-dt);if(!p.reload)p.ammo[p.gun]=guns[p.gun].cap}
  if(!p.reload&&p.ride<0&&(c.reload||!p.ammo[p.gun])&&p.ammo[p.gun]<guns[p.gun].cap)p.reload=guns[p.gun].load
  if(!p.drop&&c.fire&&!p.cd&&!p.reload)fire(g,p)
  const out=dist(p,g.ring)>g.ring.r
  if(out||fraction>=1)damage(g,p,dt*(fraction>=1?72:5+fraction*12),null,false,true)
  else if(g.time-p.last>(p.bot?15:7))p.hp=Math.min(125,p.hp+dt*(p.bot?2:5))
 }
 const alive=g.players.filter(p=>!p.dead)
 const teams=new Set(alive.map(p=>p.team))
 if(teams.size<2)g.winner=alive[0]?.team??-2
}

