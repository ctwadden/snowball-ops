import {altitude} from './flight.js'
// Geometry shared by the city generator, targeting system and collision tests.
const cache=[]
export function sites(i){
 if(cache[i])return cache[i]
 const points=[
  [-21,-8,5.1,7.25,'Barracks'],[24,-8.5,5.2,4,'Fuel store'],[-27,13,5.3,4,'Depot'],[17,29,4.4,7.25,'Uplink'],
  [20,-34,4.2,7.25,'Command post'],[-13,-39,3.8,4,'Armoury'],[-21,-34,2.7,24,'Watchtower'],[34,11,2.7,19,'Watchtower'],
  [51,-232,13,32,'Raider silo'],[-118,-554,14,38,'Raider silo']
 ]
 return cache[i]=points.map(([x,z,r,h,name],index)=>{
  const base=index>=8?altitude(x,z,i):0
  return {x,z,y:base+h*.53,base,r,h,name,index,max:index>=8?205:130,id:-1-index}
 })
}
export const newSites=()=>Array.from({length:6},(_,i)=>sites(i).map(a=>a.max))
export const hostileSites=(s,p)=>!s.match&&!s.colony&&(s.phase==='air'||s.phase==='ground')?sites(s.world).filter(a=>
 s.integrity[s.world][a.index]>0&&(a.index>=8?s.phase==='air'&&!p.evil:!!s.owners[s.world]===p.evil)):[]
export const destroyed=s=>s.integrity[s.world].filter(h=>h<=0).length
// Intersection with the visible vertical cylinder, including shots through the roof.
export function siteDepth(a,p,v){
 const dx=p.x-a.x,dz=p.z-a.z,flat=v.x*v.x+v.z*v.z
 const d=dx*v.x+dz*v.z,c=dx*dx+dz*dz-a.r*a.r
 let entry=0,exit=Infinity
 if(flat<.000001){if(c>0)return Infinity}
 else{
  const disc=d*d-flat*c
  if(disc<0)return Infinity
  const root=Math.sqrt(disc)
  entry=Math.max(0,(-d-root)/flat);exit=(-d+root)/flat
 }
 if(Math.abs(v.y)<.00001){if(p.y<a.base||p.y>a.base+a.h)return Infinity}
 else{
  const u=(a.base-p.y)/v.y,w=(a.base+a.h-p.y)/v.y
  entry=Math.max(entry,Math.min(u,w));exit=Math.min(exit,Math.max(u,w))
 }
 return entry<=exit?entry:Infinity
}
