import {dist,terrain,blocked,trace} from './world.mjs'

export const classes=['Assault','Sniper','Scout','Breacher']
export function issue(p,role){
 if(!Number.isInteger(role)||!classes[role])return
 p.roleID=role;p.gun=role;p.bag=1<<role
 p.plates=role===0?3:2
 p.snares=role===3?3:2
 p.shield=role===3?75:50
 p.scan=0
}
export function landingZone(g,v,x=v.x,z=v.z){
 const h=terrain(x,z)
 if(blocked(g.w,x,h,z,4.5,8)||Math.abs(x)>390||Math.abs(z)>390)return false
 for(let j=0;j<8;j++){
  const a=x+Math.sin(j*Math.PI/4)*3.7,b=z+Math.cos(j*Math.PI/4)*3.7
  if(Math.abs(terrain(a,b)-h)>1.22||blocked(g.w,a,h,b,1.12,7))return false
 }
 return !g.rides.some(q=>q!==v&&q.hp&&dist(q,{x,z})<6&&q.y<h+5)
}
export function gear(g,p,c,dt,emit){
 if(p.drop||p.down||p.ride>=0){p.fitting=0;return}
 if(c.plate&&!p.fitting&&p.plates&&p.shield<100&&!p.reload&&p.hit<=0)p.fitting=1.8
 if(p.fitting){
  if(c.fire||c.trigger||c.reload||c.swap||c.use||c.run||p.hit>0){p.fitting=0;return}
  p.fitting=Math.max(0,p.fitting-dt)
  if(!p.fitting){p.plates--;p.shield=Math.min(100,p.shield+50);emit(g,'plated',p)}
 }
 if(c.trap&&p.snares&&!p.fitting&&Math.abs(p.vy)<.25&&!g.traps.some(o=>dist(p,o)<3&&Math.abs(p.y-o.y)<1.5)){
  p.snares--;g.traps.push({x:p.x,y:p.y,z:p.z,i:p.i,at:g.time+1.4,until:g.time+95})
  emit(g,'set',p)
 }
}
export function spring(g,damage,emit){
 g.traps=g.traps.filter(o=>{
  if(g.time>o.until)return false
  const owner=g.players[o.i]
  if(g.time<o.at)return true
  for(const p of g.players){
   if(p.off||p.team===owner.team||p.dead||p.down||p.drop||p.guard>g.time||dist(o,p)>2.65||Math.abs(o.y-p.y)>1.4)continue
   const d=dist(o,p)||.001
   if(trace(g.w,o.x,o.y+.5,o.z,(p.x-o.x)/d,0,(p.z-o.z)/d,d)<d-.01)continue
   damage(g,p,65,owner)
   p.slowUntil=g.time+3.4
   emit(g,'blast',owner,{x:o.x,y:o.y+.3,z:o.z})
   return false
  }
  return true
 })
}
export function applyHouses(world,values){
 world.homes.forEach((h,i)=>{
  h.hp=values[i]
  if(h.hp||h.ruined)return
  h.ruined=true
  for(const group of world.bins.values())for(let j=group.length-1;j>=0;j--)if(group[j].home===i)group.splice(j,1)
  for(const o of world.loot)if(o.y===h.top&&dist(o,h)<7)o.y=h.y
 })
}
export function demolition(g,p,end,damage,emit){
 for(const [i,h] of g.w.homes.entries()){
  if(!h.hp||end.y>h.top+1.5||end.y<h.y-1||Math.abs(end.x-h.x)>7.25||Math.abs(end.z-h.z)>6.45)continue
  g.integrity[i]=Math.max(0,h.hp-1)
  applyHouses(g.w,g.integrity)
  emit(g,'structure',p,{left:h.hp,x:h.x,y:h.y+2,z:h.z})
  if(h.hp)continue
  for(const a of g.players){
   if(a.ready||a.drop||Math.abs(a.x-h.x)>6.6||Math.abs(a.z-h.z)>5.7||a.y>h.top+1)continue
   a.y=h.y;a.vy=0
   if(!a.dead)damage(g,a,90,p)
  }
  g.traps=g.traps.filter(o=>!(dist(o,h)<8&&o.y>h.y+1))
 }
}
