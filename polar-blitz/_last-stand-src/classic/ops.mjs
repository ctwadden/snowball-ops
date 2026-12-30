import {alpine,plant,launchSlide,report,advance,drag} from '../alpine.mjs'
import {baseKit,applyKit,switchGun,capacity} from './locker.mjs'
import {scramble,flightStep,airTarget,covert,stab,collapse,repair} from './overwatch.mjs'
import {signal,drift} from './signals.mjs'
import {startJump,advanceJump,extents} from './jump.mjs'
import {footstep,hallAt} from './lodges.mjs'
import {nearby,take,mount,damageSite} from './outposts.mjs'
import {structure,routeTo,bestRoute,startClimb,ascend} from './access.mjs'
import {rebuild,vehicleName,field,floor,startZ,extent,blocked,bearing,dist,clamp,wrap,ray,path,sight} from './fields.mjs'
import {recharge,validTarget,salvoAt,incoming} from './artillery.mjs'
import {supportStep,hurtTrooper,callSupport,insideFire} from './support.mjs'
import {toss,tickBombs} from './throwables.mjs'
import {wildlifeStep} from './bear.mjs'
import {ally,side,total,zone,objective,rival} from './teams.mjs'
export const maxHP=125
export const arsenal=[
 {name:'Vektor 32',type:'Assault rifle',cap:32,cd:.105,power:22,spread:.009,load:1.65,zoom:42},
 {name:'Lynx 6',type:'Sniper rifle',cap:6,cd:1.15,power:96,spread:.001,load:2.2,zoom:13},
 {name:'Mistral 45',type:'Submachine gun',cap:45,cd:.072,power:15,spread:.022,load:1.35,zoom:46},
 {name:'Ridge 8',type:'Shotgun',cap:8,cd:.74,power:16,spread:.076,load:1.9,zoom:51},
 {name:'Skylance',type:'Door gun',cap:60,cd:.14,power:20,spread:.017,load:2.65,zoom:37},
 {name:'Frostbite AA',type:'Anti-air launcher',cap:1,cd:.6,power:180,load:4,zoom:43},
 {name:'Boreal 90',type:'Tank cannon',cap:5,cd:1.52,power:128,spread:.0014,load:3.7,zoom:24},
 {name:'Atlas 12',type:'Tripod cannon',cap:12,cd:.35,power:79,spread:.003,load:3.4,zoom:30},
 {name:'Aurora 18',type:'Marksman rifle',cap:18,cd:.26,power:51,spread:.004,load:2.05,zoom:25},
 {name:'Tempest 60',type:'Light machine gun',cap:60,cd:.092,power:20,spread:.016,load:3.05,zoom:41}
]
export const trapNames=['Arc snare','Tracker beacon','Ice trap','Echo decoy','Door charge','Manual flare']
export const eye=a=>a.y+(a.ride>=0?(a.air?1.12:a.tank?1.82:1.48):a.prone?.415:a.low?.72:1.63)
export const trapHelp=['58 damage + slow · 3.6 m','Marks enemy on radar for 9s · 9 m','Freezes for 3s · 3.6 m','Fakes enemy radar contact every 3s','70 damage when the enemy opens the door','Aim and fire a team marker']
const spawn=(i,gun)=>({i,x:[0,-8,8][i>>1]*side(i),y:0,z:side(i)*startZ,yaw:i%2?Math.PI:0,pitch:0,low:false,prone:false,lean:0,cannon:false,mounted:false,special:false,rare:0,gun,clips:arsenal.map(w=>w.cap),cd:0,reload:0,hp:maxHP,score:0,streak:0,strike:false,napalm:false,tank:false,launcher:false,lock:0,dead:0,shield:0,shot:0,walk:0,hit:0,ride:-1,air:false,kit:4,frags:2,charges:1,throwAt:0,roof:-1,climb:null,leap:null,knife:false,swing:0,silent:false,superScope:false,longZoom:false,thermal:false,signalAt:0,jumpAt:0,cool:0,blinkAt:0,camo:0,blend:0,armour:0,rush:0,ir:0,irCool:0,freeze:0,trap:0,slow:0,scan:0,ping:null,seq:0,last:-20,life:0,aim:false})
export const fresh=(map=0,guns=[0,0],frontier=false)=>{
 const g={...field(map,frontier),alpine:alpine(),players:guns.map((gun,i)=>spawn(i,gun)),time:-3,win:-1,events:[],id:0,bombs:[],traps:[],yeti:null,signals:[],rounds:[],storms:[],rockets:[],barrages:[],hold:false,control:0,clock:[0,0],reloadAt:guns.map(()=>0),dropAt:guns.map(()=>0),squad:[],fires:[]}
 if(frontier)for(const a of g.players)baseKit(a)
 g.collapse=(h,i)=>collapse(g,h,i,damage,log,hurtTrooper)
 g.whistle=hideWhistle(g)
 return g
}
function log(g,k,i,extra={}){
 if(k==='squadFire')report(g,g.players[i],extra.y>floor(extra.x,extra.z,g.map)+5,extra,'unit'+i+'-'+(extra.slot??'pilot'))
 if(k==='launch')report(g,g.players[i],true)
 g.events.push({k,i,id:++g.id,...extra});if(g.events.length>48)g.events.shift()
}
export const nearest=(g,a)=>g.vehicles.findIndex(v=>v.driver<0&&!v.respawn&&!v.patrol&&Math.abs(a.y-v.y)<2&&dist(v,a)<(v.type==='heli'?5.8:v.type==='tank'?4.6:3.5))
function move(g,a,x,z,r){
 if(a.roof>=0){
  const o=g.roofs[a.roof]
  let clear=(x,z)=>!g.ceilings.some(q=>q.roof===a.roof&&Math.abs(q.x-x)<q.w+r&&Math.abs(q.z-z)<q.d+r)
  const [width,depth]=extents(o),w=width-r,d=depth-r
  if(clear(a.x+x,a.z))a.x=clamp(a.x+x,o.x-w,o.x+w)
  if(clear(a.x,a.z+z))a.z=clamp(a.z+z,o.z-d,o.z+d)
  a.y=o.h;return
 }
 let n=Math.max(1,Math.ceil(Math.hypot(x,z)/.28))
 for(let j=0;j<n;j++){
  if(a.ride<0||a.ride==null){
   footstep(g,a,a.x+x/n,a.z,r,blocked,floor)
   footstep(g,a,a.x,a.z+z/n,r,blocked,floor)
   continue
  }
  if(!blocked(g,a.x+x/n,a.z,r))a.x+=x/n
  if(!blocked(g,a.x,a.z+z/n,r))a.z+=z/n
 }
 if(a.ride>=0)a.y=floor(a.x,a.z,g.map)
}
function destroy(g,v,i){
 if(v.respawn)return
 delete v.patrol;v.hp=0;v.respawn=rebuild[v.type]
 log(g,'blast',i,{x:v.x,y:v.y,z:v.z,vehicle:v.type})
}
function dismount(g,a,loss=false){
 const v=g.vehicles[a.ride]
 if(!v)return
 if(!loss){
  if(a.air&&(blocked(g,a.x,a.z,4.1)||(Math.abs(a.z)<70&&floor(a.x,a.z,g.map)>0)||g.ceilings.some(o=>Math.abs(o.x-a.x)<o.w+3&&Math.abs(o.z-a.z)<o.d+3))){
   log(g,'message',a.i,{text:'Land over open snow'});return
  }
  let d=a.air?4.2:a.tank?3.8:2.1,pt
  for(let j=0;j<12;j++){
   let u=a.yaw+j*Math.PI/6,x=a.x+Math.cos(u)*d,z=a.z+Math.sin(u)*d
   if(!blocked(g,x,z,.63)&&sight(g,a,{x,z},floor(a.x,a.z,g.map)+.7,floor(x,z,g.map)+.7,.2)){pt={x,z};break}
  }
  if(!pt){log(g,'message',a.i,{text:'Move clear of cover to exit'});return}
  v.y=floor(v.x,v.z,g.map);Object.assign(a,pt,{y:floor(pt.x,pt.z,g.map)})
 }else destroy(g,v,a.i)
 v.driver=-1;v.speed=0;a.ride=-1;a.air=a.tank=false;a.reload=0;a.cd=.3
}
function interact(g,a){
 if(a.ride>=0){dismount(g,a);return}
 let {door,roof,route,pickup}=action(g,a)
 if(pickup)return take(g,a,pickup,log,arsenal)
 if(door>=0)return toggleDoor(g,door,a)
 if(roof>=0)return startClimb(a,route)
 let n=nearest(g,a),v=g.vehicles[n]
 if(!v){log(g,'message',a.i,{text:'Move within 6 m of a tower, crane or bunker, or approach a door or vehicle'});return}
 a.knife=false;a.launcher=false;a.lock=0;a.camo=0;v.driver=a.i;a.ride=n;a.air=v.type==='heli';a.tank=v.type==='tank';a.flight=g.time;a.low=a.prone=false;a.lean=0;a.reload=0;a.cd=.32
 a.x=v.x;a.z=v.z;a.y=v.y;a.shield=0
 log(g,'message',a.i,{text:a.air?'Auto climb · One set of flares per helicopter':a.tank?'Boreal 90 · Aim to zoom · Fire cannon':'Snowmobile  /  Steer with your aim'})
}
export const equipped=a=>a.tank?6:a.air?4:a.mounted?7:a.launcher?5:a.special?a.rare:a.gun
export function offline(g,i,lost){
 const a=g.players[i]
 if(!a||a.off===lost)return
 if(lost){
  if(a.ride>=0){const v=g.vehicles[a.ride];v.y=floor(v.x,v.z,g.map);v.driver=-1;v.speed=0}
  if(g.whistle.owner===i)g.whistle={owner:-2,next:g.time+8}
  g.bombs=g.bombs.filter(p=>p.i!==i)
  Object.assign(a,{off:true,mounted:false,hp:0,dead:2.8,ride:-1,air:false,tank:false,climb:null,streak:0})
 }else{a.off=false;a.dead=.1}
}
function damage(g,i,value,source,kind,origin,head=false,lethal=false){
 let a=g.players[i],b=g.players[source]
 if(a.off||a.shield||a.dead||g.win!==-1||ally(i,source))return
 if(lethal&&a.ride<0)value=Math.ceil(a.hp)
 else if(a.armour&&a.ride<0)value*=.5
 a.camo=0
 let v=g.vehicles[a.ride]
 if(v){
  value=Math.min(v.hp,Math.round(value))
  v.hp-=value
  if(!v.hp)a.hp=0
 }
 a.blend=0;a.hit=.28;a.last=g.time
 value=Math.round(value);if(!v)a.hp=Math.max(0,a.hp-value)
 log(g,'hit',i,{source,value,kind,head,x:shoulder(a).x,y:eye(a)+(head?.06:-.35),z:shoulder(a).z,from:bearing(a,origin||b),armoured:!!a.armour||!!v})
 if(!a.hp){
  if(g.whistle.owner===i)g.whistle={owner:-2,next:g.time+8}
  a.mounted=false;a.fellFromAir=a.air;a.lock=0;a.streak=0
  if(++b.streak%3===0)b.strike=true
  if(b.streak===4)b.napalm=true
  a.leap=null;a.climb=null;dismount(g,a,true);a.dead=2.8;b.score++;a.ping=null
  log(g,'down',i,{source,kind});if(!g.hold&&total(g,source)>=(g.long?12:7))g.win=source%2
 }
}
function lay(g,a){
 if(a.ride>=0||!a.kit||a.shield){log(g,'message',a.i,{text:a.ride>=0?'Exit vehicle first':a.shield?'Wait for spawn shield':'Resupply at a field kit'});return}
 const door=a.trap===4?action(g,a).door:-1
 if(a.trap===4&&(!(door>=0)||g.doors[door].open||g.traps.some(t=>t.door===door))){
  log(g,'message',a.i,{text:'Stand beside a closed, unrigged bunker door'});return
 }
 let origin=door>=0?g.doors[door]:a
 if(g.traps.some(t=>dist(t,origin)<2&&Math.abs(t.y-a.y)<1.8&&t.i===a.i)){log(g,'message',a.i,{text:'Move farther from your other device'});return}
 a.blend=0;a.kit--;g.traps.push({x:origin.x,z:origin.z,y:door>=0?origin.base+1.22:a.y,door,i:a.i,type:a.trap,arm:1.2,life:75})
 if(g.traps.filter(t=>t.i===a.i).length>4)g.traps.splice(g.traps.findIndex(t=>t.i===a.i),1)
 log(g,'message',a.i,{text:trapNames[a.trap]+' · Arms in 1.2s'})
}
export function whiteout(g,a){
 return !a.dead&&!a.shield&&g.storms.some(s=>!ally(s.i,a.i)&&s.timer<=0&&dist(s,a)<radius&&!sheltered(g,a))
}
export function concealed(a,b){
 return covert(a,b)||!!(b.camo||b.blend>=1)&&!(a.thermal&&a.aim&&equipped(a)===1)&&!a.ir&&!b.scan&&dist(a,b)>=6
}
export function snowy(g,a){
 return !a.knife&&a.gun===1&&!a.special&&!a.mounted&&!a.launcher&&a.ride<0&&!a.dead&&!a.climb&&!a.leap&&!sheltered(g,a)
}
// Intersect the parked chassis in vehicle space so hits stop on the near side.
function chassis(v,a,y,dx,dy,dz){
 const heli=v.type==='heli',tank=v.type==='tank',c=Math.cos(v.yaw),s=Math.sin(v.yaw)
 const w=heli?1.44:tank?2.1:.66,h=heli?1.38:tank?1.42:.58,d=heli?2.65:tank?3.1:1.48
 const x=a.x-v.x,z=a.z-v.z
 const X=(x*c+z*s)/w,Y=(y-v.y-(heli?1.62:tank?1.27:.72))/h,Z=(z*c-x*s+(heli?.34:0))/d
 const u=(dx*c+dz*s)/w,m=dy/h,l=(dz*c-dx*s)/d
 const A=u*u+m*m+l*l,B=X*u+Y*m+Z*l,C=X*X+Y*Y+Z*Z-1
 const disc=B*B-A*C
 return disc<0?Infinity:(-B-Math.sqrt(disc))/A
}
export function shoulder(a){
 if(!a.lean||a.dead||a.ride>=0)return a
 return {x:a.x+.5*a.lean*Math.cos(a.yaw),z:a.z+.5*a.lean*Math.sin(a.yaw)}
}
function shoot(g,a,c){
 const origin=shoulder(a),b=rival(g,a,true),point=shoulder(b);const k=equipped(a),w=arsenal[k],d=dist(origin,point)||.01
 let y=eye(a),yaw=a.yaw,pitch=a.pitch
 const err=wrap(bearing(origin,point)-yaw),slope=Math.atan2(eye(b)-y-.13,d)
 const assist=(c.touch?.075:.019)*(a.aim?.57:1)+.19/d
 a.camo=a.blend=0
 if(!c.bot&&!b.dead&&!whiteout(g,a)&&!concealed(a,b)&&Math.abs(err)<assist&&Math.abs(slope-pitch)<(a.air?.20:assist+.018)&&sight(g,origin,point,y,eye(b)-.13)){
  yaw+=err*.87;if(k!==1&&Math.abs(pitch-slope)*d>.29)pitch=slope
 }
 a.clips[k]--;a.cd=w.cd*(a.build?.[k]&16?.84:1);a.shot=.125;a.ping=a.build?.[k]&2?null:{x:origin.x,z:origin.z,at:g.time};a.shield=0
 if(a.ping)report(g,a,[1,4,5,6,7,8,9].includes(k),origin)
 if(k===1){
  // The host advances each round independently. A target may move out of
  // the bullet path, or close a door between discharge and impact.
  const spread=(c.bot?c.scatter??w.spread:w.spread*(a.build?.[k]&32?.62:1)*(a.aim?.46:1)*(a.prone?.58:a.low?.8:1))
  yaw+=(Math.random()*2-1)*spread;pitch+=(Math.random()*2-1)*spread
  const x=origin.x,z=origin.z,dx=Math.sin(yaw),dz=-Math.cos(yaw),dy=Math.tan(pitch)
  const limit=ray(g,x,y,z,dx,dy,dz,455)
  const shot={i:a.i,x,y,z,yaw,pitch,dx,dz,dy,left:455,bot:!!c.bot}
  log(g,'fire',a.i,{x,y,z,X:x+dx*limit,Y:y+dy*limit,Z:z+dz*limit,gun:1,impacts:[]})
  if(advanceRound(g,shot,1/60))g.rounds.push(shot)
 }else resolveShot(g,a,c,k,origin,y,yaw,pitch)
}
function advanceRound(g,q,dt){
 const step=Math.min(q.left,850*dt/Math.hypot(1,q.dy))
 const hit=resolveShot(g,g.players[q.i],q,1,q,q.y,q.yaw,Math.atan(q.dy),step)
 if(hit)return false
 q.x+=q.dx*step;q.z+=q.dz*step;q.y+=q.dy*step;q.left-=step
 q.dy-=9.81*step/(850*850)
 return q.left>.001
}
function resolveShot(g,a,c,k,origin,y,yaw,pitch,limit){
 const w=arsenal[k]
 let hits=new Map(),trace,yHits=0
 const impacts=[],parked=new Map()
 for(let j=0;j<(k===3?9:1);j++){
  let spread=k===1?0:c.bot?c.scatter??w.spread:w.spread*(a.build?.[k]&32?.62:1)*(a.aim?.46:1)*(a.prone?.58:a.low?.8:1)
  let u=k===1?yaw:yaw+(Math.random()*2-1)*spread,v=k===1?pitch:pitch+(Math.random()*2-1)*spread
  const contact={}
  let dx=Math.sin(u),dz=-Math.cos(u),dy=Math.tan(v),len=ray(g,origin.x,y,origin.z,dx,dy,dz,k===3?34:k===1?limit:250,0,contact)
  let victim=null,head=false
  const beast=g.yeti
  let struck=false
  if(beast&&beast.hp>0&&!ally(beast.owner,a.i)){
   let u=beast.x-origin.x,v=beast.z-origin.z,s=u*dx+v*dz,h=y+s*dy-beast.y
   if(s>0&&s<len&&Math.abs(u*dz-v*dx)<1&&h>=0&&h<3.55){len=s;struck=true}
  }
  let chassisHit
  for(const v of g.vehicles)if(v.driver<0&&!v.respawn){
   const t=chassis(v,origin,y,dx,dy,dz)
   if(t>0&&t<len){len=t;chassisHit=v}
  }
  let soldierHit
  for(const q of g.squad)if(!ally(q.i,a.i)&&q.hp){
   const u=q.x-origin.x,v=q.z-origin.z,s=u*dx+v*dz,h=y+s*dy-q.y
   if(s>0&&s<len&&Math.abs(u*dz-v*dx)<.55&&h>=0&&h<1.96){len=s;soldierHit=q}
  }
  for(const target of g.players){
   if(ally(target.i,a.i)||target.dead||target.off)continue
   const top=y+dy*((target.x-origin.x)*dx+(target.z-origin.z)*dz)-target.y
   const centre=top>(target.prone?.22:target.low?.4:.85)?shoulder(target):target
   const x=centre.x-origin.x,z=centre.z-origin.z,along=x*dx+z*dz,h=y+dy*along-target.y
   if(along>0&&along<len&&Math.abs(x*dz-z*dx)<(target.air?1.55:target.tank?1.92:target.ride>=0?.84:.50)&&h>=0&&h<(target.air?2.6:target.tank?2.7:target.ride>=0?1.95:target.prone?.62:target.low?1.02:1.95)){
    victim=target;len=along;head=Math.abs(x*dz-z*dx)<.25&&h>(target.prone?.35:target.low?.65:1.55)&&target.ride<0&&(!c.bot||g.level===2)
   }
  }
  if(victim){
   const damage=hits.get(victim)||{count:0,head:0}
   damage.count++;damage.head+=Number(head);hits.set(victim,damage)
   contact.kind=victim.ride>=0?'vehicle':'suit';contact.face=0
  }
  else if(soldierHit){
   const q=soldierHit,cap=y+len*dy-q.y>1.55&&Math.abs((q.x-origin.x)*dz-(q.z-origin.z)*dx)<.25
   hurtTrooper(g,q,cap&&k===1?q.hp:w.power*(cap?1.5:1),log,cap);contact.kind='suit';contact.face=0
  }
  else if(chassisHit){
   parked.set(chassisHit,(parked.get(chassisHit)||0)+w.power)
   contact.kind='vehicle';contact.face=0
  }
  else if(struck){yHits++;contact.kind='ice';contact.face=0}
  if(g.bear&&g.bear.leave>g.time){
   const o=g.bear,x=o.x-origin.x,z=o.z-origin.z,t=x*dx+z*dz
   if(t>0&&t<len&&Math.abs(x*dz-z*dx)<1.25&&Math.abs(y+dy*t-o.y-1)<1.08){
    o.leave=g.time;o.swipe=0;o.think=0
    log(g,'message',a.i,{text:'Polar bear scared off'})
   }
  }
  if(contact.kind)impacts.push([origin.x+len*dx,y+len*dy,origin.z+len*dz,contact.kind,contact.face])
  if(!j)trace={x:origin.x,y,z:origin.z,X:origin.x+len*dx,Y:y+len*dy,Z:origin.z+len*dz,gun:k}
  for(let t of g.traps)if(!ally(t.i,a.i)){
   let s=(t.x-origin.x)*dx+(t.z-origin.z)*dz
   if(s>0&&s<len+.25&&Math.hypot(t.x-origin.x-s*dx,t.z-origin.z-s*dz,y+dy*s-t.y-.13)<.46)t.life=0
  }
 }
 if(yHits){
  const q=g.yeti
  q.hp=Math.max(0,q.hp-yHits*w.power);q.hit=.22
  log(g,'ice',a.i,{x:q.x,y:q.y+1.65,z:q.z})
  if(!q.hp){q.fall=1.15;log(g,'slain',a.i,{x:q.x,y:q.y+.8,z:q.z})}
 }
 if(k!==1||impacts.length)log(g,k===1?'arrival':'fire',a.i,{...trace,impacts})
 for(let [v,value] of parked){
  v.hp=Math.max(0,v.hp-value)
  if(!v.hp)destroy(g,v,a.i)
 }
 if(k===6&&impacts.length){
  const p={x:trace.X,y:trace.Y,z:trace.Z}
  damageSite(g,p,105,1.6,a.i,log)
  log(g,'burst',a.i,p)
  const splash=o=>Math.round(68-12*Math.hypot(dist(o,p),o.y+.8-p.y))
  for(const b of g.players)if(!ally(a.i,b.i)&&!hits.has(b)&&splash(b)>0&&sight(g,p,b,p.y+.1,eye(b)))damage(g,b.i,splash(b),a.i,w.name)
  for(const q of g.squad)if(!ally(q.i,a.i)&&splash(q)>0&&sight(g,p,q,p.y+.1,q.y+1))hurtTrooper(g,q,splash(q),log)
 }
 if(k===7&&impacts.length&&!hits.size&&!parked.size&&['wall','sill','partition','roof','door','lintel'].includes(impacts[0][3]))
  damageSite(g,{x:trace.X,y:trace.Y,z:trace.Z},25,.35,a.i,log)
 for(const [b,{count,head}] of hits)damage(g,b.i,w.power*(count+.5*head)*(k===1&&a.build?.[k]&32?1.08:1),a.i,head?'Headshot':w.name,null,!!head,k===1&&head>0)
 return !!impacts.length
}
function blink(g,a,c){
 const yaw=a.yaw+Math.atan2(c.s||0,c.m||0)
 // Search near the requested heading first. Escape danger zones even at a map edge.
 const direction=[0,.26,-.26,.52,-.52,.79,-.79,1.2,-1.2,1.57,-1.57,2.1,-2.1,2.62,-2.62,Math.PI]
 for(const angle of direction)for(let d=24;d>=10;d-=2){
  const x=a.x+Math.sin(yaw+angle)*d,z=a.z-Math.cos(yaw+angle)*d
  if(blocked(g,x,z,1))continue
  const p={x,z,y:floor(x,z,g.map),i:a.i,ride:-1}
  if(g.vehicles.some(v=>!v.respawn&&Math.abs(v.y-p.y)<4&&dist(v,p)<(v.type==='heli'?4:v.type==='tank'?3.7:2)))continue
  if(g.players.some(b=>!b.dead&&dist(p,b)<3)||g.traps.some(t=>!ally(t.i,a.i)&&t.type!==3&&dist(p,t)<4))continue
  if((incoming(g,p)||g.fires.some(s=>!ally(s.i,a.i)&&insideFire(s,p))||g.storms.some(s=>!ally(s.i,a.i)&&dist(s,p)<radius))&&!sheltered(g,p))continue
  log(g,'blink',a.i,{x:a.x,y:a.y,z:a.z,X:x,Y:p.y,Z:z})
  Object.assign(a,{x,z,y:p.y,roof:-1,slow:0,freeze:0,camo:0,blend:0,blinkAt:g.time+30,lock:0,aim:false,cd:Math.max(.28,a.cd)})
  if(!a.i)g.lock=null
  return true
 }
 log(g,'message',a.i,{text:'No clear landing · Blink saved'})
 return false
}
export function step(g,dt,inputs){
 if(g.win>=0)return
 g.time+=dt;if(g.time<0)return
 repair(g)
 g.rounds=g.rounds.filter(q=>advanceRound(g,q,dt))
 g.signals=g.signals.filter(p=>p.end>g.time)
 for(let m of g.med)m.cool=Math.max(0,m.cool-dt)
 for(let v of g.vehicles)if(v.respawn&&(v.respawn=Math.max(0,v.respawn-dt))===0)Object.assign(v,{...(v.type==='heli'?{flares:1,jam:0}:{}),x:v.ox,z:v.oz,y:0,hp:v.max,yaw:v.oz>0?0:Math.PI,speed:0})
 for(let a of g.players){
  if(g.win>=0)break
  if(a.off)continue
  let c=inputs[a.i]||{},b=rival(g,a)
  if(a.dead){
   a.dead=Math.max(0,a.dead-dt)
   if(!a.dead){
    const j=side(a.i),opts=[[0,-8,8][a.i>>1],-37,44,-62,72].map(x=>({x:j*x,z:j*startZ}))
    const spawnPoint=opts.find(p=>!blocked(g,p.x,p.z,1)&&g.players.every(o=>o.dead||o.off||(ally(o.i,a.i)?dist(p,o)>3:dist(p,o)>38&&!sight(g,p,o,1.6,eye(o)))))||opts.find(p=>!blocked(g,p.x,p.z,1)&&!g.players.some(o=>!o.dead&&dist(p,o)<3))||opts[0]
    Object.assign(a,spawn(a.i,a.classId??a.gun),spawnPoint,{seq:c.seq||0,score:a.score,strike:a.strike,napalm:a.napalm,blinkAt:a.blinkAt,life:a.life+1,shield:3})
    if(g.frontier)baseKit(a)
   }
   continue
  }
  for(let k of ['swing','cd','shot','shield','hit','slow','scan','freeze','cool','camo','rush','armour','ir','irCool'])a[k]=Math.max(0,a[k]-dt)
  a.yaw=c.yaw??a.yaw;a.pitch=clamp(c.pitch||0,-1.28,1.28)
  if(a.climb){a.blend=0;ascend(g,a,dt);continue}
  if(c.jump)startJump(g,a,c,log)
  if(a.leap)c={...c,command:false,skill:false,blink:false,mount:false,use:false,low:false,prone:false,lean:0}
  if(c.signal){
   const placed=plant(g,a,(p,q)=>sight(g,p,q,p.y+.42,p.y+.42),(x,z)=>floor(x,z,g.map))
   log(g,'message',a.i,{text:placed?'Flare wire set · Arms in 1.4s':'Wire unavailable · Find level ground'})
  }
  if(c.slide){
   const launched=!whiteout(g,a)&&launchSlide(g,a,c.slide)
   log(g,'message',a.i,{text:launched?'Avalanche rocket fired':'Route unavailable · Check map'})
  }
  if(c.mount)mount(g,a,log)
  if(a.mounted){
   if(c.blink||c.use||c.skill||c.launch||c.swap||c.select)log(g,'message',a.i,{text:'Pack cannon first'})
   c={...c,m:0,s:0,lean:0,blink:false,skill:false,launch:false,use:false,swap:false,select:0,low:false,prone:false}
  }
  if(c.blink&&a.ride<0&&g.time>=a.blinkAt&&blink(g,a,c))continue
  if(c.use)interact(g,a)
  if(a.dead||a.climb){a.blend=0;continue}
  if(c.patrol&&validTarget(c.patrol,g.span)&&!whiteout(g,a))scramble(g,a,c.patrol,log)
  if(c.knife&&a.ride<0&&!a.mounted&&!a.leap){
   a.knife=!a.knife;a.launcher=false;a.lock=a.reload=a.rush=0;a.cd=.23;a.aim=false;a.ping=null
   log(g,'message',a.i,{text:a.knife?'Covert · Close in from behind and press Fire':'Primary equipped'})
  }
  if(c.power&&a.superScope&&equipped(a)===1)a.longZoom=!a.longZoom
  if(c.infra&&!whiteout(g,a)){
   if(c.zoom&&!a.knife&&equipped(a)===1)a.thermal=!a.thermal
   else if(!a.irCool){a.ir=9;a.irCool=24}
  }
  if((c.drop||c.burn||c.directive)&&!whiteout(g,a))callSupport(g,a,c,log)
  if(c.salvo&&validTarget(c.salvo,g.span)&&g.time>=g.reloadAt[a.i]&&!whiteout(g,a)){
   if(b.dead||b.shield)log(g,'message',a.i,{text:'Enemy shield active · Strike saved'})
   else{
    for(const o of g.players)if(ally(a.i,o.i))g.reloadAt[o.i]=g.time+recharge
    const strike=salvoAt(g,a.i,c.salvo)
    g.barrages.push(strike)
    log(g,'barrage',a.i,{x:strike.x,z:strike.z})
   }
  }
  if(c.call)callYeti(g,a)
  if(c.blizzard&&a.strike&&!whiteout(g,a)&&!g.storms.some(s=>ally(s.i,a.i))){
   if(b.dead||b.shield)log(g,'message',a.i,{text:'Wait for enemy deployment shield to clear'})
   else{
    a.strike=false
    g.storms.push({i:a.i,x:b.x,z:b.z,y:floor(b.x,b.z,g.map),timer:3,pulses:0,target:b.i,life:b.life})
    log(g,'storm',a.i)
   }
  }
  if(c.skill)ability(g,a)
  if(a.climb){a.blend=0;continue}
  if(c.change){a.trap=(a.trap+1)%trapNames.length;log(g,'message',a.i,{text:trapNames[a.trap]+' · '+trapHelp[a.trap]})}
  if(c.command){
   if(a.trap!==5)lay(g,a)
   else if(a.signalAt>g.time)log(g,'message',a.i,{text:'Manual flare ready in '+Math.ceil(a.signalAt-g.time)+'s'})
   else signal(g,a,eye,damage,hurtTrooper,log)
  }
  if(c.frag||c.plastic)toss(g,a,c,eye,log)
  if(c.launch&&a.ride<0){
   a.knife=false;a.launcher=!a.launcher;a.lock=0;a.cd=.25;a.reload=0
  }
  if(g.frontier){
   if(a.ride<0&&!a.mounted&&c.fit){applyKit(a,c.fit);for(const n of [0,1,2,3,8,9])a.clips[n]=Math.min(a.clips[n],capacity(a,n,arsenal[n]))}
   if(!a.air&&!a.tank&&!a.mounted&&(c.swap||c.select)&&!switchGun(a,c.select)&&!a.bot)log(g,'message',a.i,{text:'Find that weapon at a W marker'})
  }else if(!a.air&&!a.tank&&(c.swap||c.select)){
   a.launcher=false;a.lock=0
   a.knife=false;const wasRare=a.special
   a.special=!!(!c.select&&a.rare&&!wasRare&&a.gun===3)
   if(!a.special)a.gun=c.select?clamp(Math.round(c.select)-1,0,3):wasRare?0:(a.gun+1)%4
   a.cd=.22;a.reload=0
  }
  let k=equipped(a),w=arsenal[k]
  if(a.reload){a.reload=Math.max(0,a.reload-dt);if(!a.reload)a.clips[k]=capacity(a,k,w)}
  else if((c.reload||!a.clips[k])&&a.clips[k]<capacity(a,k,w))a.reload=w.load*(a.build?.[k]&8?.65:1)
  a.aim=!!c.zoom&&!a.reload&&!a.knife;a.prone=a.ride===-1&&!!c.prone;a.low=a.ride===-1&&!a.prone&&!!c.low
  let m=c.m||0,s=c.s||0,mag=Math.max(1,Math.hypot(s,m)),v=g.vehicles[a.ride]
  a.silent=a.knife&&!a.scan&&!a.swing&&!a.hit&&!a.leap
  // Holding still in open snow activates the sniper's passive cover.
  if(snowy(g,a)&&!m&&!s&&!a.shot&&!a.reload&&!a.scan&&!a.freeze&&g.time-a.last>1.6){
   a.blend=Math.min(1,a.blend+dt/1.25)
   if(a.blend===1)a.ping=null
  }else a.blend=0
  let speed=drag(g,a)*(c.bot?6.8:a.prone?1.65:a.low?3:a.knife?4.8:a.aim?4:a.rush?18:c.run?12:8.8)*(a.freeze?0:a.slow?.23:1)
  if(v){
   if(a.freeze){m=s=v.speed=0}
   let goal=drag(g,a)*m*(a.air?26:a.tank?13:32)*(a.slow?.28:1)
   v.speed+=(goal-v.speed)*Math.min(1,dt*(a.air?3.7:a.tank?2.4:4.6))
   v.yaw+=wrap(a.yaw-v.yaw)*Math.min(1,dt*(a.tank?2.7:6))
   let dx=Math.sin(v.yaw)*v.speed+Math.cos(v.yaw)*s*(a.air?15:a.tank?4:6),dz=-Math.cos(v.yaw)*v.speed+Math.sin(v.yaw)*s*(a.air?15:a.tank?4:6)
   if(a.air){
    a.y=Math.min(30,a.y+dt*12)
    if(a.y>26){a.x=clamp(a.x+dx*dt,4-g.span,g.span-4);a.z=clamp(a.z+dz*dt,-extent+4,extent-4)}
   }else move(g,a,dx*dt,dz*dt,a.tank?2.12:.95)
   Object.assign(v,{x:a.x,y:a.y,z:a.z})
  }else{
   let dyaw=a.yaw,pace=dt*speed/mag
   if(a.leap)advanceJump(g,a,dt,move,c)
   else move(g,a,(Math.sin(dyaw)*m+Math.cos(dyaw)*s)*pace,(-Math.cos(dyaw)*m+Math.sin(dyaw)*s)*pace,.45)
   a.walk+=dt*Math.min(1,Math.hypot(m,s))*speed*1.65
   for(let p of g.med)if(!a.leap&&!p.cool&&Math.abs(a.y-p.y)<2&&dist(p,a)<2.05&&sight(g,a,p,a.y+.9,p.y+.55)&&(a.hp<maxHP||a.kit<4||a.frags<2||!a.charges&&!g.bombs.some(p=>p.i===a.i&&p.sticky))){
    a.hp=maxHP;a.kit=4;a.frags=2;if(!g.bombs.some(p=>p.i===a.i&&p.sticky))a.charges=1;p.cool=23;log(g,'message',a.i,{text:'Health and devices restored'})
   }
  }
  if(g.whistle.owner===-1&&dist(a,g.whistle)<2.3&&Math.abs(a.y-g.whistle.y)<2.5&&a.ride<0){
   g.whistle.owner=a.i;log(g,'message',a.i,{text:'Secret whistle found • Call the Yeti'})
  }
  if(g.time-a.last>13&&!g.squad.some(q=>q.healing&&q.patient===a.i))a.hp=Math.min(maxHP,a.hp+dt*3)
  const wanted=a.ride<0?clamp(c.lean||0,-1,1):0
  let lean=a.lean+(wanted-a.lean)*Math.min(1,dt*15)
  if(Math.abs(lean)<.005)a.lean=0
  else{
   const sign=Math.sign(lean)
   a.lean=sign*ray(g,a.x,eye(a),a.z,sign*Math.cos(a.yaw),0,sign*Math.sin(a.yaw),Math.abs(lean)*.5,.17)/.5
  }
  if(a.knife){
   if((c.fire||c.seq>a.seq)&&!a.cd&&!a.freeze&&!a.leap)stab(g,a,c,damage,log,hurtTrooper)
  }else if(k===5)guide(g,a,airTarget(g,a,rival(g,a,true,true)),c,dt)
  else if((c.fire||c.seq>a.seq)&&!a.reload&&!a.cd&&a.clips[k]>0){
   a.seq=c.seq||0;shoot(g,a,c)
  }
 }
 if(g.win>=0)return
 tickBombs(g,dt,{log,damage,destroy})
 if(g.win>=0)return
 support(g,dt)
 hunt(g,dt)
 g.traps=g.traps.filter(t=>{
  t.arm-=dt;t.life-=dt
  if(t.life<=0)return false
  const b=rival(g,t)
  if(t.type===4||t.type===3)return true
  if(t.arm<=0&&!b.dead&&!b.air&&!b.shield&&dist(t,b)<(t.type===1?9:3.6)&&Math.abs(t.y-b.y)<2&&sight(g,t,b,t.y+.32,eye(b))){
   if(t.type===1){b.scan=9;b.blend=0;damage(g,b.i,12,t.i,'Tracker beacon',t)}
   else if(t.type===2){b.freeze=3;b.camo=b.blend=0;damage(g,b.i,24,t.i,"Ice trap",t)}
   else{b.slow=3.2;damage(g,b.i,58,t.i,'Arc snare')}
   log(g,'pulse',t.i,{x:t.x,y:t.y,z:t.z,type:t.type})
   return false
  }
  return true
 })
 advance(g,[...g.players,...g.squad],(p,q)=>sight(g,p,q,p.y+.42,q.y+.42),
  p=>p.y>floor(p.x,p.z,g.map)+3||sheltered(g,p),
  (v,n,i,q)=>v.slot==null?damage(g,v.i,n,i,'Avalanche',q):hurtTrooper(g,v,n,log),
  (k,i,p)=>log(g,k,i,{x:p.x,z:p.z}))
 wildlifeStep(g,dt,log)
 objective(g,dt)
}
export const levels=[
 {name:'Relaxed',reaction:1.05,track:.35,error:.042,floor:.62,spread:.038,burst:.18,pause:2.42,range:74},
 {name:'Regular',reaction:.66,track:.22,error:.024,floor:.35,spread:.021,burst:.29,pause:2.14,range:104},
 {name:'Veteran',reaction:.34,track:.12,error:.014,floor:.19,spread:.012,burst:.41,pause:1.94,range:145}
]
export function bot(g){
 let [a,b]=g.players,t=g.time,d=dist(a,b),profile=levels[g.level]||levels[0]
 if(b.dead||a.dead||t<0){g.lock=null;return {bot:true,yaw:b.yaw}}
 if(whiteout(g,b)){
  g.lock=g.sky=g.spotted=null
  return {bot:true,yaw:b.yaw,pitch:b.pitch,m:1}
 }
 const fire=g.fires.find(s=>s.i!==b.i&&insideFire(s,b))
 if(fire&&!sheltered(g,b))return {bot:true,yaw:b.z>fire.z?Math.PI:0,m:1}
 const threat=incoming(g,b)
 if(threat&&threat.shots[0].at-t<.6+(g.level||0)*.55&&!sheltered(g,b)){
  g.lock=null
  return {bot:true,yaw:dist(b,threat)<.1?b.yaw:bearing(threat,b),m:1}
 }
 for(let [n,o] of g.doors.entries())if(!o.open&&Math.abs(o.base-b.y)<1.5&&dist(o,b)<2.8)toggleDoor(g,n,b)
 let decoy=g.squad.find(q=>q.i===0&&q.hp&&!q.air&&dist(q,b)<50&&sight(g,b,q,eye(b),q.y+1.25))
 if(decoy&&(concealed(b,a)||dist(b,decoy)<d||!sight(g,b,a,eye(b),eye(a)))){
  g.lock=null
  const aim=bearing(b,decoy),yaw=b.yaw+clamp(wrap(aim-b.yaw),-.061,.061)
  return {bot:true,launch:b.launcher,yaw,pitch:Math.atan2(decoy.y+1.21-eye(b),dist(b,decoy)),fire:Math.abs(wrap(yaw-aim))<.04&&t%1.42<.21,scatter:profile.error}
 }
 let y=g.yeti
 if(y?.owner===0&&y.hp&&dist(b,y)<34&&sight(g,b,y,eye(b),y.y+1.6)){
  g.lock=null
  g.spotted??=t
  let yaw=b.yaw+clamp(wrap(bearing(b,y)-b.yaw),-.064,.064)
  return {bot:true,launch:b.launcher,yaw,pitch:Math.atan2(y.y+1.6-eye(b),dist(b,y)),fire:t>g.spotted+profile.reaction&&Math.abs(wrap(yaw-bearing(b,y)))<.12&&(t-g.spotted)%1.3<.31,scatter:profile.error*1.6}
 }
 g.spotted=null
 if(a.air&&d<profile.range+26&&sight(g,b,a,eye(b),eye(a))){
  g.lock=null;g.sky??=t
  let yaw=b.yaw+clamp(wrap(bearing(b,a)-b.yaw),-.045,.045)
  return {bot:true,launch:!b.launcher,yaw,pitch:Math.atan2(eye(a)-eye(b),d),fire:t-g.sky>profile.reaction*3+.8}
 }
 g.sky=null
 if(b.launcher)return {bot:true,launch:true,yaw:b.yaw}
 let seen=d<profile.range&&!concealed(b,a)&&sight(g,b,a,eye(b),eye(a))
 if(seen){
  // Aim at the last observed position. Losing sight or a respawn resets acquisition.
  if(!g.lock)g.lock={fireAt:t+profile.reaction+Math.random()*.28,sampleAt:t}
  let aim=g.lock
  if(t>=aim.sampleAt){
   const drift=profile.error+profile.floor/Math.max(2,d)
   aim.yaw=bearing(b,a)+(Math.random()*2-1)*drift
   aim.pitch=Math.atan2(eye(a)-eye(b)-(a.prone?.12:a.low?.23:.43),d)+(Math.random()*2-1)*drift*.55
   aim.sampleAt=t+profile.track
   g.target={x:a.x,z:a.z};g.expire=t+15
  }
  let yaw=b.yaw+clamp(wrap(aim.yaw-b.yaw),-.061,.061)
  let fire=t>=aim.fireAt&&(t-aim.fireAt)%profile.pause<profile.burst&&Math.abs(wrap(yaw-aim.yaw))<.04&&!a.shield
  return {bot:true,yaw,pitch:aim.pitch,m:d>25?1:d<7?-.5:0,s:Math.cos(t*1.8)*.6,fire,scatter:profile.spread+.28/Math.max(2,d)}
 }
 g.lock=null
 if(covert(b,a)&&!g.target)return {bot:true,yaw:b.yaw,m:.38}
 if(g.hold){
  if(dist(b,zone)<8)return {bot:true,yaw:bearing(b,a)}
  if(t>=(g.think??-4)){g.dir=path(g,b,zone);g.think=t+.16}
  return {bot:true,yaw:g.dir,m:1}
 }
 if(a.ping&&t-a.ping.at<1.5){g.target=a.ping;g.expire=t+40}
 let fake=g.traps.find(t=>t.i===0&&t.type===3&&t.arm<0&&dist(t,b)<90)
 if(fake&&dist(fake,b)>3){g.target=fake;g.expire=t+5}
 else if(fake)fake.life=0
 if(!g.target||dist(b,g.target)<2||t>g.expire){
  const pts=[[0,0],[0,186],[-27,43],[-27,172],[45,135],[48,39],[0,186]]
  let [x,z]=pts[g.index||0];g.index=((g.index||0)+1)%pts.length;g.target={x,z};g.expire=t+39
 }
 if(t>=(g.think??-4)){g.dir=path(g,b,g.target);g.think=t+.16}
 return {bot:true,yaw:g.dir,m:1}
}

