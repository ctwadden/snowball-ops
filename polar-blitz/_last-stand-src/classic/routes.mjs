import {validTarget} from './artillery.mjs'
import {clamp,dist} from './fields.mjs'
export const orders=['Cover','Attack','Protect','Medic']
export const maxRun=60
export function firePath(p,span=88){
 if(!validTarget(p,span))return []
 const start={x:clamp(p.x,17-span,span-17),z:clamp(p.z,-195,195)}
 const fallback=[{x:start.x-17,z:start.z},{x:start.x+17,z:start.z}]
 if(!Array.isArray(p.line))return fallback
 const out=[]
 let budget=maxRun
 for(const q of p.line.slice(0,42)){
  if(!validTarget(q,span))return []
  const end={x:clamp(q.x,5-span,span-5),z:clamp(q.z,-195,195)}
  const prev=out.at(-1)
  if(!prev){out.push(end);continue}
  const d=dist(prev,end)
  if(d<.75)continue
  if(d>=budget){
   out.push({x:prev.x+(end.x-prev.x)*budget/d,z:prev.z+(end.z-prev.z)*budget/d})
   budget=0;break
  }
  out.push(end);budget-=d
 }
 return budget>maxRun-3?fallback:out
}
export const lengthOf=line=>line.reduce((n,p,i)=>i?n+dist(p,line[i-1]):0,0)
export function sample(line,offset){
 for(let j=1;j<line.length;j++){
  const a=line[j-1],b=line[j],d=dist(a,b)
  if(d>=offset)return {x:a.x+(b.x-a.x)*offset/d,z:a.z+(b.z-a.z)*offset/d}
  offset-=d
 }
 return line.at(-1)
}
export function insideFire(s,p){
 const line=s.line||firePath(s)
 return line.some((b,i)=>{
  if(!i)return false
  const a=line[i-1],u=b.x-a.x,v=b.z-a.z
  const t=clamp(((p.x-a.x)*u+(p.z-a.z)*v)/(u*u+v*v||1),0,1)
  return (p.x-a.x-t*u)**2+(p.z-a.z-t*v)**2<=25
 })
}
export function stroke(ctx,line,colour){
 ctx.save();ctx.lineWidth=10;ctx.lineJoin=ctx.lineCap='round';ctx.strokeStyle=colour
 ctx.beginPath();line.forEach((p,i)=>i?ctx.lineTo(p.x,p.z):ctx.moveTo(p.x,p.z));ctx.stroke()
 ctx.lineWidth=.7;ctx.strokeStyle='#ffe3a8';ctx.stroke();ctx.restore()
}
