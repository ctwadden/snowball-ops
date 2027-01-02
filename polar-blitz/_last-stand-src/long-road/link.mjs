// Keeps friends' screens in step with the host. Plain data in, plain data out, so it runs in tests too.
// The host's simulation is the real one. Each friend moves and fires their own soldier straight away
// and mirrors everything else, drawn DELAY seconds behind the host so movement stays smooth.
import {clamp,lerp,wrap} from './world.mjs'
import {createSim} from './sim.mjs'
const {hypot,min,max,abs,round}=Math
const DELAY=.12,VS=['wait','drive','halt','stolen','drop','dead','gone'],FS=['cover','jump','ride','mount','down','dead','gone'],TOOL=['','mine','c4','claymore']
const a=v=>round((v||0)*100)/100,b=v=>round((v||0)*1000)/1000,c=v=>round((v||0)*1e5)/1e5
const COMMANDS=['launch','spring','squad','follow','drone','use','shift','rejoin']

// ---------------------------------------------------------------- state rows
const rideRef=(g,r)=>!r?0:r.K?'v'+g.vehicles.indexOf(r):'r'+g.rides.indexOf(r)
const rideOf=(g,k)=>!k?null:(k[0]==='v'?g.vehicles:g.rides)[+k.slice(1)]||null
const mark=t=>t.mark>0?round(t.mark):0
function man(g,f){
 const ride=f.state==='ride'
 return [FS.indexOf(f.state),f.v?g.vehicles.indexOf(f.v):-1,f.seat??-1,ride?0:a(f.x),ride?0:a(f.y),ride?0:a(f.z),ride?0:b(f.yaw),ride?0:a(f.pitch),(f.low?1:0)|(f.prone?2:0)|(f.aim?4:0)|(f.slump?8:0)|(f.reload>0?16:0)|(f.order==='hold'?32:0),round(f.hp),mark(f),a(f.fell),round(f.bleed||0)]
}
function rows(g){
 const d=q=>{const d=q.drone;return d.on?[1,a(d.x),a(d.y),a(d.z),b(d.yaw),b(d.pitch),a(d.vx),a(d.vy),a(d.vz),b(d.cell),d.bombs,round(d.hp),0,a(d.signal)]:[0,0,0,0,0,0,0,0,0,a(d.cell),d.bombs,round(d.hp),round(d.wreck),1]}
 return {
  v:g.vehicles.map(v=>[v.type,v.dir,VS.indexOf(v.state),a(v.x),a(v.y),a(v.z),b(v.yaw),b(v.pitch),b(v.roll),a(v.speed),a(v.turret),round(v.hp),v.tyres,mark(v),round(v.s),a(v.lat),v.side||0,b(v.far),v.banked?1:0,v.cargo?1:0,b(v.steer)]),
  f:g.foes.map(f=>man(g,f)),m:g.mates.map(f=>man(g,f)),
  p:g.players.map(q=>[a(q.x),a(q.y),a(q.z),b(q.yaw),b(q.pitch),q.stance,a(q.eye),q.gun,TOOL.indexOf(q.tool),a(q.aim),(q.load>0?1:0)|(q.away?2:0),Math.ceil(q.hp),q.lives,rideRef(g,q.ride),q.seat||'',a(q.dead),a(q.safe),q.st.kills,q.st.deaths,a(q.help),mark(q)]),
  d:g.players.map(d),
  r:g.rides.map(r=>[a(r.x),a(r.y),a(r.z),b(r.yaw),b(r.pitch),b(r.roll),a(r.speed),b(r.steer),round(r.hp),r.dead?1:0]),
  t:g.traps.map(t=>[t.kind,t.team,t.by?.pid??-1,t.stick?g.vehicles.indexOf(t.stick):-1,...(t.stick?t.off.map(a):[a(t.x),a(t.y),a(t.z)]),a(t.yaw),a(t.arm),t.gone?1:0]),
  b:[g.blocks.map(b=>[a(b.s),a(b.lat),b.r,b.kind,b.pass===false?0:1])],
  x:[g.fires.map(f=>[a(f.x),a(f.y),a(f.z),round(f.end),f.big])],
  n:[g.frags.map(f=>[a(f.x),a(f.y),a(f.z),f.bomb?1:0,f.by?.team||1])],
  h:g.heli?[[a(g.heli.x),a(g.heli.y),a(g.heli.z),b(g.heli.yaw),round(g.heli.hp),g.heli.done?1:0]]:[],
  g:[[round(g.eta),g.launched?1:0,a(g.contact),g.sprung?1:0,round(g.calm),a(g.seen),g.open??-1,g.qrf?a(g.qrf.at):0,g.qrf?.sent?1:0,a(g.end),round(g.push),g.players.map(q=>g.ready[q.pid]?1:0),[g.stat.destroyed,g.stat.stolen,g.stat.delivered],g.over]],
 }
}

