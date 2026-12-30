import {floor,clamp,dist} from './fields.mjs'

export const recharge=75,delay=3.2,interval=.46,footprint=16
export const pattern=[[0,0],[-6,-3],[5,4],[0,-7],[-4,6],[7,-2]]
export function validTarget(p,span=88){
 return Number.isFinite(p?.x)&&Number.isFinite(p?.z)&&Math.abs(p.x)<=span&&Math.abs(p.z)<=200
}
export function mapPoint(x,y,span=88){
 return {x:Math.round(clamp(x,0,1)*2*span-span),z:Math.round(clamp(y,0,1)*400-200)}
}
export function salvoAt(g,i,p){
 const shots=pattern.map(([dx,dz],n)=>{
  const x=clamp(p.x+dx,-g.span,g.span),z=clamp(p.z+dz,-200,200)
  let y=floor(x,z,g.map)
  for(const o of g.solid){
   if(!o.open&&o.k!=='pine'&&Math.abs(o.x-x)<=o.w&&Math.abs(o.z-z)<=o.d)y=Math.max(y,o.h)
  }
  return {x,z,y,at:g.time+delay+n*interval}
 })
 return {i,x:p.x,z:p.z,shots,landed:0}
}
export function incoming(g,a){
 return g.barrages.find(s=>s.i%2!==a.i%2&&dist(a,s)<footprint)
}
