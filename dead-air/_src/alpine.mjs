// Routes are fixed for a map. Only timed events cross the network.
export const paths=[
 {name:'North pass',x:-4,z:-128,dir:1,w:34,d:21},
 {name:'South pass',x:4,z:128,dir:-1,w:34,d:21}
]
export const basinPaths=[
 {name:'Rime Cut',x:-202,z:-172,dir:-1,w:55,d:33},
 {name:'Ridge Pass',x:0,z:-142,dir:1,w:55,d:33},
 {name:'Glacier Gap',x:-153,z:-7,dir:1,w:55,d:33},
 {name:'East Pass',x:144,z:7,dir:-1,w:55,d:33},
 {name:'Dam Cut',x:-252,z:135,dir:1,w:55,d:33},
 {name:'Lake Pass',x:120,z:127,dir:-1,w:55,d:33}
]
export const routes=g=>g.w?basinPaths:paths
export const alpine=()=>({wires:[],flares:[],shots:[],slides:[],wireAt:[],reload:[]})
export const friendly=(g,a,i)=>g.w?a.team===g.players[i].team:(a.i&1)===(i&1)
const length=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z)
const clamp=n=>Math.max(0,Math.min(1,n))
export function report(g,a,loud=false,pos=a,key=a.i){
 const list=g.alpine.shots
 let o=list.find(o=>o.key===key&&o.loud===loud)
 if(!o){o={key};list.push(o)}
 Object.assign(o,{x:Math.round(pos.x),z:Math.round(pos.z),i:a.i,at:g.time,loud})
}
export const audible=(g,p,o)=>!friendly(g,p,o.i)&&g.time-o.at<(o.loud?6:4)&&length(p,o)<(o.loud?420:240)
export function plant(g,a,clear,ground){
 const f=g.alpine
 if(a.dead||a.down||a.drop||a.ride>=0||a.leap||a.climb||a.freeze||a.mounted||a.off||Math.abs(a.vy||0)>.6||f.wireAt[a.i]>g.time)return false
 const ux=Math.cos(a.yaw),uz=Math.sin(a.yaw)
 // Lay across the direction of travel and stop each end at solid cover.
 const end=sign=>{
  let n=0
  for(let i=1;i<=16;i++){
   const d=sign*i*.25,b={x:a.x+ux*d,z:a.z+uz*d}
   if(!clear(a,b)||ground(b.x,b.z)>a.y+.38||ground(b.x,b.z)<a.y-1&&a.y-ground(a.x,a.z)<1)break
   n=d
  }
  return n
 }
 const l=end(-1),r=end(1)
 if(r-l<1)return false
 const wire={i:a.i,x:a.x,z:a.z,y:a.y,ux,uz,l,r,arm:g.time+1.4,end:g.time+90}
 const own=f.wires.filter(o=>o.i===a.i)
 if(own.length>=2)f.wires.splice(f.wires.indexOf(own[0]),1)
 f.wires.push(wire);f.wireAt[a.i]=g.time+30
 return true
}
export const cooldown=(g,p)=>Math.max(0,Math.ceil((g.alpine.reload[g.w?p.team:p.i&1]||0)-g.time))
export function launchSlide(g,a,id){
 const f=g.alpine,q=routes(g)[id-1]
 if(!Number.isInteger(id)||!q||a.dead||a.down||a.drop||a.off||a.climb||a.freeze||g.time<0||cooldown(g,a)||f.slides.some(s=>s.id===id))return false
 f.reload[g.w?a.team:a.i&1]=g.time+90
 f.slides.push({id,i:a.i,x:a.x,y:a.y+1.7,z:a.z,start:g.time,hit:[]})
 report(g,a,true)
 return true
}
// Advance a packed front down the slope. The core is dangerous once as it
// passes. Remaining snow impedes movement and recedes over the last 12 s.
export const front=t=>-1+(t-4)*.58
export const melt=t=>clamp((37-t)/12)
export const local=(q,a)=>[(a.x-q.x)*q.dir/q.w,(a.z-q.z)/q.d]
function bank(u,v){return u*u+v*v}
export function drag(g,a){
 if(a.air||a.drop||a.leap||a.roof>=0||a.climb||g.rides?.[a.ride]?.type==='heli'||!g.alpine?.slides.length)return 1
 for(const s of g.alpine.slides){
  const q=routes(g)[s.id-1],t=g.time-s.start,[u,v]=local(q,a)
  if(t>=4&&front(t)>u&&bank(u,v)<1)return 1-.54*melt(t)
 }
 return 1
}
export function warning(g,a){
 if(a.dead||a.drop||a.down||a.air||g.rides?.[a.ride]?.type==='heli'&&!g.rides[a.ride].parked)return ''
 for(const s of g.alpine.slides){
  const q=routes(g)[s.id-1],[u,v]=local(q,a),t=g.time-s.start
  if(bank(u,v)>=1)continue
  const eta=4+(u+1)/.58-t
  if(eta>0)return 'Avalanche · Escape '+Math.ceil(q.d*(Math.sqrt(1-u*u)-Math.abs(v)))+' m '+(v>0?'south':'north')+' · '+eta.toFixed(1)+'s'
  if(eta>-.56)return 'Avalanche · Impact'
  return 'Deep snow · '+Math.ceil(37-t)+'s'
 }
 return ''
}
export function advance(g,actors,clear,protectedAt,hurt,notify){
 const f=g.alpine,now=g.time
 f.shots=f.shots.filter(o=>now-o.at<(o.loud?6:4))
 f.flares=f.flares.filter(o=>now<o.end)
 f.wires=f.wires.filter(o=>{
  if(o.end<=now)return false
  if(o.arm>now)return true
  for(const p of actors){
   if(p.off||p.dead||p.down||p.drop||p.air||!p.hp||g.rides?.[p.ride]?.type==='heli'||friendly(g,p,o.i)||Math.abs(p.y-o.y)>1.3||Math.abs(p.x-o.x)>5||Math.abs(p.z-o.z)>5)continue
   const dx=p.x-o.x,dz=p.z-o.z,along=dx*o.ux+dz*o.uz
   if(along<o.l-.35||along>o.r+.35||Math.abs(dx*o.uz-dz*o.ux)>.88||!clear(o,p))continue
   const point={i:o.i,x:p.x,y:p.y+.18,z:p.z,start:now,end:now+12}
   f.flares.push(point);notify('alarm',o.i,point)
   return false
  }
  return true
 })
 f.slides=f.slides.filter(s=>{
  const t=now-s.start
  if(t>=37)return false
  if(t<4||t>8)return true
  const q=routes(g)[s.id-1]
  if(!s.broke){s.broke=true;notify('rumble',s.i,q)}
  const passes=p=>{
   const [u,v]=local(q,p),gap=front(t)-u
   return bank(u,v)<1&&gap>=0&&gap<.32
  }
  f.wires=f.wires.filter(o=>!passes(o))
  for(const p of actors){
   if(p.off||p.dead||p.down||p.drop||p.air||!p.hp||friendly(g,p,s.i)||!passes(p)||protectedAt(p))continue
   const key=p.slot==null?p.i:'s'+p.i+'-'+p.slot
   if(s.hit.includes(key))continue
   s.hit.push(key)
   const [u,v]=local(q,p)
   hurt(p,Math.round(182-137*bank(u,v)),s.i,q)
  }
  return true
 })
}