// ---------------------------------------------------------------- events
const SKIP=new Set(['puff','spark','impact','step','assist','slidehit','tag','gone'])
function pack(g,e){
 if(SKIP.has(e.k)||e.k==='flesh'&&!e.mine)return null
 const o={}
 for(const k in e){const v=e[k],t=typeof v;if(t==='number')o[k]=k[0]==='d'&&k.length===2?c(v):a(v);else if(t==='string'||t==='boolean')o[k]=v}
 delete o.esc;delete o.to;delete o.pid;delete o.side
 if(e.v&&typeof e.v==='object')o.v=g.vehicles.indexOf(e.v)
 if(e.c)o.c=e.c.i;if(e.r&&typeof e.r==='object')o.r=rideRef(g,e.r)
 if(e.k==='fell')o.t={x:a(e.t.x),z:a(e.t.z)};else if(e.t&&typeof e.t==='object')o.t={kind:e.t.kind,x:a(e.t.x),y:a(e.t.y),z:a(e.t.z)}
 if(e.f)o.f={x:a(e.f.x),z:a(e.f.z),seat:e.f.seat}
 if(e.k==='cleared')o.b=e.b.tree?{x:a(e.b.tree.x),z:a(e.b.tree.z)}:0
 if(e.k==='flesh')o.s={dx:c(e.s.dx),dz:c(e.s.dz)}
 if(e.k==='shot'){o.team=e.s?.team??(e.foe?-1:1);if(e.who)o.who=e.who.team<0?[0,g.foes.indexOf(e.who)]:[1,g.mates.indexOf(e.who)];if(e.pid!=null)o.who=[2,e.pid]}
 return o
}
const LASTING=new Set(['fell','slide','bridge','pop','cleared'])
const treeAt=(w,q)=>w.nearby('tree',q.x,q.z,1.5).sort((a,b)=>hypot(a.x-q.x,a.z-q.z)-hypot(b.x-q.x,b.z-q.z))[0]
function unpack(g,e){
 const w=g.w;e.heard=true
 if(typeof e.v==='number'&&e.k!=='shot')e.v=g.vehicles[e.v]
 if(e.r!=null)e.r=rideOf(g,e.r)
 if(e.k==='fell'){e.t=treeAt(w,e.t);if(!e.t)return null;e.t.down=true}
 if(e.k==='cleared')e.b={tree:e.b?w.trees.reduce((m,t)=>!m||hypot(t.x-e.b.x,t.z-e.b.z)<hypot(m.x-e.b.x,m.z-e.b.z)?t:m,null):null}
 if(e.k==='slide'){e.c=w.cornices[e.c];e.c.down=true}
 if(e.k==='bridge')w.bridge.down=true
 if(e.k==='pop')w.barrels[e.i].gone=true
 if(e.k==='trap'&&!e.v&&e.t?.kind==='mine')return null
 if(e.k==='shot'){
  const [l,i]=e.who||[];if(l!=null){const f=[g.foes,g.mates,g.players][l][i];if(f){f.fired=g.time;f.shot=.127}}
  g.shotBy({team:e.team,x:e.x,z:e.z},e.x,e.y,e.z,e.dx,e.dy,e.dz,{id:{1:'lynx',5:'hammer',7:'mg',9:'mg'}[e.gun]||'vektor',dmg:0,v:e.v||(e.gun===7||e.gun===9?600:640),rocket:e.gun===5})
 }
 return e
}

