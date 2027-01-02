// Rift Siege: a replayable survival run. Plain data on the host clock, like every other mode,
// so a squad can share it. Nothing here touches the campaign, its save or the renderer.
import {fresh,addPilot,clamp,dist,groundDist,mark,facing} from './campaign.js'
import {control,obstruction,collide} from './sim.js'
const {sin,cos,min,max,hypot,atan2,PI,floor,ceil}=Math
export const LAST=10,CAP=24
export const foes={
 skitter:{name:'Skitter',hp:38,y:.72,r:.66,speed:7.1,value:60,cost:1,from:1},
 trooper:{name:'Trooper',hp:72,y:1.2,r:.52,head:.62,speed:3.2,value:100,cost:2,from:1},
 lancer:{name:'Lancer',hp:60,y:2.65,r:.72,speed:4.2,value:160,cost:3,from:2},
 bomber:{name:'Bomber',hp:52,y:.72,r:.74,speed:5,value:120,cost:2,from:3},
 brute:{name:'Brute',hp:330,y:1.5,r:1.05,head:1.05,speed:2.3,value:400,cost:7,from:4},
 harbinger:{name:'Harbinger',hp:2700,y:4.7,r:2.3,speed:1.7,value:5000,cost:99,from:5}
}
// Upgrade cards. `max` is the most copies one pilot can hold.
export const cards={
 coils:{name:'Overcharged coils',icon:'bolt',max:5,tier:0,text:'All weapons deal 16% more damage.'},
 cyclers:{name:'Rapid cyclers',icon:'target',max:4,tier:0,text:'Fire 14% faster.'},
 vents:{name:'Cryo vents',icon:'gear',max:3,tier:0,text:'Weapons build 24% less heat.'},
 aegis:{name:'Aegis weave',icon:'shield',max:4,tier:0,text:'+25 maximum shield.'},
 plating:{name:'Ceramic plating',icon:'shield',max:4,tier:0,text:'+25 maximum health, and heal to full.'},
 boots:{name:'Phase boots',icon:'play',max:3,tier:0,text:'Run 8% faster. Dash recharges 22% sooner.'},
 marksman:{name:'Marksman',icon:'target',max:3,tier:0,text:'Critical hits deal 40% more damage.'},
 capacitor:{name:'Quick capacitor',icon:'bolt',max:2,tier:0,text:'Shields start recharging 1.2 s sooner.'},
 siphon:{name:'Siphon',icon:'shield',max:3,tier:1,text:'Each kill restores 6 shield.'},
 twin:{name:'Twin dash',icon:'play',max:2,tier:1,text:'Store one more dash.'},
 warhead:{name:'Heavy warheads',icon:'mortar',max:3,tier:1,text:'Rockets hit 30% harder in a wider blast.'},
 blade:{name:'Storm blade',icon:'bolt',max:3,tier:1,text:'The sabre deals 45% more and hits everyone in front of you.'},
 chain:{name:'Chain arc',icon:'bolt',max:3,tier:1,text:'Kills throw lightning at the nearest enemy.'},
 rift:{name:'Rift rounds',icon:'mortar',max:3,tier:2,text:'Critical hits burst and damage enemies nearby.'},
 drone:{name:'Sentry drone',icon:'skyguard',max:3,tier:2,text:'A drone orbits you and shoots the closest enemy.'},
 uplink:{name:'Orbital uplink',icon:'target',max:2,tier:2,text:'Overdrive also calls five orbital shells.'},
 phoenix:{name:'Second wind',icon:'shield',max:2,tier:2,text:'+1 revive for this run.'}
}
export const tiers=['Standard','Advanced','Prototype']
const at=p=>({x:p.x,y:p.y,z:p.z})
const wrap=a=>atan2(sin(a),cos(a))
const lv=(p,id)=>p.mods?.[id]||0
const emit=(s,e)=>{s.events.push({...e,at:s.time,id:++s.uid})}
function rnd(s){const g=s.siege;g.seed=(Math.imul(1664525,g.seed)+1013904223)>>>0;return g.seed/4294967296}
const pick=(s,list)=>list[floor(rnd(s)*list.length)]
export const standing=s=>s.pilots.filter(p=>!p.dead)
export const remaining=s=>s.siege.queue.length+s.bots.length
export const dashes=p=>1+lv(p,'twin')
export const multiplier=g=>min(5,1+floor(g.combo/8)*.5)
export const guard=p=>50+25*lv(p,'aegis'),vital=p=>100+25*lv(p,'plating')
export function enlist(s,p){
 Object.assign(p,{mods:{},offer:null,picked:true,over:0,overUntil:-1,dash:1,dashAt:0,dashUntil:-1,shells:3,loading:0,revives:1,crits:0,kills:0,droneAt:0,
  x:p.id*1.6-1.2,y:1.7,z:-9+p.id*.6,yaw:0,pitch:.02,under:false,dead:0})
 tune(p);p.hp=p.vital;p.shield=p.guard
}
function tune(p){p.guard=guard(p);p.vital=vital(p);p.regen=4-1.2*lv(p,'capacitor')}
export function newSiege(world=0,seed=1){
 const s=fresh()
 s.drill=true;s.world=world;s.owners[world]=1;s.cleared[world]=true;s.guns=[0,1,2,3,4];s.cache=-1;s.phase='ground'
 s.siege={wave:0,phase:'break',timer:3.2,queue:[],rounds:[],scars:[],drops:[],waves:[],score:0,combo:0,comboAt:-9,best:0,kills:0,seed:(seed>>>0)||1,beam:null,over:null,started:0}
 enlist(s,s.pilots[0]);mark(s,'Hold the deck. Everything that lands is hostile.')
 return s
}
export function joinSiege(s,id){addPilot(s,id,false);const p=s.pilots.at(-1);enlist(s,p);if(s.siege.phase==='draft')deal(s,p)}
// ------------------------------------------------------------------ waves
export function compose(s,n){
 const g=s.siege,boss=n%5===0,list=[],team=s.pilots.length
 let budget=(6+n*5.4+n*n*.16)*(1+.5*(team-1))*(boss?.5:1)
 const options=Object.keys(foes).filter(k=>k!=='harbinger'&&foes[k].from<=n)
 // A newly unlocked enemy always appears, so each early wave teaches one thing.
 const fresh=options.filter(k=>foes[k].from===n)
 for(const k of fresh){list.push(k);budget-=foes[k].cost}
 while(budget>0&&list.length<46){
  const k=pick(s,options.filter(k=>foes[k].cost<=max(1,budget)&&(k!=='brute'||list.filter(a=>a==='brute').length<1+n/4)))
  list.push(k);budget-=foes[k].cost
 }
 for(let i=list.length-1;i>0;i--){const j=floor(rnd(s)*(i+1));[list[i],list[j]]=[list[j],list[i]]}
 g.queue=list.map((type,i)=>({type,at:.4+floor(i/3)*max(1.5,3.3-n*.12)+(i%3)*.32}))
 if(boss)g.queue.unshift({type:'harbinger',at:.2})
}
function beginWave(s){
 const g=s.siege;g.wave++;g.phase='wave';g.clock=0;g.beam=null
 compose(s,g.wave)
 emit(s,{kind:'wave',n:g.wave,boss:g.wave%5===0,...at(s.pilots[0])})
 const unlocked=Object.values(foes).find(f=>f.from===g.wave)
 mark(s,g.wave%5===0?'The Harbinger is here. Shoot the core when it opens.':unlocked&&g.wave>1?['','','Lancers. Dash when the beam turns white.','Bombers. Pop them next to their friends.','Brutes. Break the shield or get behind it.'][g.wave]||'':'')
}
export function spawnPoint(s,obs=[]){
 const team=standing(s),p=team.length?team[floor(rnd(s)*team.length)]:s.pilots[0]
 let best=null
 for(let i=0;i<14;i++){
  const a=(rnd(s)-.5)*PI*(s.siege.wave<3?1.1:2),r=20+rnd(s)*15
  const q={x:p.x-sin(p.yaw+a)*r,z:p.z-cos(p.yaw+a)*r}
  if(hypot(q.x,q.z)>47||groundDist(q,{x:0,z:4})<6)continue
  const room=min(...obs.map(o=>groundDist(o,q)-o.r),9,...team.map(t=>groundDist(t,q)-12))
  if(!best||room>best.room)best={...q,room}
  if(room>1.6)break
 }
 return best||{x:0,z:-34}
}
export function spawn(s,type,where){
 const f=foes[type],g=s.siege,n=max(1,g.wave),boss=type==='harbinger'
 const hp=Math.round(f.hp*(1+(boss?.55*(n/5-1):.09*(n-1)))*(boss?1+.6*(s.pilots.length-1):1))
 const b={id:++s.uid,type,siege:true,ai:true,evil:true,hp,max:hp,x:where.x,y:f.y,z:where.z,yaw:0,pitch:0,seed:s.uid,moving:0,cool:1+rnd(s)*1.2,charge:0,shot:-9,hurt:-9,stun:0,born:s.time,ready:s.time+(boss?2.6:1.05),act:'',vx:0,vz:0}
 if(type==='brute')b.shield=b.shieldMax=Math.round(190*(1+.07*(n-1)))
 if(boss){b.broken={};b.partL=b.partR=Math.round(hp*.14);b.leader=false;b.turn=0}
 const p=s.pilots[0];b.yaw=atan2(b.x-p.x,b.z-p.z)
 s.bots.push(b);emit(s,{kind:'warp',type,x:b.x,y:0,z:b.z,big:boss});return b
}
// ------------------------------------------------------------------ damage
// Spheres in world space. `mult` above 1 is a weak point.
export function zones(b){
 const f=foes[b.type],c=cos(b.yaw),n=sin(b.yaw),put=(x,y,z,r,mult,tag)=>({x:b.x+x*c+z*n,y,z:b.z-x*n+z*c,r,mult,tag})
 if(b.type==='harbinger'){
  const open=b.charge>.35,out=[put(0,4.7,-1.9,open?1.25:.9,open?2.4:.55,open?'core':'armor'),put(0,5.2,0,2.4,.6,'armor'),put(0,7.9,-1.1,.95,1.1,'head')]
  if(!b.broken.L)out.push(put(-3,6.7,0,1.25,1.25,'L'))
  if(!b.broken.R)out.push(put(3,6.7,0,1.25,1.25,'R'))
  for(const x of [-2.7,2.7])for(const z of [-2,2])out.push(put(x,1.8,z,.95,.45,'armor'))
  return out
 }
 const out=[put(0,b.y,0,f.r,1,'body')]
 if(f.head)out.push(put(0,b.y+f.head,-.12,b.type==='brute'?.36:.27,1.9,'head'))
 if(b.type==='trooper')out.push(put(0,.55,0,.4,.8,'body'))
 if(b.type==='brute')out.push(put(0,2.2,.1,.95,1,'body'),put(0,.7,0,.75,.8,'body'))
 if(b.type==='lancer')out.push(put(0,b.y,.55,.34,1.9,'head'))
 if(b.type==='bomber'&&b.charge>.2)out.push(put(0,b.y+.1,0,.8,1.5,'core'))
 return out
}
// Closest zone along a ray. `slack` is the aim assist radius in metres at that distance.
export function trace(s,o,v,range,slack=()=>0,skip=null){
 let hit=null
 for(const b of s.bots){
  if(b.hp<=0||skip?.has(b.id))continue
  let mine=null
  for(const q of zones(b)){
   const x=q.x-o.x,y=q.y-o.y,z=q.z-o.z,t=x*v.x+y*v.y+z*v.z
   if(t<=0||t-q.r>range)continue
   const off=hypot(x-v.x*t,y-v.y*t,z-v.z*t),extra=slack(t)*(q.mult>1?.28:1)
   if(off>q.r+extra)continue
   const depth=max(0,t-Math.sqrt(max(0,q.r*q.r-min(off,q.r)**2)))
   // A weak point wins over the body around it. That is what players aim for.
   if(!mine||q.mult>mine.q.mult)mine={b,q,depth,direct:off<=q.r}
  }
  if(mine&&(!hit||mine.depth<hit.depth))hit=mine
 }
 return hit
}
const powered=(s,p)=>p.overUntil>s.time
export function strikeFoe(s,b,amount,p,{tag='body',mult=1,pierce=false,from=null,point=null,quiet=false}={}){
 if(b.hp<=0||s.time<b.ready-.55)return 0
 const g=s.siege,crit=mult>1.3
 let dmg=amount*mult
 if(crit&&p)dmg*=1+.4*lv(p,'marksman')
 if(p&&powered(s,p))dmg*=1.4
 if(b.shield>0&&from&&!pierce&&b.stun<=0){
  const facingIt=cos(wrap(atan2(b.x-from.x,b.z-from.z)-b.yaw))>.25
  if(facingIt){
   b.shield=max(0,b.shield-dmg);b.hurt=s.time
   emit(s,{kind:'block',...(point||at(b)),broken:!b.shield})
   if(!b.shield){b.stun=2.2;b.charge=0;mark(s,'Shield broken')}
   if(p)p.hit=s.time
   return 0
  }
 }
 if(tag==='L'||tag==='R'){
  const key='part'+tag;b[key]-=dmg
  if(b[key]<=0&&!b.broken[tag]){b.broken[tag]=true;b.stun=2.4;b.charge=.8;boom(s,{x:b.x,y:6.7,z:b.z},3.2);mark(s,'Battery down. Hit the core!')}
 }
 dmg=min(b.hp,dmg);b.hp-=dmg;b.hurt=s.time
 if(p){p.hit=s.time;p.crit=crit?s.time:p.crit;if(!powered(s,p))p.over=min(100,p.over+dmg*.036)}
 if(!quiet)emit(s,{kind:'dmg',n:Math.round(dmg),crit,source:p?.id??-1,...(point||{x:b.x,y:b.y+.6,z:b.z})})
 if(crit&&p&&lv(p,'rift')&&!(p.riftAt>s.time)){
  p.riftAt=s.time+.25;emit(s,{kind:'rift',...(point||at(b))})
  splash(s,point||b,3.2,20*lv(p,'rift'),p,b.id)
 }
 if(b.hp<=0)slay(s,b,p)
 return dmg
}
function splash(s,c,radius,dmg,p,skip=-1){
 for(const a of [...s.bots]){
  if(a.id===skip||a.hp<=0)continue
  const d=dist(c,a)-(foes[a.type].r||.5)
  if(d<radius)strikeFoe(s,a,dmg*(1-.65*clamp(d/radius,0,1)),p,{point:{x:a.x,y:a.y+.5,z:a.z}})
 }
}
function slay(s,b,p){
 const g=s.siege,f=foes[b.type]
 g.kills++;s.kills++;g.combo++;g.comboAt=s.time;g.best=max(g.best,g.combo)
 const value=Math.round(f.value*multiplier(g));g.score+=value
 emit(s,{kind:'kill',type:b.type,value,source:p?.id??-1,...at(b),big:b.type==='brute'||b.type==='harbinger'})
 if(g.combo%10===0)emit(s,{kind:'streak',n:g.combo})
 if(p){
  p.kills++;p.score++
  if(lv(p,'siphon'))p.shield=min(p.guard,p.shield+6*lv(p,'siphon'))
  if(lv(p,'chain')){
   const near=s.bots.filter(a=>a.hp>0&&a.id!==b.id&&dist(a,b)<11).sort((a,c)=>dist(a,b)-dist(c,b))[0]
   if(near){emit(s,{kind:'chain',start:at(b),end:at(near)});strikeFoe(s,near,38*lv(p,'chain'),null)}
  }
 }
 if(b.type==='bomber'){boom(s,b,3);splash(s,b,5.2,95,p,b.id)}
 if(b.type==='harbinger'){
  boom(s,{x:b.x,y:4,z:b.z},6.6);g.beam=null;g.rounds=[]
  for(const a of s.bots)if(a.hp>0&&a.id!==b.id)a.hp=0
  for(let i=0;i<4;i++)drop(s,{x:b.x+sin(i*1.6)*2.5,z:b.z+cos(i*1.6)*2.5},i%2?'heal':'over')
 }else{
  const r=rnd(s),hurtTeam=standing(s).some(p=>p.hp<p.vital*.5)
  if(b.type==='brute')drop(s,b,hurtTeam?'heal':'over')
  else if(r<(hurtTeam?.17:.07))drop(s,b,'heal')
  else if(r<.27)drop(s,b,'over')
 }
}
function drop(s,w,kind){s.siege.drops.push({id:++s.uid,kind,x:w.x,y:.9,z:w.z,until:s.time+16});if(s.siege.drops.length>14)s.siege.drops.shift()}
function boom(s,w,power){
 const g=s.siege;emit(s,{kind:'burst',power,x:w.x,y:max(.2,w.y),z:w.z,source:-1})
 if(w.y<5){g.scars.push({x:w.x,z:w.z,at:s.time,size:power*.9});if(g.scars.length>10)g.scars.shift()}
}
// Later waves hurt more as well as arriving in larger numbers.
export const pressure=n=>1.1+.115*max(0,n-1)
export function wound(s,p,dmg,by,point){
 if(p.dead||s.siege.phase==='done')return false
 if(p.dashUntil>s.time||p.safeUntil>s.time){if(p.dashUntil>s.time&&!(p.evadeAt>s.time)){p.evadeAt=s.time+.5;p.over=min(100,p.over+4);emit(s,{kind:'evade',source:p.id,...at(p)})}return false}
 dmg*=pressure(s.siege.wave);if(powered(s,p))dmg*=.6
 const soak=min(p.shield,dmg);p.shield-=soak;dmg-=soak
 if(soak)emit(s,{kind:'shield',source:p.id,absorbed:soak,broken:p.shield<=0&&dmg>0})
 p.hp=max(0,p.hp-dmg);p.hurt=s.time;p.attacker=by?{id:by.id,...at(by)}:null
 if(p.hp>0)return true
 emit(s,{kind:'burst',...at(p),power:2,source:-1})
 s.siege.combo=0
 p.out=!p.revives
 if(p.revives>0){p.revives--;p.dead=3}
 else p.dead=14
 // A partner who is still up, or about to get up, keeps the run alive.
 if(!standing(s).length&&s.pilots.every(a=>a.out))finish(s,false)
 return true
}
// ------------------------------------------------------------------ player
const base=[{dmg:27,rate:.15,heat:.088,range:112,slack:d=>.1+d*.008},{dmg:118,rate:.4,heat:0,range:5.2,slack:()=>1.7},{dmg:17,rate:.58,heat:.25,range:34,slack:()=>.05},{dmg:165,rate:.84,heat:.34,range:170,slack:d=>.05+d*.005},{dmg:190,rate:.75,heat:0,range:95,slack:d=>.5+d*.02}]
export function shoot(s,p,obs){
 const g=p.gun,w=base[g]||base[0],v=facing(p),hot=powered(s,p)
 const power=w.dmg*(1+.16*lv(p,'coils')),walls=obstruction(p,v,w.range,obs)
 const floorAt=v.y<-.01?(p.y-.05)/-v.y:Infinity,limit=min(walls,floorAt)
 p.shot=s.time;p.cool=w.rate/((1+.14*lv(p,'cyclers'))*(hot?1.5:1))
 if(!hot)p.heat+=w.heat*(1-.24*lv(p,'vents'))
 if(p.heat>=1){p.jam=1.25;p.heat=1}
 const ray=(hit,end,extra={})=>emit(s,{kind:'ray',source:p.id,evil:false,start:at(p),end,hit:!!hit,g,...extra})
 if(g===4){
  if(!p.shells){p.cool=.12;return}
  const full=2+1;if(p.shells===full)p.loading=3
  p.shells--
  const hit=trace(s,p,v,limit,w.slack),d=hit?hit.depth:limit
  const to=hit?{x:hit.q.x,y:hit.q.y,z:hit.q.z}:{x:p.x+v.x*d,y:max(.15,p.y+v.y*d),z:p.z+v.z*d}
  const from={x:p.x+.3*cos(p.yaw)+v.x*.86,y:p.y-.19+v.y*.86,z:p.z-.3*sin(p.yaw)+v.z*.86}
  s.siege.rounds.push({id:++s.uid,kind:'rocket',from,to,at:s.time,flight:clamp(dist(from,to)/62,.1,1.7),apex:0,source:p.id,target:hit?.b.id??-1})
  emit(s,{kind:'shell',type:'rocket',source:p.id,...from});return
 }
 if(g===1){
  const targets=s.bots.filter(b=>b.hp>0&&groundDist(b,p)<w.range+foes[b.type].r&&cos(wrap(atan2(p.x-b.x,p.z-b.z)-p.yaw))>.45).sort((a,b)=>groundDist(a,p)-groundDist(b,p)).slice(0,lv(p,'blade')?9:2)
  emit(s,{kind:'arc',source:p.id,evil:false,start:at(p),end:{x:p.x+v.x*3,y:p.y+v.y*3,z:p.z+v.z*3},hit:targets.length>0,g})
  for(const b of targets)strikeFoe(s,b,power*(1+.45*lv(p,'blade')),p,{pierce:true,point:{x:b.x,y:b.y+.4,z:b.z}})
  return
 }
 if(g===2){
  for(let i=0;i<9;i++){
   const a=i*2.4,r=i?.018+.052*Math.sqrt(i/8):0,yaw=p.yaw+r*cos(a),tilt=p.pitch+r*.75*sin(a)
   const d={x:-sin(yaw)*cos(tilt),y:sin(tilt),z:-cos(yaw)*cos(tilt)},wall=obstruction(p,d,w.range,obs),hit=trace(s,p,d,min(wall,d.y<-.01?p.y/-d.y:Infinity),w.slack)
   const len=hit?hit.depth:min(wall,w.range),end={x:p.x+d.x*len,y:max(.02,p.y+d.y*len),z:p.z+d.z*len}
   if(hit)strikeFoe(s,hit.b,power*clamp(1.35-hit.depth/38,.35,1),p,{tag:hit.q.tag,mult:hit.q.mult,from:p,point:end,quiet:i%3!==0})
   ray(hit,end,{secondary:i>0})
  }
  return
 }
 // The rail lance punches through up to four targets in a line.
 const seen=new Set();let first=null,end=null
 for(let i=0;i<(g===3?4:1);i++){
  const hit=trace(s,p,v,limit,w.slack,seen)
  if(!hit)break
  seen.add(hit.b.id);first||=hit
  const point={x:p.x+v.x*hit.depth,y:p.y+v.y*hit.depth,z:p.z+v.z*hit.depth};end=point
  strikeFoe(s,hit.b,power*(1-.18*i)*(g===0?clamp(1.25-hit.depth/120,.6,1):1),p,{tag:hit.q.tag,mult:hit.q.mult,pierce:g===3,from:p,point})
 }
 const far=min(limit,w.range);if(!end||g===3)end={x:p.x+v.x*far,y:p.y+v.y*far,z:p.z+v.z*far}
 ray(first,end,{big:g===3})
}
function pilotStep(s,p,k,dt,obs){
 if(p.dead){
  p.dead=max(0,p.dead-dt)
  if(!p.dead){Object.assign(p,{out:false,hp:p.vital,shield:p.guard,heat:0,jam:0,safeUntil:s.time+2.5,cool:.2,shells:3,hurt:-9});
   for(const b of s.bots)if(b.type!=='harbinger'&&dist(b,p)<12)b.stun=max(b.stun,2)
   emit(s,{kind:'revive',source:p.id,...at(p)})}
  k.dx=k.dy=0;k.tap=k.dash=k.over=false;return
 }
 p.dash=min(dashes(p),p.dash+dt/(1.7*(1-.22*lv(p,'boots'))))
 if(k.dash&&p.dash>=1&&p.dashUntil<s.time){
  const f=k.forward||0,r=k.strafe||0,l=hypot(f,r),a=l>.15?atan2(-r,f):0
  p.dash--;p.dashYaw=p.yaw+a;p.dashUntil=s.time+.2;emit(s,{kind:'dash',source:p.id,...at(p)})
 }
 k.dash=false
 if(k.over&&p.over>=100){
  p.over=0;p.overUntil=s.time+8;p.heat=p.jam=0;p.shield=p.guard;emit(s,{kind:'overdrive',source:p.id,...at(p)})
  for(const b of s.bots)if(b.type!=='harbinger'&&dist(b,p)<9)b.stun=max(b.stun,1.3)
  if(lv(p,'uplink')){
   const list=[...s.bots].sort((a,b)=>b.hp-a.hp)
   for(let j=0;j<5*lv(p,'uplink');j++){const b=list[j%max(1,list.length)];if(b)s.siege.rounds.push({id:++s.uid,kind:'orbital',from:{x:b.x-19,y:65,z:b.z+9},to:{x:b.x+sin(j*2.5)*2,y:.6,z:b.z+cos(j*2.5)*2},at:s.time,flight:.9+j*.22,apex:0,source:p.id,target:-1})}
  }
 }
 k.over=false
 if(p.shells<3){p.loading-=dt*(powered(s,p)?2:1);if(p.loading<=0){p.shells++;p.loading=3}}
 const volley=[];control(s,p,k,dt,obs,false,volley)
 const boost=1+.08*lv(p,'boots')
 if(boost>1){p.x+=p.vx*dt*(boost-1);p.z+=p.vz*dt*(boost-1)}
 if(p.dashUntil>s.time){p.x-=sin(p.dashYaw)*21*dt;p.z-=cos(p.dashYaw)*21*dt}
 collide(p,obs)
 if(volley.length)shoot(s,p,obs)
 if(lv(p,'drone')&&s.time>p.droneAt){
  const t=s.bots.filter(b=>b.hp>0&&s.time>b.ready&&dist(b,p)<30).sort((a,b)=>dist(a,p)-dist(b,p))[0]
  if(t){p.droneAt=s.time+.55;const from={x:p.x+cos(s.time*1.7)*1.3,y:2.7,z:p.z+sin(s.time*1.7)*1.3};emit(s,{kind:'ray',drone:true,source:p.id,evil:false,start:from,end:at(t),hit:true,g:0,secondary:true});strikeFoe(s,t,11*lv(p,'drone'),p,{pierce:true,quiet:true})}
 }
}
// ------------------------------------------------------------------ enemies
function steer(s,b,x,z,speed,dt,obs){
 const f=foes[b.type];let dx=x-b.x,dz=z-b.z,l=hypot(dx,dz)
 if(l>.05){dx/=l;dz/=l}else dx=dz=0
 for(const a of s.bots)if(a.id!==b.id&&a.hp>0){
  const gap=groundDist(a,b),need=f.r+foes[a.type].r+.5
  if(gap<need){const k=(need-gap)/need*1.5;dx+=(b.x-a.x)/(gap||1)*k;dz+=(b.z-a.z)/(gap||1)*k}
 }
 if(b.type!=='harbinger'&&b.type!=='lancer')for(const o of obs){
  const ox=b.x-o.x,oz=b.z-o.z,gap=hypot(ox,oz)-o.r-f.r
  if(gap<1.5&&-(ox*dx+oz*dz)>0){
   // Slide round cover on whichever side the unit already favours.
   const side=(dx*oz-dz*ox)>0?1:-1,k=1.4*(1-max(0,gap)/1.5),n=hypot(ox,oz)||1
   dx+=k*side*oz/n+ox/n*k*.4;dz-=k*side*ox/n-oz/n*k*.4
  }
 }
 const n=hypot(dx,dz)||1,go=min(1,n)*speed,ease=1-Math.exp(-dt*(b.type==='skitter'?9:5))
 b.vx+=(dx/n*go-b.vx)*ease;b.vz+=(dz/n*go-b.vz)*ease;b.x+=b.vx*dt;b.z+=b.vz*dt
 b.moving=clamp(hypot(b.vx,b.vz)/max(2,speed),0,1)
}
function bolt(s,b,p,speed,dmg,spread,from){
 const o=from||{x:b.x,y:b.y+.1,z:b.z},l=dist(o,p)||1,lead=min(.35,l/speed*.55)
 const x=p.x+p.vx*lead-o.x+(rnd(s)-.5)*spread*l,y=p.y-.25-o.y+(rnd(s)-.5)*spread*l*.5,z=p.z+p.vz*lead-o.z+(rnd(s)-.5)*spread*l,n=hypot(x,y,z)||1
 s.bolts.push({id:++s.uid,...o,vx:x/n*speed,vy:y/n*speed,vz:z/n*speed,evil:true,target:p.id,owner:b.id,life:l/speed+.9,dmg})
 b.shot=s.time;b.firingAt=p.id
}
const sees=(b,p,obs)=>{const l=dist(b,p)||1,v={x:(p.x-b.x)/l,y:(p.y-b.y)/l,z:(p.z-b.z)/l};return obstruction(b,v,l,obs)>=l-.4}
function enemyStep(s,b,dt,obs){
 const g=s.siege,n=g.wave,f=foes[b.type],team=standing(s)
 if(s.time<b.ready){b.moving=0;return}
 if(b.stun>0){b.stun=max(0,b.stun-dt);b.moving=0;b.vx=b.vz=0;if(b.type!=='harbinger'){b.charge=0;b.act=''}return}
 const p=team.sort((a,c)=>groundDist(a,b)-groundDist(c,b))[0]
 if(!p){b.moving=0;b.charge=0;return}
 const d=groundDist(p,b),speed=f.speed*(1+min(.35,.022*n)),face=atan2(b.x-p.x,b.z-p.z)
 const turn=rate=>{b.yaw=wrap(b.yaw+clamp(wrap(face-b.yaw),-rate*dt,rate*dt))}
 b.cool-=dt
 if(b.type==='harbinger'){bossStep(s,b,p,d,dt,obs,turn,speed);return}
 if(b.type==='skitter'){
  if(b.act==='leap'){b.x-=sin(b.yaw)*15*dt;b.z-=cos(b.yaw)*15*dt;b.moving=1;if(!b.struck&&dist(b,p)<1.9){b.struck=true;wound(s,p,13,b)}if(s.time>b.until){b.act='';b.cool=1.3+rnd(s)*.7;b.charge=0}}
  else if(b.act==='coil'){b.charge=min(1,b.charge+dt/.42);b.moving=0;turn(9);if(b.charge>=1){b.act='leap';b.until=s.time+.36;b.struck=false;b.shot=s.time}}
  else{const a=face+sin(s.time*1.3+b.seed)*.7;turn(8);steer(s,b,d>6?p.x+sin(a)*3:p.x+sin(a)*5,d>6?p.z+cos(a)*3:p.z+cos(a)*5,speed,dt,obs);if(d<6.2&&b.cool<=0&&sees(b,p,obs)){b.act='coil';b.charge=0}}
 }else if(b.type==='trooper'){
  turn(5);const want=12+b.seed%5*2,orbit=face+(b.seed%2?1:-1)*(.35+.2*sin(s.time*.6+b.seed))
  steer(s,b,p.x+sin(orbit)*want,p.z+cos(orbit)*want,speed*(d>want+8?1.35:1),dt,obs)
  if(b.burst>0&&(b.gap-=dt)<=0){b.burst--;b.gap=.15;bolt(s,b,p,25+n*.5,7+n*.25,.045)}
  else if(b.cool<=0&&d<34&&sees(b,p,obs)){b.burst=3;b.gap=.25;b.cool=2.2+rnd(s)*1.3-min(.9,n*.08)}
 }else if(b.type==='lancer'){
  b.y=f.y+.25*sin(s.time*1.7+b.seed);const far=26+b.seed%4*2
  if(b.act==='aim'){
   b.charge=min(1,b.charge+dt/1.45);b.moving=.2
   // The last third of a second is locked, which leaves room to dodge.
   if(b.charge<.78){turn(4);b.aim={x:p.x,y:p.y-.2,z:p.z}}
   if(!sees(b,p,obs)&&b.charge<.6){b.act='';b.cool=1;b.charge=0}
   if(b.charge>=1){
    const a=b.aim||at(p),l=dist(b,a)||1,v={x:(a.x-b.x)/l,y:(a.y-b.y)/l,z:(a.z-b.z)/l},reach=min(obstruction(b,v,70,obs),v.y<0?b.y/-v.y:70)
    for(const q of team){const t=(q.x-b.x)*v.x+(q.y-b.y)*v.y+(q.z-b.z)*v.z;if(t>0&&t<reach+1&&hypot(q.x-b.x-v.x*t,(q.y-b.y-v.y*t)*.6,q.z-b.z-v.z*t)<.95)wound(s,q,28+n*.6,b)}
    emit(s,{kind:'ray',source:b.id,evil:true,rail:true,start:at(b),end:{x:b.x+v.x*reach,y:b.y+v.y*reach,z:b.z+v.z*reach},hit:true,g:3})
    b.shot=s.time;b.act='';b.charge=0;b.cool=3.1+rnd(s)*1.6
   }
  }else{turn(5);const a=face+(b.seed%2?.5:-.5);steer(s,b,p.x+sin(a)*far,p.z+cos(a)*far,speed,dt,obs);if(b.cool<=0&&d<46&&sees(b,p,obs)){b.act='aim';b.charge=0}}
 }else if(b.type==='bomber'){
  turn(7);if(d<3||b.charge>0){b.charge=min(1,b.charge+dt/.62);steer(s,b,p.x,p.z,speed*.45,dt,obs)
   if(b.charge>=1){b.hp=0;boom(s,b,3);for(const q of team)if(dist(q,b)<5.2)wound(s,q,38*(1-.5*dist(q,b)/5.2),b);splash(s,b,5,80,null,b.id);emit(s,{kind:'kill',type:b.type,value:0,source:-1,...at(b)})}}
  else steer(s,b,p.x,p.z,speed*(d>14?1.3:1),dt,obs)
 }else if(b.type==='brute'){
  turn(b.act==='spray'?1.5:2.2)
  if(b.act==='spray'){b.moving=0;b.gap-=dt;if(b.gap<=0){b.gap=.085;b.burst--;bolt(s,b,p,27,6+n*.2,.11,{x:b.x+.9*cos(b.yaw)-sin(b.yaw),y:1.7,z:b.z-.9*sin(b.yaw)-cos(b.yaw)})}if(b.burst<=0){b.act='';b.charge=0;b.cool=2.9+rnd(s)}}
  else if(b.act==='wind'){b.moving=0;b.charge=min(1,b.charge+dt/.95);if(b.charge>=1){b.act='spray';b.burst=17;b.gap=0}}
  else if(b.act==='slam'){b.charge=min(1,b.charge+dt/.6);b.moving=0;if(b.charge>=1){b.act='';b.charge=0;b.cool=1.7;b.shot=s.time;quake(s,b,6.5,24)}}
  else{steer(s,b,p.x+sin(face)*3,p.z+cos(face)*3,speed*(d>18?1.5:1),dt,obs);if(b.cool<=0){if(d<5)b.act='slam',b.charge=0;else if(d<30&&sees(b,p,obs))b.act='wind',b.charge=0}}
 }
 if(b.type!=='lancer'){const y=b.y;b.y=1;collide(b,obs);b.y=y}
 else{const r=hypot(b.x,b.z);if(r>49){b.x*=49/r;b.z*=49/r}}
}
function quake(s,b,reach,dmg){s.siege.waves.push({id:++s.uid,x:b.x,z:b.z,at:s.time,reach,dmg,owner:b.id,hit:[]});emit(s,{kind:'stomp',x:b.x,y:.1,z:b.z,reach})}
function bossStep(s,b,p,d,dt,obs,turn,speed){
 const g=s.siege,rage=b.hp<b.max*.5
 if(b.act==='beam'){
  const m=g.beam;b.moving=0
  if(!m||s.time>m.until){g.beam=null;b.act='';b.cool=rage?1.5:2.4;b.charge=0;return}
  b.charge=1
  if(s.time<m.fire){b.yaw=wrap(b.yaw+clamp(wrap(atan2(b.x-p.x,b.z-p.z)+m.side*.5-b.yaw),-1.3*dt,1.3*dt))}
  else{
   b.yaw=wrap(b.yaw-m.side*dt*(rage?.62:.48))
   const v={x:-sin(b.yaw),z:-cos(b.yaw)}
   for(const q of standing(s)){const t=(q.x-b.x)*v.x+(q.z-b.z)*v.z,off=Math.abs((q.x-b.x)*v.z-(q.z-b.z)*v.x);if(t>1&&t<60&&off<1.25&&q.y<3.1&&!(q.beamAt>s.time)){q.beamAt=s.time+.28;wound(s,q,15,b)}}
  }
  return
 }
 if(b.act==='volley'){
  b.moving=0;b.charge=min(1,b.charge+dt/.9);b.gap-=dt
  if(b.charge>=1&&b.gap<=0){
   b.gap=.24;b.burst--
   const q=standing(s)[b.burst%max(1,standing(s).length)]||p,left=b.burst%2?'L':'R',sgn=left==='L'?-1:1
   if(!b.broken[left]){const to={x:q.x+q.vx*.7+(rnd(s)-.5)*5,y:.2,z:q.z+q.vz*.7+(rnd(s)-.5)*5};g.rounds.push({id:++s.uid,kind:'siege',from:{x:b.x+3*sgn*cos(b.yaw),y:7,z:b.z-3*sgn*sin(b.yaw)},to,at:s.time,flight:1.35,apex:7,source:b.id,target:-1});emit(s,{kind:'shell',type:'siege',source:b.id,x:b.x,y:7,z:b.z});b.shot=s.time}
  }
  if(b.burst<=0){b.act='';b.cool=rage?1.3:2.2;b.charge=0}
  return
 }
 if(b.act==='stomp'){b.moving=0;b.charge=min(1,b.charge+dt/.95);if(b.charge>=1){quake(s,b,24,26);if(rage)b.echo=s.time+.55;b.act='';b.charge=0;b.cool=1.9;b.shot=s.time}return}
 if(b.act==='call'){b.moving=0;b.charge=min(1,b.charge+dt/1.5);if(b.charge>=1){for(let i=0;i<(rage?5:3)&&s.bots.length<CAP;i++)spawn(s,i%3===2?'bomber':'skitter',spawnPoint(s,obs));b.act='';b.charge=0;b.cool=1.6}return}
 if(b.echo&&s.time>b.echo){b.echo=0;quake(s,b,24,22)}
 b.charge=max(0,b.charge-dt);turn(.95);steer(s,b,p.x,p.z,d>13?speed*(rage?1.45:1):0,dt,obs)
 if(b.cool<=0){
  const open=['beam','volley','stomp','volley','beam','call']
  let next=open[b.turn++%open.length];if(d<9)next='stomp';if(next==='volley'&&b.broken.L&&b.broken.R)next='beam'
  b.act=next;b.charge=0
  if(next==='beam'){const side=rnd(s)<.5?1:-1;g.beam={owner:b.id,at:s.time,fire:s.time+1.35,until:s.time+(rage?4.1:3.5),side};emit(s,{kind:'alarm',...at(b)});mark(s,'Sweeping beam. Dash through it or jump!')}
  if(next==='volley'){b.burst=rage?12:8;b.gap=0}
 }
}
// ------------------------------------------------------------------ shared objects
function flights(s,dt,obs){
 const g=s.siege
 for(const m of s.bolts){
  m.life-=dt;m.x+=m.vx*dt;m.y+=m.vy*dt;m.z+=m.vz*dt
  if(m.y<.02||obs.some(o=>m.y<o.h&&groundDist(m,o)<o.r)){m.life=0;emit(s,{kind:'fizz',x:m.x,y:max(.03,m.y),z:m.z,evil:m.evil});continue}
  if(m.evil){
   for(const p of standing(s)){
    if(hypot(m.x-p.x,(m.y-p.y+.45)*.6,m.z-p.z)>.62)continue
    if(p.gun===1&&s.time-p.shot<.4){const v=facing(p),o=s.bots.find(b=>b.id===m.owner),l=o?dist(m,o)||1:1;m.evil=false;m.owner=p.id;const u=o?{x:(o.x-m.x)/l,y:(o.y-m.y)/l,z:(o.z-m.z)/l}:v;m.vx=u.x*42;m.vy=u.y*42;m.vz=u.z*42;m.life=2;m.dmg=46;emit(s,{kind:'deflect',source:p.id,x:m.x,y:m.y,z:m.z})}
    else{wound(s,p,m.dmg,s.bots.find(b=>b.id===m.owner));m.life=0}
    break
   }
  }else for(const b of s.bots)if(b.hp>0&&dist(m,b)<foes[b.type].r+.35){strikeFoe(s,b,m.dmg,s.pilots.find(p=>p.id===m.owner),{pierce:true});m.life=0;break}
 }
 s.bolts=s.bolts.filter(m=>m.life>0);if(s.bolts.length>160)s.bolts.splice(0,s.bolts.length-160)
 const landed=g.rounds.filter(r=>s.time-r.at>=r.flight);g.rounds=g.rounds.filter(r=>s.time-r.at<r.flight)
 for(const r of g.rounds)if(r.target>=0){const b=s.bots.find(b=>b.id===r.target&&b.hp>0);if(b)r.to={x:b.x,y:r.to.y,z:b.z}}
 for(const r of landed){
  const shooter=s.pilots.find(p=>p.id===r.source)
  if(r.kind==='siege'){boom(s,r.to,2.6);for(const p of standing(s)){const d=groundDist(p,r.to);if(d<3.9)wound(s,p,24*(1-.5*d/3.9),s.bots.find(b=>b.id===r.source)||null)}continue}
  const extra=shooter?lv(shooter,'warhead'):0
  boom(s,r.to,r.kind==='orbital'?4.2:3.1+extra*.4)
  const direct=s.bots.find(b=>b.id===r.target&&b.hp>0),coils=shooter?1+.16*lv(shooter,'coils'):1,power=(r.kind==='orbital'?210:base[4].dmg)*coils*(1+.3*extra)
  if(direct)strikeFoe(s,direct,power,shooter,{pierce:true,mult:direct.type==='harbinger'&&direct.charge>.35?1.6:1,tag:'body',point:{...r.to}})
  splash(s,r.to,(r.kind==='orbital'?6.5:5.2)*(1+.14*extra),power*.72,shooter,direct?.id)
 }
 g.waves=g.waves.filter(w=>s.time-w.at<w.reach/13)
 for(const w of g.waves){const r=(s.time-w.at)*13;for(const p of standing(s))if(!w.hit.includes(p.id)&&Math.abs(groundDist(p,w)-r)<.8){if(p.y>2.25)continue;w.hit.push(p.id);wound(s,p,w.dmg,s.bots.find(b=>b.id===w.owner)||null)}}
 g.drops=g.drops.filter(a=>{
  const p=standing(s).sort((p,q)=>groundDist(p,a)-groundDist(q,a))[0];if(!p)return s.time<a.until
  const d=groundDist(p,a);if(d<7){const k=min(1,dt*(3+9*(1-d/7)));a.x+=(p.x-a.x)*k;a.z+=(p.z-a.z)*k}
  if(d<1.3){if(a.kind==='heal')p.hp=min(p.vital,p.hp+28);else p.over=min(100,p.over+14);emit(s,{kind:'pickup',type:a.kind,source:p.id,x:a.x,y:a.y,z:a.z});return false}
  return s.time<a.until
 })
}
// ------------------------------------------------------------------ cards and results
export function deal(s,p){
 const open=Object.keys(cards).filter(id=>lv(p,id)<cards[id].max),offer=[]
 while(offer.length<3&&open.length){
  const weigh=id=>[10,6,2.4+s.siege.wave*.25][cards[id].tier];let r=rnd(s)*open.reduce((n,id)=>n+weigh(id),0),i=0
  while(i<open.length-1&&(r-=weigh(open[i]))>0)i++
  offer.push(open.splice(i,1)[0])
 }
 p.offer=offer;p.picked=!offer.length
}
export function choose(s,id,index){
 const p=s.pilots.find(p=>p.id===id),card=p?.offer?.[index]
 if(s.siege?.phase!=='draft'||!card||p.picked)return false
 p.mods[card]=(p.mods[card]||0)+1;p.picked=true;p.offer=null;tune(p)
 if(card==='plating')p.hp=p.vital
 if(card==='phoenix')p.revives++
 p.hp=min(p.vital,p.hp+20);p.shield=p.guard
 emit(s,{kind:'levelup',source:p.id,...at(p)})
 if(s.pilots.every(p=>p.picked))resumeWave(s)
 return true
}
function resumeWave(s){s.siege.phase='break';s.siege.timer=2.6;for(const p of s.pilots)p.offer=null}
export function finish(s,won){
 const g=s.siege;if(g.over)return
 g.phase='done';g.over={won:!!won,wave:g.wave,score:g.score,kills:g.kills,best:g.best,seconds:Math.round(s.time),rank:g.wave>=LAST&&won?3:g.wave>=7?2:g.wave>=4?1:0}
 g.beam=null
}
export function siegeStep(s,keys,dt,obstacles=[]){
 const g=s.siege
 if(g.phase==='done'){s.time+=dt;s.events=s.events.filter(e=>s.time-e.at<3.6);return}
 s.time+=dt;s.events=s.events.filter(e=>s.time-e.at<(e.kind==='burst'?3.6:e.kind==='kill'||e.kind==='dmg'||e.kind==='warp'?1.3:1))
 if(s.events.length>240)s.events.splice(0,s.events.length-240)
 const obs=[...obstacles,{x:0,z:4,h:2.36,r:3.75}]
 if(g.combo&&s.time-g.comboAt>4.5)g.combo=0
 for(const p of s.pilots)pilotStep(s,p,keys[p.id]||{},dt,obs)
 if(g.phase==='done')return
 if(g.phase==='wave'){
  g.clock+=dt
  while(g.queue.length&&g.queue[0].at<=g.clock&&s.bots.length<CAP)spawn(s,g.queue.shift().type,spawnPoint(s,obs))
  // Nobody left on the field: bring the next group forward instead of making players wait.
  if(!s.bots.length&&g.queue.length)g.clock=max(g.clock,g.queue[0].at)
 }
 for(const b of [...s.bots])if(b.hp>0)enemyStep(s,b,dt,obs)
 flights(s,dt,obs)
 s.bots=s.bots.filter(b=>b.hp>0)
 if(g.phase==='wave'&&!g.queue.length&&!s.bots.length){
  g.score+=250*g.wave;g.phase='draft';g.timer=25;s.bolts=[];g.rounds=[];g.waves=[];g.beam=null
  for(const p of s.pilots){if(p.dead){p.dead=0;p.out=false;p.hp=p.vital;p.shield=p.guard}deal(s,p)}
  emit(s,{kind:'clear',n:g.wave})
  if(g.wave===LAST)g.held=true
  if(s.pilots.every(p=>p.picked))resumeWave(s)
 }else if(g.phase==='draft'){
  g.timer-=dt
  if(g.timer<=0)for(const p of s.pilots)if(!p.picked)choose(s,p.id,0)
 }else if(g.phase==='break'){
  g.timer-=dt;if(g.timer<=0)beginWave(s)
 }
}