export const specials=['Rush','Rappel','Camo','Armour']
export const benefits=['Sprint at high speed for 7s','Rappel within 12 m of a tower, crane or bunker. Hold still in snow for 1.25s to blend in.','Blend into snow for 10s','Absorb 50% damage for 8s']
export function action(g,a){
 if(a.climb)return {label:(a.climb.down?'Descending':a.climb.rope?'Rappelling':'Climbing')+' · '+Math.floor(100*a.climb.elapsed/a.climb.duration)+'%'}
 if(a.mounted||a.leap)return {}
 if(a.ride>=0)return {label:a.air?'Land':'Exit'}
 if(a.roof<0){
  const pickup=nearby(g,a)
  if(pickup)return {pickup,label:pickup.k===10?'Fit Polar 16×':'Take '+arsenal[pickup.k].name}
  const door=g.doors.findIndex(o=>!o.broken&&Math.abs(a.y-o.base)<1.5&&dist(o,a)<3.3)
  if(door>=0)return {door,label:g.doors[door].open?'Close door':'Open door'}
  const vehicle=g.vehicles[nearest(g,a)]
  if(vehicle)return {label:vehicleName[vehicle.type]}
 }
 if(hallAt(g,a)&&a.y<4)return {}
 const route=bestRoute(g,a)
 if(route){
  const roof=route.n,r=g.roofs[roof]
  return {roof,route,label:route.hatch?(route.down?'Enter hatch':'Roof hatch'):route.down?'Descend':r.building?'Climb roof':r.tower?'Climb sniper tower':r.crane?'Climb crane':'Climb bunker'}
 }
 return {}
}
function toggleDoor(g,n,a){
 let o=g.doors[n]
 if(o.broken)return
 if(o.open&&[...g.players,...g.vehicles,...g.squad,g.yeti].some(b=>b&&!b.dead&&!b.respawn&&Math.abs(o.base-b.y)<2.6&&Math.abs(o.x-b.x)<o.w+.6&&Math.abs(o.z-b.z)<o.d+.6)){
  log(g,'message',a.i,{text:'Doorway occupied'});return
 }
 o.open=!o.open
 log(g,'door',a.i,{x:o.x,z:o.z})
 if(!o.open)return
 for(let t of g.traps)if(t.door===n&&t.arm<=0&&!ally(t.i,a.i)){
  damage(g,a.i,70,t.i,'Door charge');a.slow=2.4;t.life=0
  log(g,'pulse',t.i,{x:t.x,y:t.y,z:t.z,type:t.type})
 }
}
function climb(g,a,n){return startClimb(a,routeTo(g,a,n))}
function ability(g,a){
 let message=text=>log(g,'message',a.i,{text})
 if(a.air){
  const v=g.vehicles[a.ride]
  if(!v.flares)return message('Flares spent · Break sight')
  v.flares=0;v.jam=g.time+3;v.fxX=v.x;v.fxY=v.y+1;v.fxZ=v.z;v.fxYaw=a.yaw
  const source={x:a.x,y:a.y+1,z:a.z,yaw:a.yaw}
  log(g,'flares',a.i,source)
  for(const b of g.players)if(b.lockTarget===a.i)b.lock=0
  for(const r of g.rockets)if(r.target===a.i&&r.ride===a.ride&&!r.decoy){
   const s=r.i%4<2?1:-1
   r.decoy={x:a.x+Math.cos(a.yaw)*s*11,y:a.y-5,z:a.z+Math.sin(a.yaw)*s*11}
   r.life=Math.min(1.55,r.life)
  }
  return message('Flares out · Lock broken for 3s')
 }
 if(a.ride>=0)return message('Exit vehicle to use your skill')
 const skill=a.classId??a.gun
 if(skill===1){
  if(startClimb(a,bestRoute(g,a,true)))return
  const r=g.roofs.reduce((best,o)=>dist(o,a)<dist(best,a)?o:best)
  const gap=Math.hypot(Math.max(0,Math.abs(a.x-r.x)-(r.crane?1.5:7)),Math.max(0,Math.abs(a.z-r.z)-(r.crane?2:5.35)))
  return message(gap<=12?'Move outside to a clear side of the '+structure(r):'Nearest '+structure(r)+' · '+Math.ceil(gap)+' m · Get within 12 m')
 }else{
  if(a.cool)return message('Skill ready in '+Math.ceil(a.cool)+'s')
  if(skill===0)a.rush=7
  if(skill===2)a.camo=10
  if(skill===3)a.armour=8
  a.cool=23;message(specials[skill]+' active')
 }
}
function hideWhistle(g){
 let spots=[[18,133],[-48,94],[-29,66],[3,77],[54,119],[11,151],[39,81],[-11,108]].filter(([x,z])=>!blocked(g,x,z,1.2))
 let [x,z]=spots[Math.floor(Math.random()*spots.length)]
 let j=Math.random()<.5?-1:1;x*=j;z*=j
 return {x,z,y:floor(x,z,g.map),owner:-1,next:0}
}
function callYeti(g,a){
 if(g.whistle.owner!==a.i)return
 let b=rival(g,a)
 if(b.dead)return
 const {x,z}=g.caves[1]
 g.yeti={x,z,y:floor(x,z,g.map),yaw:bearing({x,z},b),owner:a.i,target:b.i,roof:-1,walk:0,life:52,hp:120,cd:0,wake:1.6,hit:0,swing:0}
 g.whistle={owner:-2,next:g.time+62}
 g.track=0;log(g,'whistle',a.i)
}
function hunt(g,dt){
 if(g.whistle.owner===-2&&g.time>=g.whistle.next)g.whistle=hideWhistle(g)
 let y=g.yeti
 if(!y)return
 let b=g.players[y.target]||rival(g,{...y,i:y.owner})
 if(y.fall){if((y.fall-=dt)<=0)g.yeti=null;return}
 if(b.dead||(y.life-=dt)<=0){log(g,'message',b.i,{text:'Hunt over'});g.yeti=null;return}
 y.hit=Math.max(0,y.hit-dt)
 if((y.wake=Math.max(0,y.wake-dt)))return
 if(y.climb){ascend(g,y,dt);return}
 y.cd=Math.max(0,y.cd-dt)
 let target=b
 if(y.roof!==b.roof){
  if(y.roof>=0){climb(g,y,y.roof);return}
  let r=g.roofs[b.roof];target={x:r.lx,z:r.lz}
  if(dist(y,target)<1.8&&climb(g,y,b.roof))return
 }
 if(g.time>=g.track){
  g.track=g.time+.13
  for(let door of g.doors)if(!door.open&&Math.abs(door.base-y.y)<1.6&&dist(y,door)<3)door.open=true
  y.yaw=y.roof>=0?bearing(y,target):path(g,y,target)
 }
 const reaches=()=>dist(y,b)<3.35&&Math.abs(y.y-b.y)<2.6&&sight(g,y,b,y.y+1.42,eye(b))&&!b.air
 if(y.swing){
  y.swing=Math.max(0,y.swing-dt)
  if(!y.swing){if(reaches())damage(g,b.i,33,y.owner,'Yeti');y.cd=1.25}
 }else if(reaches()){
  if(!y.cd)y.swing=.67
 }else{
  const speed=dt*11.5
  move(g,y,speed*Math.sin(y.yaw),-speed*Math.cos(y.yaw),.45)
  y.walk+=dt*11
 }
}