// ---------------------------------------------------------------- host side
export function hostLink(g){
 const seats=new Map(),world=[]
 return {
  // Sending starts from nothing, so a friend who drops out and returns gets the whole picture again.
  join(pid){const q=g.players[pid];q.remote=true;q.away=false;q.inp??={move:[0,0]};seats.set(pid,{last:{},ev:world.map(e=>[0,e])});q.warp++;seats.get(pid).ev.push([0,{k:'warp',n:q.warp,x:a(q.x),y:a(q.y),z:a(q.z),yaw:b(q.yaw)}])},
  leave(pid){const q=g.players[pid];seats.delete(pid);if(!q)return;if(q.ride)g.as(q,()=>g.act.use());q.away=true;q.inp={move:[0,0]};q.drone.on=false},
  has:pid=>seats.has(pid),
  input(pid,m){
   const q=g.players[pid],s=seats.get(pid);if(!q||!s||!Array.isArray(m.a)||!m.a.every(Number.isFinite))return
   const [t,ack,x,y,z,yaw,pitch,stance,eye,gun,tool,aim,bits,mx,mz,vx,vz,walk,load,dy,dp]=m.a
   q.lag=clamp(g.time-t,0,.4);q.yaw=yaw;q.pitch=clamp(pitch,-1.6,1.6);q.stance=clamp(stance|0,0,2);q.eye=eye;q.gun=clamp(gun|0,0,2);q.tool=TOOL[tool]||'';q.aim=aim;q.walk=walk;q.load=load
   if(ack===q.warp&&!q.ride&&q.hp>0&&!q.drone.on){q.x=x;q.y=y;q.z=z;q.vx=vx;q.vz=vz}
   const i=q.inp;i.move=[clamp(mx,-1,1),clamp(mz,-1,1)];i.run=!!(bits&1);i.jump=!!(bits&2);i.down=!!(bits&4);i.use=!!(bits&8);i.fire=!!(bits&16);if(bits&32)i.tap=true
   if(q.drone.on){q.drone.yaw=dy;q.drone.pitch=clamp(dp,-1.55,.5)}
   for(const o of m.o||[]){
    if(!Array.isArray(o)||o.length>12)continue;const [k,...v]=o
    g.as(q,()=>{
     if(k==='do'){if(COMMANDS.includes(v[0]))g.act[v[0]]();return}
     if(k==='trap'){if(TOOL.includes(v[0])&&v[0]&&v.slice(1).every(Number.isFinite)&&hypot(v[1]-q.x,v[3]-q.z)<14)g.plant(v);return}
     if(!v.every(Number.isFinite))return
     if(k==='shot')g.heard(v);else if(k==='frag'){if(hypot(v[0]-q.x,v[2]-q.z)<14)g.lob(v)}else if(k==='ouch')g.ouch(clamp(v[0],0,300))
    })
   }
  },
  // Call once after stepping, before the local screen empties `g.ev`.
  gather(){
   for(const e of g.ev){
    if(LASTING.has(e.k)){const o=pack(g,e);if(o)world.push({...o,old:true})}
    for(const [pid,s] of seats){const h=g.hear(e,g.players[pid]);if(!h)continue;const o=pack(g,h);if(o)s.ev.push([e.to!=null?0:c(g.time),o])}
   }
  },
  // Everything that changed for one friend since their last packet.
  packet(pid){
   const s=seats.get(pid);if(!s)return null
   const m={T:c(g.time)},now=rows(g)
   for(const k in now){const l=s.last[k]||=[],d=[];now[k].forEach((r,i)=>{const j=JSON.stringify(r);if(l[i]!==j){l[i]=j;d.push(i,r)}});if(d.length)m[k]=d}
   if(s.ev.length){m.e=s.ev;s.ev=[]}
   return m
  },
 }
}

