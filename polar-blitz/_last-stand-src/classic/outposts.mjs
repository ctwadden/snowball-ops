import {findKit} from './locker.mjs'
import {dist,sight} from './fields.mjs'

// Two mirrored teams use the same four supply locations. Window and door
// openings are gaps in the actual collision volumes, also used to build meshes.
export function furnish(map,walls,ceilings,doors,med,frontier){
 const huts=[],loot=[]
 const sites=[[31,177],[-20,70],[-58,63],[[19,26],[9,30],[12,29]][map]]
 if(frontier)sites.push([99,78],[-99,35])
 for(const [slot,[u,v]] of sites.entries())for(const j of [1,-1]){
  const i=walls.findIndex(o=>o.x===j*u&&o.z===j*v&&['radar','lab','shed','lodge'].includes(o.k))
  if(i<0)throw Error('Missing armory site')
  const {x,z,w,d}=walls.splice(i,1)[0],id=huts.length
  const hut={id,x,z,w,d,j,hp:200,parts:[]}
  huts.push(hut)
  function part(dx,dz,width,depth,base,h,k='wall'){
   const o={x:x+dx,z:z+dz,w:width/2,d:depth/2,h,base,k,hut:id}
   ;(k==='roof'?ceilings:walls).push(o);hut.parts.push(o)
  }
  for(const s of [-1,1]){
   const dz=s*(d-.22),dx=s*(w-.22)
   doors.push({x,z:z+dz,w:2,d:.25,h:3,base:0,k:'door',hut:id,open:false,j:s})
   part(0,dz,4,.44,3,4.15,'lintel')
   for(const sign of [-1,1]){
    const span=w-2,mid=sign*(2+span/2)
    part(mid,dz,span,.44,0,1.07,'sill')
    part(mid,dz,span,.44,2.44,4.15,'lintel')
    for(const t of [-1,1])part(mid+t*(span/2-.31),dz,.62,.44,1.07,2.44,'lintel')
    part(dx,sign*(d+2)/2,.44,d-2,0,4.15)
   }
   part(dx,0,.44,4,0,1.07,'sill')
   part(dx,0,.44,4,2.44,4.15,'lintel')
  }
  part(0,0,2*w+.4,2*d+.4,4.15,4.56,'roof')
  // An interior partition provides a blind corner for the medical station.
  part(-j*2.25,-j*1.3,.38,3.35,0,2.62,'partition')
  med.push({x:x-3*j,z:z-2*j,y:0,cool:0,hut:id})
  loot.push({x:x+3*j,z:z-j,y:0,k:slot%2?9:8,at:0})
 }
 for(const j of [1,-1]){
  loot.push({x:-4*j,z:182*j,y:0,k:7,at:0})
  loot.push({x:-29*j,z:45*j,y:0,k:7,at:0})
 }
 if(frontier){
  for(const j of [1,-1])for(const [x,z,k] of [[5,180,1],[-20,181,2],[8,165,3],[-34,164,0],[96,171,0],[-99,156,1],[99,58,2],[-101,71,3],[95,22,1],[-95,16,0]])loot.push({x:x*j,z:z*j,k,y:0,at:0})
  loot.forEach((o,i)=>{if(o.k!==7)o.mod=1+(i>>1)%6})
 }
 return {huts,loot}
}
export function nearby(g,a){
 if(a.ride>=0||a.climb||a.dead||a.roof>=0)return
 return g.loot.find(p=>p.at<=g.time&&(p.k!==10||!a.superScope&&g.halls[p.hall].hp)&&(p.k!==7||!a.cannon)&&Math.abs(a.y-p.y)<1.2&&dist(a,p)<2.4&&sight(g,a,p,a.y+1.25,p.y+1.25))
}
export function insideHut(g,a){
 return g.huts.find(h=>h.hp&&Math.abs(a.x-h.x)<h.w&&Math.abs(a.z-h.z)<h.d&&a.y<4)
}
export function take(g,a,p,log,names){
 p.at=g.time+(p.k===7?45:30)
 a.knife=false
 if(g.frontier&&p.k!==7)findKit(a,p)
 if(p.k===10){
  p.at=g.time+60;a.superScope=true;a.gun=1;a.special=a.launcher=false;a.lock=a.reload=0;a.cd=.25;a.longZoom=true
  log(g,'message',a.i,{text:'Polar 16× fitted · Aim then tap Thermal or Zoom'})
  return
 }
 if(p.k===7)a.cannon=true
 else if(p.k<4){a.gun=p.k;a.special=false}
 else {a.rare=p.k;a.special=true}
 a.launcher=false;a.lock=0;a.reload=0;a.cd=.26;a.clips[p.k]=names[p.k].cap
 log(g,'message',a.i,{text:p.k===7?'Cannon packed · Mount on snow or a roof':names[p.k].name+(g.frontier?' + part · P → Pack':' · Added to weapon cycle')})
}
export function mount(g,a,log){
 if(!a.cannon||a.ride>=0||a.dead||a.climb)return
 const say=text=>log(g,'message',a.i,{text})
 if(!a.mounted&&a.freeze)return say('Frozen · Wait to mount')
 a.knife=false;a.mounted=!a.mounted
 a.cd=a.mounted?.83:.37;a.reload=0;a.aim=false;a.launcher=false;a.lock=0;a.lean=0
 a.camo=a.blend=a.shield=0;a.prone=a.low=false
 say(a.mounted?'Cannon braced · Pack to move':'Cannon packed')
}

export function damageSite(g,p,amount,reach,i,log){
 for(const h of [...g.huts,...g.halls]){
  if(!h.hp)continue
  const dx=Math.max(0,Math.abs(p.x-h.x)-h.w),dz=Math.max(0,Math.abs(p.z-h.z)-h.d)
  const dy=Math.max(0,p.y-(h.levels?4*h.levels+.12:4.65),-p.y)
  if(Math.hypot(dx,dz,dy)>reach)continue
  const hp=Math.max(0,h.hp-amount)
  const name=h.levels?'Watch house':'Armory'
  if(!hp)g.collapse?.(h,i)
  g.structure(h.id,hp,!!h.levels)
  if(hp)log(g,'message',i,{text:name+' hit · '+hp+' / '+h.maxHP})
  else{
   log(g,'collapse',i,{x:h.x,y:1.6,z:h.z,hut:h.id,house:!!h.levels})
   for(const a of g.players)if(!a.off&&!a.dead&&dist(a,h)<10)
    log(g,'message',a.i,{text:'Roof gone · Find new cover'})
  }
 }
}
export function equipmentState(g){
 return {houses:g.halls.map(h=>h.hp),sites:g.huts.map(h=>h.hp),stock:g.loot.map(p=>p.at)}
}
export function syncEquipment(g,data){
 data.houses?.forEach((hp,i)=>g.structure(i,hp,true))
 data.sites?.forEach((hp,i)=>g.structure(i,hp))
 data.stock?.forEach((at,i)=>g.loot[i].at=at)
}
