import {capacities,dist,guardMax,mark} from './campaign.js'
import {safeY} from './flight.js'

// Pickups are owned by the encounter. Claiming one updates the shared
// simulation once, even if two pilots reach its collection radius together.
export function drop(s,enemy){
 const {x,y,z}=enemy
 if(s.phase!=='air'&&s.phase!=='orbit'||enemy.part||!enemy.evil)return
 s.pods.push({x,y,z,id:++s.uid,until:s.time+32})
 if(s.pods.length>12)s.pods.shift()
}
export function recover(s,dt){
 const [m,t]=capacities(s)
 s.pods=s.pods.filter(a=>{
  if(a.until<=s.time)return false
  if(s.phase==='air')a.y=Math.max(a.y,safeY(a.x,a.z,s.world))
  let pilot=null,range=34
  for(const p of s.pilots){
   if(p.evil||p.dead)continue
   const d=dist(p,a)
   if(d<range){pilot=p;range=d}
  }
  if(!pilot)return true
  if(range>12){
   const f=1-Math.exp(-dt*4.5)
   for(const axis of ['x','y','z'])a[axis]+=(pilot[axis]-a[axis])*f
   return true
  }
  pilot.shield=Math.min(guardMax(s),pilot.shield+32)
  pilot.boost=1;pilot.jam=0;pilot.heat=0
  if(pilot.torpedoes<t)pilot.torpedoes++
  if(pilot.missiles<m)pilot.missiles++
  if(pilot.missiles===m)pilot.missileTime=0
  if(pilot.torpedoes===t)pilot.torpedoTime=0
  s.events.push({kind:'salvage',source:pilot.id,at:s.time,id:++s.uid})
  mark(s,'Salvage recovered   /   Weapons cooled  ·  Boost full')
  return false
 })
}