// ---------------------------------------------------------------- friend side
export function guestLink(g){
 let clock=null,last=0,late=[],sent=0,tap=false
 const me=g.player,moves=new Map()
 for(const k of ['launch','spring','squad','follow','drone','rejoin','shift'])g.act[k]=()=>g.out.push(['do',k])
 const use=g.act.use;g.act.use=()=>{const t=g.act.useTarget();if(!t||me.hp<=0)return;if(t.k==='climb'||t.k==='descend')use();else if(t.k!=='none'&&t.k!=='revive')g.out.push(['do','use'])}
 // Positions wait here until the clock reaches them. A still row means nothing moved since the last packet.
 const queue=(e,t,...v)=>{let q=moves.get(e);if(!q)moves.set(e,q=[]);const p=q.at(-1);if(p&&t-p[0]>.11)q.push([last,...p.slice(1)]);if(p&&hypot(v[0]-p[1],v[2]-p[3])>12)q.length=0;q.push([t,...v]);if(q.length>40)q.shift()}
 function glide(e){
  const q=moves.get(e);if(!q)return
  while(q.length>1&&q[1][0]<=g.time)q.shift()
  const A=q[0],B=q[1];let k=0;if(B)k=clamp((g.time-A[0])/max(.001,B[0]-A[0]))
  const f=(i)=>B?lerp(A[i],B[i],k):A[i],r=(i)=>B?wrap(A[i]+wrap(B[i]-A[i])*k):A[i];e.x=f(1);e.y=f(2);e.z=f(3);if(!(e===me&&e.player))e.yaw=r(4)
  if(A.length>6){e.pitch=f(5);e.roll=f(6);e.speed=f(7);if(A.length>8&&!(me.ride===e&&me.seat==='gun'))e.turret=r(8)}else if(A.length>5)e.pitch=f(5)
 }
 const soldier=(f,r,t)=>{
  const [st,v,seat,x,y,z,yaw,pitch,bits,hp,mk,fell,bleed]=r,was=f.state;f.state=FS[st];f.v=g.vehicles[v]||f.v;f.seat=seat;f.low=!!(bits&1);f.prone=!!(bits&2);f.aim=!!(bits&4);f.slump=!!(bits&8);f.reload=bits&16?1:0;f.order=bits&32?'hold':'follow';f.hp=hp;f.mark=mk;f.fell=fell;f.bleed=bleed
  if(f.state==='ride')moves.delete(f);else{if(was==='ride')moves.delete(f);queue(f,t,x,y,z,yaw,pitch)}
 }
 const each=(l,fn)=>{if(l)for(let i=0;i<l.length;i+=2)fn(l[i],l[i+1])}
 const personal={
  warp(e){me.warp=e.n;Object.assign(me,{x:e.x,y:e.y,z:e.z,yaw:e.yaw,vx:0,vy:0,vz:0,air:0})},
  back(e){personal.warp(e);me.stance=1;g.resupply()},
  kit(e){me.kit[e.kind]++},hurt(){me.hurt=g.time},died(){me.tool='';me.aim=0;me.load=0},
  mount(){if(me.ride?.K&&me.seat==='gun')me.yaw=me.ride.yaw+me.ride.turret;me.tool='';me.aim=0;me.stance=0},
 }
 return {
  receive(m){
   const t=m.T;if(!Number.isFinite(t))return
   each(m.v,(i,r)=>{
    let v=g.vehicles[i];if(!v)v=g.vehicle(r[0],r[14],r[1])
    v.state=VS[r[2]];v.hp=r[11];v.tyres=r[12];v.mark=r[13];v.s=r[14];v.lat=r[15];v.side=r[16];v.far=r[17];v.banked=!!r[18];v.cargo=!!r[19];v.steer=r[20];queue(v,t,r[3],r[4],r[5],r[6],r[7],r[8],r[9],r[10])
   })
   each(m.f,(i,r)=>g.foes[i]&&soldier(g.foes[i],r,t));each(m.m,(i,r)=>g.mates[i]&&soldier(g.mates[i],r,t))
   each(m.r,(i,r)=>{const s=g.rides[i];if(!s)return;s.steer=r[7];s.hp=r[8];s.dead=!!r[9];queue(s,t,...r.slice(0,7))})
   each(m.p,(i,r)=>{
    const q=g.players[i];if(!q)return
    q.hp=r[11];q.lives=r[12];q.ride=rideOf(g,r[13]);q.seat=r[14];q.dead=r[15];q.safe=r[16];q.st.kills=r[17];q.st.deaths=r[18];q.help=r[19];q.mark=r[20];q.away=!!(r[10]&2)
    if(q===me)return
    q.stance=r[5];q.eye=r[6];q.gun=r[7];q.tool=TOOL[r[8]];q.aim=r[9];q.load=r[10]&1;queue(q,t,r[0],r[1],r[2],r[3],r[4])
   })
   each(m.d,(i,r)=>{const q=g.players[i];if(!q)return;const d=q.drone,was=d.on;d.on=!!r[0];d.cell=r[9];d.bombs=r[10];d.hp=r[11];d.wreck=r[12];d.signal=r[13];if(!d.on){moves.delete(d);return}if(!was&&q===me){d.yaw=r[4];d.pitch=r[5]}d.vx=r[6];d.vy=r[7];d.vz=r[8];d.own=q===me;const y=d.yaw;queue(d,t,r[1],r[2],r[3],q===me?y:r[4])})
   each(m.t,(i,r)=>{const t=g.traps[i]||={kind:r[0],i};t.team=r[1];t.by=g.players[r[2]]||null;t.stick=g.vehicles[r[3]]||null;if(t.stick)t.off=r.slice(4,7);else{t.x=r[4];t.y=r[5];t.z=r[6]}t.yaw=r[7];t.arm=r[8];t.gone=!!r[9]})
   each(m.b,(_,r)=>{g.blocks=r.map(([s,lat,r,kind,pass])=>({s,lat,r,kind,pass:!!pass}))})
   each(m.x,(_,r)=>{g.fires=r.map(([x,y,z,end,big])=>({x,y,z,end,big}))})
   each(m.n,(_,r)=>{g.frags=r.map(([x,y,z,bomb,team])=>({x,y,z,bomb,by:{team}}))})
   each(m.h,(_,r)=>{const h=g.heli||={t:0,vy:0};h.hp=r[4];h.done=!!r[5];queue(h,t,r[0],r[1],r[2],r[3])})
   each(m.g,(_,r)=>{
    g.eta=r[0];g.launched=!!r[1];g.contact=r[2];g.sprung=!!r[3];g.calm=r[4];g.seen=r[5];g.open=r[6]<0?undefined:r[6];g.qrf=r[7]?{at:r[7],sent:!!r[8]}:null;g.end=r[9];g.push=r[10];r[11].forEach((v,i)=>g.ready[i]=!!v);[g.stat.destroyed,g.stat.stolen,g.stat.delivered]=r[12];g.over=r[13]
   })
   if(clock==null)clock=t-DELAY;const err=t-DELAY-clock;clock=abs(err)>.5?t-DELAY:clock+err*.08
   last=t
   for(const [at,e] of m.e||[]){if(at)late.push([at,e]);else{const u=unpack(g,e);if(u){personal[u.k]?.(u);g.ev.push(u)}}}
  },
  // Run before the local step each tick.
  advance(dt){
   if(clock==null)return;clock+=dt;if(clock>last+.1)clock=last+.1
   g.time=clock
   late=late.filter(([t,e])=>{if(t>clock&&t<clock+1)return true;const u=unpack(g,e);if(u)g.ev.push(u);return false})
   for(const e of moves.keys()){if(e===me)continue;const x=e.x,z=e.z,y=e.yaw;glide(e);if(e.own)e.yaw=y;const went=hypot(e.x-x,e.z-z);if(e.walk!=null&&went<2)e.walk+=went*1.55;if(e.player){e.vx=(e.x-x)/dt;e.vz=(e.z-z)/dt}}
   for(const f of g.foes)if(f.state==='ride'&&f.v&&f.v.state!=='gone'){const q=g.local(f.v,...g.seat(f.v,f.seat));f.x=q.x;f.y=q.y;f.z=q.z;f.yaw=f.v.yaw}
   for(const t of g.traps)if(t.stick&&!t.gone)Object.assign(t,g.local(t.stick,...t.off))
  },
  // What the host needs to know about us. `now` is seconds on any steady clock.
  packet(inp,now){
   if(inp.tap)tap=true
   if(clock==null||now-sent<1/31)return null;sent=now
   const p=me,d=p.drone,bits=(inp.run?1:0)|(inp.jump?2:0)|(inp.down?4:0)|(inp.use?8:0)|(inp.fire?16:0)|(tap&&d.on?32:0);tap=false
   const m={a:[c(clock),p.warp,a(p.x),a(p.y),a(p.z),c(p.yaw),c(p.pitch),p.stance,a(p.eye),p.gun,TOOL.indexOf(p.tool),a(p.aim),bits,a(inp.move[0]),a(inp.move[1]),a(p.vx),a(p.vz),a(p.walk),a(p.load),c(d.yaw),c(d.pitch)]}
   if(g.out.length){m.o=g.out.map(o=>o.map(v=>typeof v==='number'?c(v):v));g.out.length=0}
   return m
  },
  get ready(){return clock!=null},
 }
}

// One description of a round builds the same world on every screen.
export const roundSim=(w,spec,me,remote,rnd)=>createSim(w,{op:spec.op,level:spec.level,versus:true,limit:spec.limit,players:spec.players.map(q=>({name:q.name,team:q.team,drop:w.drops[q.drop]||w.drops[0]})),me,remote,rnd})