export const radius=16
export function sheltered(g,a){
 return g.ceilings.some(o=>(o.k==='roof'||o.k==='vault')&&eye(a)<o.base&&Math.abs(a.x-o.x)<=o.w&&Math.abs(a.z-o.z)<=o.d)
}
function guide(g,a,b,c,dt){
 const origin=shoulder(a),d=dist(origin,b),slope=Math.atan2(eye(b)-eye(a),d)
 if(a.lockTarget!==b.i)a.lock=0
 a.lockTarget=b.i
 const visible=!whiteout(g,a)&&b.air&&!(g.vehicles[b.ride]?.jam>g.time)&&d<195&&Math.abs(wrap(a.yaw-bearing(origin,b)))<.18&&Math.abs(a.pitch-slope)<.18&&sight(g,origin,b,eye(a),eye(b))
 a.lock=visible&&!a.reload&&!a.cd?Math.min(1,a.lock+dt/(c.bot?2.3:.82)):0
 if(a.lock===1&&c.fire){
  a.seq=c.seq||0;a.camo=a.shield=a.clips[5]=a.lock=0;a.cd=.6;a.shot=.125
  g.rockets.push({i:a.i,x:origin.x,z:origin.z,y:eye(a),life:5,target:b.i,ride:b.ride,flight:b.flight})
  log(g,'launch',a.i)
 }
}
function support(g,dt){
 flightStep(g,dt,{damage,eye,log,concealed,sheltered})
 supportStep(g,dt,{log,damage,eye,concealed,whiteout,sheltered,destroy,maxHP})
 // Only the host resolves damage. Clients render the same six scheduled landings.
 g.barrages=g.barrages.filter(s=>{
  while(s.shots[s.landed]?.at<=g.time){
   const p=s.shots[s.landed++]
   if([...g.huts,...g.halls].some(h=>!h.hp&&Math.abs(h.x-p.x)<h.w+.21&&Math.abs(h.z-p.z)<h.d+.21))p.y=floor(p.x,p.z,g.map)
   log(g,'blast',s.i,{x:p.x,y:p.y,z:p.z,round:s.landed})
   const power=o=>Math.max(0,Math.round(114-13*Math.hypot(dist(o,p),o.y-p.y)))
   for(const b of g.players)if(!ally(s.i,b.i)&&power(b)&&!sheltered(g,b)&&sight(g,p,b,p.y+.72,eye(b))){
    damage(g,b.i,power(b),s.i,'Artillery')
   }
   for(const q of g.squad)if(!ally(q.i,s.i)&&power(q)&&!sheltered(g,q)&&sight(g,p,q,p.y+.72,q.y+1))hurtTrooper(g,q,power(q),log)
   for(const v of g.vehicles)if(v.driver<0&&!v.respawn&&power(v)&&sight(g,p,v,p.y+.72,v.y+.8)){
    v.hp=Math.max(0,v.hp-power(v))
    if(!v.hp)destroy(g,v,s.i)
   }
   damageSite(g,p,80,2.6,s.i,log)
   for(const t of g.traps)if(dist(t,p)<5&&Math.abs(t.y-p.y)<3)t.life=0
  }
  return s.landed<s.shots.length
 })
 g.rockets=g.rockets.filter(r=>{
  if(r.decoy){
   const t=r.decoy,d=Math.hypot(dist(r,t),t.y-r.y),f=Math.min(1,dt*61/Math.max(.01,d))
   for(const k of ['x','y','z'])r[k]+=(t[k]-r[k])*f
   if(d<=2||(r.life-=dt)<=0){log(g,'burst',r.i,{x:r.x,y:r.y,z:r.z});return false}
   return true
  }
  const craft=g.vehicles[r.ride]
  const b=r.target>=100?{...craft,air:!!craft?.patrol,ride:r.ride,flight:craft?.patrol?.since}:g.players[r.target??1-r.i]
  const distance=Math.hypot(dist(r,b),eye(b)-r.y),f=Math.min(1,dt*61/Math.max(distance,.01))
  let p={x:r.x+(b.x-r.x)*f,y:r.y+(eye(b)-r.y)*f,z:r.z+(b.z-r.z)*f}
  if(!b.air||r.ride!==b.ride||r.flight!==b.flight||(r.life-=dt)<=0||!sight(g,r,p,r.y,p.y)){
   log(g,'burst',r.i,{x:r.x,y:r.y,z:r.z});return false
  }
  Object.assign(r,p)
  if(distance<=2){
   if(r.target>=100){craft.hp=Math.max(0,craft.hp-arsenal[5].power);log(g,'burst',r.i,p);if(!craft.hp)destroy(g,craft,r.i)}
   else damage(g,b.i,arsenal[5].power,r.i,arsenal[5].name)
   return false
  }
  return true
 })
 g.storms=g.storms.filter(s=>{
  s.timer-=dt;drift(g,s,dt,sheltered)
  if(s.pulses<4&&s.timer<=-1.15*s.pulses){
   s.pulses++
   for(const b of g.players)if(!ally(b.i,s.i)&&!b.dead&&!b.shield&&dist(s,b)<radius&&!sheltered(g,b)){
    b.slow=.32;b.lock=0;damage(g,b.i,32,s.i,'Blizzard strike')
   }
  }
  return s.timer> -4
 })
}
